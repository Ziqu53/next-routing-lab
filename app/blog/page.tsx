import RouteMap from "../components/RouteMap";
import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "./posts";

export const metadata: Metadata = {
  title: "Блог",
  description: "Статическая страница блога со списком постов и ссылками на динамические маршруты.",
};

export default function BlogPage() {
  return (
    <>
      <section className="hero hero-about">
        <div className="intro">
          <span className="eyebrow">Статический маршрут · app/blog/page.tsx</span>
          <h1>Блог</h1>
          <p className="hero-lead">
            Три поста. Каждая ссылка ведёт на динамический маршрут{" "}
            <code>/blog/[id]</code> и использует клиентскую навигацию{" "}
            <code>next/link</code>.
          </p>
        </div>
        <RouteMap current="/blog" />
      </section>

      <section className="card role-card">
        <span className="tag">interface Post</span>
        <h3>Список публикаций</h3>
        <ul className="blog-posts">
          {posts.map((post) => (
            <li key={post.id}>
              <Link href={`/blog/${post.id}`}>
                <span>
                  {post.title}
                  <small>
                    Пост №{post.id} · {post.readTime}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
