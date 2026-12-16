import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import NavBar from "./components/NavBar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Next.js Routing Lab",
    template: "%s · Next.js Routing Lab",
  },
  description:
    "Учебный проект: файловая маршрутизация App Router, Link, динамические сегменты, layouts и templates.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body>
        <header className="site-header">
          <Link href="/" className="brand" aria-label="На главную">
            <span className="brand-mark" aria-hidden="true">R</span>
            <span>
              <span className="brand-title">Next.js Routing Lab</span>
              <span className="brand-subtitle">маршруты · layouts · templates</span>
            </span>
          </Link>
          <NavBar />
        </header>

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          <span>Практическая работа · Маршрутизация и навигация в Next.js</span>
          <span>App Router · TypeScript · next/link · usePathname · useRouter</span>
        </footer>
      </body>
    </html>
  );
}
