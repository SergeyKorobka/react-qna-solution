import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@wrksz/themes/next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "modern-normalize/modern-normalize.css";
import "./globals.css";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";

// Крок 5. Next.js завантажує шрифт під час збірки й віддає його з нашого домену.
// Виклик стоїть поза компонентом, щоб шрифт створювався один раз.
const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

// Крок 1. default — для сторінок без своєї назви, %s — місце для назви сторінки.
export const metadata: Metadata = {
  title: {
    default: "Recipe Box",
    template: "%s · Recipe Box",
  },
  description: "Keep your favourite recipes in one place",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Крок 6. Тему на <html> ставить скрипт ще до гідратації, тому HTML із сервера і в
    // браузері відрізняється. suppressHydrationWarning прибирає попередження про це.
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <NuqsAdapter>
          <ThemeProvider attribute="data-theme">
            <Header />
            <main>{children}</main>
            <Footer />
          </ThemeProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
