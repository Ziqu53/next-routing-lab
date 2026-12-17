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
            <svg className="brand-mark" width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
              <rect width="46" height="46" rx="14" fill="#072f32" />
              <path d="M11 33V17Q11 11 17 11H28Q35 11 35 17T28 23H11M23 23 34 34" stroke="#d6f66b" strokeWidth="4" fill="none" strokeLinecap="round" />
              <circle cx="11" cy="23" r="4" fill="white" stroke="#072f32" strokeWidth="2"/>
              <circle cx="34" cy="34" r="4" fill="#fe795f" />
            </svg>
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
