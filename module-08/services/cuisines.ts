import { cacheLife } from "next/cache";
import { cookies } from "next/headers";

// Крок 4. Усередині "use cache" читати cookies() не можна. Тому куку читаємо тут
// і передаємо в кешовану функцію аргументом. Аргумент входить у ключ кешу.
export async function getCuisines() {
  const cookieStore = await cookies();
  return fetchCuisines(cookieStore.toString());
}

async function fetchCuisines(cookie: string) {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${process.env.API_URL}/cuisines`, {
    headers: { Cookie: cookie },
  });

  if (!res.ok) {
    throw new Error("Failed to load cuisines");
  }

  const cuisines: string[] = await res.json();
  return cuisines;
}
