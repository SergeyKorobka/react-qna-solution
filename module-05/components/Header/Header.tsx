import { Suspense } from "react";
import Link from "next/link";
import { CookingPot } from "lucide-react";
import { NavLink } from "@/components/NavLink/NavLink";
import styles from "./Header.module.css";

export function Header() {
  const navFallback = (
    <nav className={styles.nav} aria-label="Main">
      <span className={styles.navFallback}>Home</span>
      <span className={styles.navFallback}>Recipes</span>
    </nav>
  );

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <CookingPot size={20} />
          </span>
          Recipe Box
        </Link>
        {/* Крок 1. NavLink читає адресу, а для /recipes/[id] вона відома лише під час запиту.
            Suspense дає Next.js показати решту шапки одразу. Без нього падає npm run build. */}
        <Suspense fallback={navFallback}>
          <nav className={styles.nav} aria-label="Main">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/recipes">Recipes</NavLink>
          </nav>
        </Suspense>
      </div>
    </header>
  );
}
