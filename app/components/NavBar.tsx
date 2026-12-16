"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О нас" },
  { href: "/blog", label: "Блог" },
  { href: "/courses", label: "Курсы" },
];

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="site-nav" aria-label="Основная навигация">
      {links.map((link) => {
        const active = isActive(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
      <button
        type="button"
        className="button button-dark"
        style={{ minHeight: 35, padding: "0 14px", fontSize: 13, marginLeft: 3 }}
        onClick={() => router.push("/about")}
      >
        Перейти к «О нас»
      </button>
    </nav>
  );
}
