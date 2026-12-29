"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@wrksz/themes/client";
import styles from "./ThemeToggle.module.css";

type Theme = "light" | "dark";

export function ThemeToggle() {
  // Крок 6. resolvedTheme — тема, яку видно зараз, навіть якщо вона взята із системи.
  // До гідратації вона undefined, тому іконку показуємо лише тоді, коли тема відома.
  const { resolvedTheme, setTheme } = useTheme<Theme>();
  const isDark = resolvedTheme === "dark";
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      className={styles.toggle}
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {resolvedTheme && <Icon size={20} />}
    </button>
  );
}
