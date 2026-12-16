import type { Metadata } from "next";
import Link from "next/link";
import { getPostById } from "../posts";

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = getPostById(id);
  return { title: post?.title ?? `Пост №${id}`, description: `Динамическая страница поста №${id}.` };
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const post = getPostById(id);

  return (
    <>
      <section className="hero hero-article">
        <span className="eyebrow">Динамический сегмент · app/blog/[id]/page.tsx</span>
        <h1>Пост №{id}</h1>
        <p className="hero-lead">Это содержимое поста с идентификатором {id}.</p>
        <div className="article-meta">
          <span className="tag">{post?.title ?? "Пост блога"}</span>
          <span>params: Promise&lt;&#123; id: string &#125;&gt;</span>
        </div>
      </section>

      <section className="section">
        <div className="grid grid-2">
          <article className="card article-card">
            <p className="section-kicker">Как это работает</p>
            <h2>{post?.title ?? `Пост №${id}`}</h2>
            <p>{post?.summary ?? "Динамический сегмент [id] принимает любое значение из URL и передаёт его в компонент через params."}</p>
            <p>В Next.js 15/16 <code>params</code> — это <code>Promise</code>, поэтому компонент объявлен <code>async</code> и получает значение через <code>const &#123; id &#125; = await params</code>.</p>
            <Link href="/blog" className="button button-dark" style={{ marginTop: "auto", width: "fit-content" }}>← Все посты</Link>
          </article>

          <aside className="card route-card">
            <p className="section-kicker">Вложенная навигация</p>
            <h2>Комментарии к посту</h2>
            <p>Следующий уровень вложенности — папка <code>comments/[commentId]</code>. Откройте комментарий:</p>
            <div className="hero-actions" style={{ marginTop: 8 }}>
              <Link href={`/blog/${id}/comments/5`} className="button button-primary">Комментарий 5 <span aria-hidden="true">→</span></Link>
              <Link href={`/blog/${id}/comments/42`} className="button button-ghost">Комментарий 42</Link>
            </div>
            <pre className="code-card" style={{ marginTop: 18 }}><code>{`interface PostPageProps {
  params: Promise<{ id: string }>;
}

const { id } = await params;`}</code></pre>
          </aside>
        </div>
      </section>
    </>
  );
}
