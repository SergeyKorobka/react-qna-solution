import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { z } from "zod";
import { createRecipe } from "@/services/recipeService";
import type { Recipe } from "@/types/recipe";
import styles from "./RecipeForm.module.css";

// Кроки 2–4. Схема лежить поза компонентом: вона не залежить від пропсів і стану,
// тому створювати її на кожен рендер не потрібно.
const recipeSchema = z.object({
  // trim стоїть перед min, щоб пробіли по краях не рахувались як символи.
  name: z
    .string()
    .trim()
    .min(3, { error: "At least 3 characters" })
    .max(60, { error: "Up to 60 characters" }),

  // Невибраний select і невибрані радіокнопки дають "", тому обовʼязковий вибір — це min(1).
  cuisine: z.string().min(1, { error: "Choose a cuisine" }),
  difficulty: z.string().min(1, { error: "Choose a difficulty" }),

  // Група чекбоксів дає масив. Описуємо її навіть без правил:
  // поле, якого немає в схемі, не дійде до handleFormSubmit.
  mealType: z.array(z.string()),

  // Поле type="number" віддає рядок, coerce перетворює його на число.
  // Порожнє поле стає нулем, тому min(1) ловить і цей випадок.
  prepTimeMinutes: z.coerce
    .number()
    .min(1, { error: "At least 1 minute" })
    .max(600, { error: "Up to 600 minutes" }),
  servings: z.coerce
    .number()
    .min(1, { error: "At least 1 serving" })
    .max(20, { error: "Up to 20 servings" }),

  // Порожнє поле дає "", а не undefined, тому optional() тут не допоможе.
  authorEmail: z.email({ error: "Enter a valid email" }).or(z.literal("")),

  // Дати у форматі рік-місяць-день можна порівнювати як рядки.
  // min(1) стоїть першим, щоб для порожнього поля показати саме «Select a date».
  publishDate: z
    .string()
    .min(1, { error: "Select a date" })
    .refine((date) => date >= new Date().toLocaleDateString("en-CA"), {
      error: "This date is in the past",
    }),

  ingredients: z
    .string()
    .trim()
    .min(1, { error: "Add at least one ingredient" })
    .max(500, { error: "Up to 500 characters" }),
});

// Тип беремо зі схеми. Якщо зміниться схема, зміниться і тип.
type RecipeFormValues = z.infer<typeof recipeSchema>;

type RecipeFormProps = {
  cuisines: string[];
  onCreated: (recipe: Recipe) => void;
};

export function RecipeForm({ cuisines, onCreated }: RecipeFormProps) {
  // Крок 2. Вимикаємо React Compiler для цього компонента: з ним React Hook Form
  // працює з помилками, наприклад після reset форма перестає реагувати на введення.
  "use no memo";

  const fieldId = useId();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    // Крок 3. Узагальнений тип не передаємо: useForm бере типи зі схеми.
    resolver: zodResolver(recipeSchema),
    // Перша перевірка — коли користувач вийшов з поля, далі на кожну зміну.
    mode: "onTouched",
    defaultValues: {
      name: "",
      cuisine: "",
      difficulty: "",
      mealType: [],
      prepTimeMinutes: 30,
      servings: 2,
      authorEmail: "",
      publishDate: "",
      ingredients: "",
    },
  });

  // Крок 6. Скидаємо форму в ефекті, а не в handleFormSubmit: після нього handleSubmit
  // ще раз позначає форму надісланою, і помилки зʼявлялися б уже з першої літери.
  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  // Сюди потрапляють тільки дані, які пройшли схему.
  const handleFormSubmit = async (values: RecipeFormValues) => {
    try {
      const recipe = await createRecipe({
        ...values,
        // Крок 5. У формі інгредієнти — один рядок, а сервер чекає масив.
        // Ділимо за переносом рядка, прибираємо пробіли та порожні рядки.
        ingredients: values.ingredients
          .split("\n")
          .map((line) => line.trim())
          .filter((line) => line !== ""),
      });

      toast.success(`Recipe added: ${recipe.name}`);
      onCreated(recipe);
    } catch (error) {
      // Крок 7. root — помилка всієї форми. Після setError сабміт вважається неуспішним,
      // тому ефект вище не спрацює і введені дані лишаться.
      // error має тип unknown, тому спершу перевіряємо instanceof Error.
      setError("root", {
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Try again.",
      });
    }
  };

  return (
    // noValidate вимикає перевірку браузера, щоб помилки показувала тільки наша схема.
    <form
      className={styles.form}
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-name`}>
          Recipe name
        </label>
        {/* register повертає name, onChange, onBlur і ref, тому окремий name не пишемо. */}
        <input
          className={styles.input}
          type="text"
          id={`${fieldId}-name`}
          placeholder="Grandma's borscht"
          {...register("name")}
        />
        {errors.name && <p className={styles.error}>{errors.name.message}</p>}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-cuisine`}>
            Cuisine
          </label>
          {/* register стоїть на самому select, а не на опціях. */}
          <select
            className={styles.input}
            id={`${fieldId}-cuisine`}
            {...register("cuisine")}
          >
            <option value="">Choose a cuisine</option>
            {cuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
          {errors.cuisine && (
            <p className={styles.error}>{errors.cuisine.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-date`}>
            Publish date
          </label>
          <input
            className={styles.input}
            type="date"
            id={`${fieldId}-date`}
            {...register("publishDate")}
          />
          {errors.publishDate && (
            <p className={styles.error}>{errors.publishDate.message}</p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-time`}>
            Prep time, min
          </label>
          <input
            className={styles.input}
            type="number"
            id={`${fieldId}-time`}
            {...register("prepTimeMinutes")}
          />
          {errors.prepTimeMinutes && (
            <p className={styles.error}>{errors.prepTimeMinutes.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${fieldId}-servings`}>
            Servings
          </label>
          <input
            className={styles.input}
            type="number"
            id={`${fieldId}-servings`}
            {...register("servings")}
          />
          {errors.servings && (
            <p className={styles.error}>{errors.servings.message}</p>
          )}
        </div>
      </div>

      {/* Усі радіокнопки групи отримують register з однаковою назвою,
          а в значення форми потрапляє value обраної. */}
      <fieldset className={styles.group}>
        <legend className={styles.label}>Difficulty</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input type="radio" value="Easy" {...register("difficulty")} />
            Easy
          </label>
          <label className={styles.option}>
            <input type="radio" value="Medium" {...register("difficulty")} />
            Medium
          </label>
          <label className={styles.option}>
            <input type="radio" value="Hard" {...register("difficulty")} />
            Hard
          </label>
        </div>
        {errors.difficulty && (
          <p className={styles.error}>{errors.difficulty.message}</p>
        )}
      </fieldset>

      {/* Чекбокси з однаковою назвою дають масив value позначених. */}
      <fieldset className={styles.group}>
        <legend className={styles.label}>Meal type (optional)</legend>
        <div className={styles.options}>
          <label className={styles.option}>
            <input
              type="checkbox"
              value="Breakfast"
              {...register("mealType")}
            />
            Breakfast
          </label>
          <label className={styles.option}>
            <input type="checkbox" value="Lunch" {...register("mealType")} />
            Lunch
          </label>
          <label className={styles.option}>
            <input type="checkbox" value="Dinner" {...register("mealType")} />
            Dinner
          </label>
          <label className={styles.option}>
            <input type="checkbox" value="Dessert" {...register("mealType")} />
            Dessert
          </label>
        </div>
      </fieldset>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-ingredients`}>
          Ingredients, one per line
        </label>
        <textarea
          className={styles.textarea}
          id={`${fieldId}-ingredients`}
          {...register("ingredients")}
        />
        {errors.ingredients && (
          <p className={styles.error}>{errors.ingredients.message}</p>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${fieldId}-email`}>
          Author email (optional)
        </label>
        <input
          className={styles.input}
          type="email"
          id={`${fieldId}-email`}
          {...register("authorEmail")}
        />
        {errors.authorEmail && (
          <p className={styles.error}>{errors.authorEmail.message}</p>
        )}
      </div>

      {/* Крок 7. Помилку root бібліотека прибирає сама на наступному сабміті. */}
      {errors.root && <p className={styles.formError}>{errors.root.message}</p>}

      {/* Крок 5. isSubmitting — true, поки виконується handleFormSubmit:
          подвійний клік не відправить рецепт двічі. */}
      <button className={styles.button} type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add recipe"}
      </button>
    </form>
  );
}
