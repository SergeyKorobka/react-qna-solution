import { logoutAction } from "@/actions/auth";
import { Button } from "@/components/Button/Button";
import { ButtonLink } from "@/components/Button/ButtonLink";
import { getCurrentUser } from "@/services/users";
import styles from "./UserMenu.module.css";

export async function UserMenu() {
  // Крок 7. На кроці 5 тут була перевірка куки: cookieStore.has("session").
  // Запит надійніший: він покаже гостя й тоді, коли кука є, а сесія вже закінчилась.
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className={styles.menu}>
        <ButtonLink href="/login" variant="ghost">
          Log in
        </ButtonLink>
        <ButtonLink href="/register">Sign up</ButtonLink>
      </div>
    );
  }

  return (
    <div className={styles.menu}>
      <span className={styles.email}>{user.email}</span>
      {/* Крок 5. Дію передаємо прямо в action форми, тому клієнтський компонент не потрібен. */}
      <form action={logoutAction}>
        <Button variant="ghost" type="submit">
          Log out
        </Button>
      </form>
    </div>
  );
}
