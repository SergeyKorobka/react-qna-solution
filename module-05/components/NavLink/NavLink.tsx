"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./NavLink.module.css";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

// Крок 1. "use client" потрібен через хук usePathname. Клієнтським стає лише цей
// маленький компонент, а вся шапка лишається серверною.
export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  // Для "/" потрібне точне порівняння: з "/" починається кожна адреса.
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={styles.link}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
