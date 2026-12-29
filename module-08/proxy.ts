import { NextResponse, type NextRequest } from "next/server";

// Крок 6. Виконується до рендеру сторінки. Перевіряє лише те, що кука є, а чи дійсна
// сесія, вирішує бекенд. Це зручність для користувача, а дані захищає сам бекенд.
export function proxy(request: NextRequest) {
  if (!request.cookies.has("session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// Головна, /login і /register лишаються відкритими.
export const config = {
  matcher: ["/recipes/:path*"],
};
