"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authFormSchema } from "@/schemas/auth";
import { loginUser, logoutUser, registerUser } from "@/services/auth";
import type { Session } from "@/types/session";

// Крок 2. Без export: у файлі з "use server" кожна експортована функція стає дією,
// яку можна викликати з браузера. Ця функція допоміжна.
async function saveSession(session: Session) {
  const cookieStore = await cookies();

  cookieStore.set("session", session.value, {
    // JavaScript у браузері не може прочитати цю куку
    httpOnly: true,
    sameSite: "lax",
    // Локально працюємо через http, тому secure вмикаємо лише в production
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: session.maxAge,
  });
}

export async function registerAction(values: unknown) {
  const result = authFormSchema.safeParse(values);

  if (!result.success) {
    return { error: "Check your email and password." };
  }

  try {
    const session = await registerUser(result.data);
    await saveSession(session);
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Could not sign up. Try again.",
    };
  }

  // Як і в модулі 6, redirect стоїть після try…catch.
  redirect("/recipes");
}

// Крок 3. Відрізняється від реєстрації лише функцією сервісу й запасним текстом.
export async function loginAction(values: unknown) {
  const result = authFormSchema.safeParse(values);

  if (!result.success) {
    return { error: "Check your email and password." };
  }

  try {
    const session = await loginUser(result.data);
    await saveSession(session);
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "Could not log in. Try again.",
    };
  }

  redirect("/recipes");
}

// Крок 5. Спочатку бекенд закриває сесію, потім прибираємо куку з браузера.
export async function logoutAction() {
  await logoutUser();

  const cookieStore = await cookies();
  cookieStore.delete("session");

  redirect("/login");
}
