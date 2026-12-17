import RouteMap from "../components/RouteMap";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "О нас",
  description: "Статический маршрут /about, созданный файлом app/about/page.tsx.",
};

export default function AboutPage() {
  return (
    <>
      <section className="hero hero-about">
        <div className="intro">
          <span className="eyebrow">Статический маршрут · app/about/page.tsx</span>
          <h1>О нас</h1>
          <p className="hero-lead">Мы изучаем маршрутизацию в Next.js.</p>
          <div className="hero-actions">
            <Link href="/blog" className="button button-primary">Перейти в блог <span aria-hidden="true">→</span></Link>
            <Link href="/courses" className="button button-ghost">Смотреть курсы</Link>
          </div>
        </div>
        <RouteMap current="/about" />
      </section>

      <section className="section">
        <div className="role-grid">
          <article className="card role-card">
            <span className="tag">File-based Routing</span>
            <h3>Папка — это сегмент URL</h3>
            <p>Файл <code>app/about/page.tsx</code> автоматически создаёт страницу по адресу <code>/about</code>. Никакой отдельной таблицы маршрутов настраивать не нужно.</p>
          </article>
          <article className="card role-card">
            <span className="tag">Link</span>
            <h3>Переходы без перезагрузки</h3>
            <p>Кнопки выше используют компонент <code>next/link</code>: переход происходит на стороне клиента, а активный пункт в верхнем меню подсвечивается через <code>usePathname()</code>.</p>
          </article>
        </div>
      </section>
    </>
  );
}
