import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

// Крок 6. Next.js сам показує цей файл, поки сторінка чекає на дані.
// Діє і для /recipes, і для вкладеної сторінки /recipes/[id].
export default function Loading() {
  return <MessagePanel text="Loading…" role="status" />;
}
