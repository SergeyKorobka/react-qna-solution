// Крок 1. Описуємо змінну оточення, щоб import.meta.env.VITE_API_URL мала тип string, а не any.
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}
