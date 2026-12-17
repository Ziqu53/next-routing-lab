import RouteMap from "./components/RouteMap";
import Link from "next/link";

const routes = [
  {
    number: "01",
    tag: "Статический маршрут",
    title: "О нас",
    text: "Страница /about создана файлом app/about/page.tsx. Проверьте активную ссылку в меню.",
    href: "/about",
    action: "Открыть /about",
  },
  {
    number: "02",
    tag: "Вложенный layout + template",
    title: "Блог и посты",
    text: "/blog, /blog/1 и /blog/1/comments/5. Layout сохраняется, template монтируется заново.",
    href: "/blog",
    action: "Открыть /blog",
  },
  {
    number: "03",
    tag: "Динамические сегменты",
    title: "Пост и комментарий",
    text: "Маршрут app/blog/[id]/comments/[commentId] с типизированными Promise-параметрами.",
    href: "/blog/1/comments/5",
    action: "Открыть /blog/1/comments/5",
  },
  {
    number: "04",
    tag: "Раздел «Курсы»",
    title: "Свой layout и [courseId]",
    text: "Каталог /courses и динамические страницы /courses/nextjs-router, /courses/react-basics.",
    href: "/courses",
    action: "Открыть /courses",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero hero-home">
        <div className="intro">
          <span className="eyebrow">App Router · TypeScript · Next.js 16</span>
          <h1>Маршрутизация и навигация</h1>
          <p className="hero-lead">
            Учебный многостраничный сайт: статические и динамические маршруты,
            вложенные <code>layout.tsx</code> и <code>template.tsx</code>,
            клиентский <code>NavBar</code> с активными ссылками и программным
            переходом через <code>useRouter()</code>.
          </p>
          <div className="hero-actions">
            <Link href="/blog" className="button button-primary">Открыть блог <span aria-hidden="true">→</span></Link>
            <Link href="/courses" className="button button-ghost">Раздел «Курсы»</Link>
          </div>
        </div>
        <RouteMap current="/" />
      </section>

      <section className="section" aria-labelledby="routes-heading">
        <div className="section-head">
          <div>
            <p className="section-kicker">Карта учебных маршрутов</p>
            <h2 id="routes-heading">Что проверить в проекте</h2>
          </div>
          <p>
            Нажимайте на карточки и смотрите на адресную строку, подсветку
            активного пункта меню и DevTools → Console.
          </p>
        </div>
        <div className="route-list">
          {routes.map((route) => (
            <Link key={route.href} href={route.href} className="card post-card post-link">
              <span className="route-no">{route.number}</span>
              <div>
                <span className="tag">{route.tag}</span>
                <h3>{route.title}</h3>
              </div>
              <p>{route.text}</p>
              <span className="text-link">{route.action}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
