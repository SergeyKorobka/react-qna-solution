// Крок 2. Описуємо змінну оточення, щоб import.meta.env.VITE_API_URL мала тип string, а не any.
// Тут потрібен саме interface: тільки ним можна доповнити вбудований тип Vite.
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}
