import { Suspense } from "react";
import { Plus } from "lucide-react";
import { ButtonLink } from "@/components/Button/ButtonLink";
import { CuisineFilter } from "@/components/CuisineFilter/CuisineFilter";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { Pagination } from "@/components/Pagination/Pagination";
import { RecipeGrid } from "@/components/RecipeGrid/RecipeGrid";
import { SearchBox } from "@/components/SearchBox/SearchBox";
import { getCuisines } from "@/services/cuisines";
import { getRecipes } from "@/services/recipes";
import { getSearchParam } from "@/utils/getSearchParam";
import styles from "./page.module.css";

// Крок 4. Сторінка більше не async: заголовок і кнопка не залежать від запиту, тому
// Next.js готує їх під час збірки. На дані чекає лише RecipesContent усередині Suspense.
export default function RecipesPage({ searchParams }: PageProps<"/recipes">) {
  return (
    <div className={styles.page}>
      <div className={styles.headingRow}>
        <h1>Recipes</h1>
        <ButtonLink href="/recipes/new">
          <Plus size={18} />
          Add recipe
        </ButtonLink>
      </div>
      <Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
        <RecipesContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

type RecipesContentProps = Pick<PageProps<"/recipes">, "searchParams">;

async function RecipesContent({ searchParams }: RecipesContentProps) {
  // Крок 1. searchParams — Promise, як і params. Стан фільтрів живе в адресі,
  // тому його видно після перезавантаження і посиланням можна поділитися.
  const query = await searchParams;
  const search = getSearchParam(query.search);
  const cuisine = getSearchParam(query.cuisine);
  const requestedPage = getSearchParam(query.page);
  const filters = { search, cuisine };

  // Крок 3. Запити не залежать один від одного, тому виконуємо їх одночасно.
  const [{ recipes, page, totalPages }, cuisines] = await Promise.all([
    getRecipes({ ...filters, page: requestedPage }),
    getCuisines(),
  ]);

  return (
    <>
      <div className={styles.filters}>
        <SearchBox />
        <CuisineFilter cuisines={cuisines} />
      </div>
      {recipes.length > 0 ? (
        <RecipeGrid recipes={recipes} />
      ) : (
        <MessagePanel
          title="No recipes found"
          text="Try another name or cuisine."
          role="status"
        />
      )}
      {recipes.length > 0 && totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} filters={filters} />
      )}
    </>
  );
}
