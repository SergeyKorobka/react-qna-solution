import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/Button/ButtonLink";
import styles from "./page.module.css";

// Крок 3. Цей текст бачать у превʼю посилання. Картинку дає файл app/opengraph-image.jpg,
// тому images тут не потрібен.
export const metadata: Metadata = {
  openGraph: {
    title: "Your favourite recipes in one box",
    description:
      "Find a dish by name, pick a cuisine and add the recipes you love to cook.",
  },
};

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Home cooking</p>
        <h1 className={styles.title}>Your favourite recipes in one box</h1>
        <p className={styles.text}>
          Find a dish by name, pick a cuisine and add the recipes you love to
          cook.
        </p>
        <ButtonLink href="/recipes">
          View recipes
          <ArrowRight size={18} />
        </ButtonLink>
      </div>
      <div className={styles.imageWrapper}>
        {/* Крок 4. fill — розмір дає обгортка (position: relative і aspect-ratio).
            sizes — яку ширину займе картинка, щоб браузер не вантажив зайвого.
            preload — це найбільша картинка першого екрана, вона потрібна одразу. */}
        <Image
          className={styles.image}
          src="/hero.jpg"
          alt="Pizza, pasta, salad, curry and tacos on a table"
          fill
          sizes="(max-width: 860px) 100vw, 516px"
          preload
        />
      </div>
    </section>
  );
}
