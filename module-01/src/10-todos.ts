type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=10",
  );

  if (!res.ok) {
    throw new Error(`Failed to load todos: ${res.status}`);
  }

  // res.json() повертає any, тому тип відповіді задаємо змінною.
  const todos: Todo[] = await res.json();
  return todos;
}

async function showCompletedCount(): Promise<void> {
  try {
    const todos = await fetchTodos();
    const completed = todos.filter((todo) => todo.completed);
    console.log(`Completed: ${completed.length} of ${todos.length}`);
  } catch (error) {
    // error має тип unknown: перед error.message перевіряємо його.
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
}

showCompletedCount();
