import { useEffect, useState } from 'react';
import { toast, Toaster } from 'sonner';
import { SearchForm } from '@/components/SearchForm/SearchForm';
import { Loader } from '@/components/Loader/Loader';
import { ErrorMessage } from '@/components/ErrorMessage/ErrorMessage';
import { RecipeGrid } from '@/components/RecipeGrid/RecipeGrid';
import { RecipeModal } from '@/components/RecipeModal/RecipeModal';
import { PopularRecipes } from '@/components/PopularRecipes/PopularRecipes';
import { DifficultyFilter } from '@/components/DifficultyFilter/DifficultyFilter';
import { fetchPopularRecipes, fetchRecipes } from '@/services/recipeService';
import type { Difficulty, Recipe } from '@/types/recipe';
import styles from './App.module.css';

export function App() {
  // Крок 3. Дані, завантаження і помилка — три окремі стани.
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  // Крок 7. До цього кроку було false. Тепер запит стартує одразу після монтування.
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  // Крок 5. null означає «вікно закрите», тому окремий isModalOpen не потрібен.
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  // Крок 8. Значення фільтра. Порожній рядок — «усі рівні».
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('');

  // Крок 7. Популярні рецепти потрібні без дії користувача, тому це ефект.
  // Він записує дані в ті самі стани, що й пошук: на сторінці завжди лише один список.
  // Поки триває цей запит, кнопка Search неактивна, тому відповіді не переплутаються.
  // У Network видно два запити: у режимі розробки StrictMode запускає ефект двічі.
  useEffect(() => {
    // Сама функція ефекту не може бути async, тому оголошуємо async-функцію всередині.
    const loadPopularRecipes = async () => {
      try {
        const data = await fetchPopularRecipes();
        setRecipes(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadPopularRecipes();
    // Порожній масив: ефект нічого не бере з компонента, запит потрібен один раз.
  }, []);

  const searchRecipes = async (newQuery: string) => {
    // Прибираємо старий результат і стару помилку, щоб вони не лишились поруч із новим пошуком.
    setQuery(newQuery);
    setRecipes([]);
    setIsError(false);
    setDifficulty('');
    setIsLoading(true);

    try {
      const data = await fetchRecipes(newQuery);

      if (data.length === 0) {
        toast.error('No recipes found for your request.');
      }

      setRecipes(data);
    } catch {
      setIsError(true);
    } finally {
      // finally виконається і після успіху, і після помилки, тому Loader не «зависне».
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  // Крок 8. Похідні дані: рахуємо під час рендеру, окремий useState не потрібен.
  const visibleRecipes =
    difficulty === ''
      ? recipes
      : recipes.filter(recipe => recipe.difficulty === difficulty);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Finder</h1>
        <p className={styles.description}>
          Find a dish by its name and cook it tonight
        </p>
        <SearchForm onSearch={searchRecipes} isLoading={isLoading} />
      </header>

      <main className={styles.container}>
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}

        {/* Крок 7. До першого пошуку query порожній, тому в recipes лежать популярні рецепти. */}
        {query === '' && recipes.length > 0 && (
          <PopularRecipes recipes={recipes} onSelect={setSelectedRecipe} />
        )}

        {/* Пишемо саме recipes.length > 0: запис recipes.length && … вивів би на сторінку 0. */}
        {query !== '' && recipes.length > 0 && (
          <section>
            <div className={styles.toolbar}>
              <h2 className={styles.heading}>Results for “{query}”</h2>
              <DifficultyFilter value={difficulty} onChange={setDifficulty} />
            </div>

            {visibleRecipes.length > 0 ? (
              <RecipeGrid
                recipes={visibleRecipes}
                onSelect={setSelectedRecipe}
              />
            ) : (
              <p className={styles.message}>No recipes with this difficulty.</p>
            )}
          </section>
        )}
      </main>

      {/* Крок 5. TypeScript розуміє: всередині цієї умови selectedRecipe вже не null. */}
      {selectedRecipe !== null && (
        <RecipeModal recipe={selectedRecipe} onClose={closeModal} />
      )}

      {/* Toaster потрібен один раз на застосунок. Без нього toast.error нічого не покаже. */}
      <Toaster theme="light" />
    </div>
  );
}
