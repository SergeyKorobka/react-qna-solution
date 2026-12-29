"use client";

import { useId } from "react";
import { debounce, parseAsString, useQueryState } from "nuqs";
import styles from "./SearchBox.module.css";

export function SearchBox() {
  const id = useId();
  // Крок 2. Працює як useState, але значення лежить в адресі.
  // shallow: false — після зміни адреси сервер заново рендерить сторінку з новими даними.
  const [search, setSearch] = useQueryState(
    "search",
    parseAsString.withDefault("").withOptions({ shallow: false }),
  );
  const [, setPage] = useQueryState(
    "page",
    parseAsString.withOptions({ shallow: false }),
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Поле оновлюється одразу, а адреса й запит — через 300 мс після останньої літери.
    setSearch(event.target.value, { limitUrlUpdates: debounce(300) });
    // Крок 7. У новому списку може не бути старої сторінки, тому прибираємо її номер.
    setPage(null, { limitUrlUpdates: debounce(300) });
  };

  return (
    <div className={`field ${styles.box}`}>
      <label className="label" htmlFor={id}>
        Search
      </label>
      <input
        className="input"
        id={id}
        type="search"
        placeholder="Search by name"
        value={search}
        onChange={handleChange}
      />
    </div>
  );
}
