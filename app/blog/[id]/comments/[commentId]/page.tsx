import type { Metadata } from "next";
import Link from "next/link";

interface CommentPageProps {
  params: Promise<{ id: string; commentId: string }>;
}

export const metadata: Metadata = {
  title: "Комментарий",
  description: "Вложенный динамический маршрут /blog/[id]/comments/[commentId].",
};

export default async function CommentPage({ params }: CommentPageProps) {
  const { id, commentId } = await params;

  return (
    <>
      <section className="hero hero-article">
        <span className="eyebrow">Два динамических сегмента · [id] / comments / [commentId]</span>
        <h1>Комментарий {commentId}</h1>
        <p className="hero-lead">К посту №{id}</p>
        <div className="article-meta">
          <span className="tag">/blog/{id}/comments/{commentId}</span>
          <span>оба параметра получены через await params</span>
        </div>
      </section>

      <section className="section">
        <div className="role-grid">
          <article className="card role-card">
            <span className="tag">Вложенный маршрут</span>
            <h3>Папка comments внутри [id]</h3>
            <p>Структура <code>app/blog/[id]/comments/[commentId]/page.tsx</code> создаёт URL с двумя динамическими параметрами. Оба значения приходят в одном объекте <code>params</code>.</p>
            <pre className="code-card"><code>{`interface CommentPageProps {
  params: Promise<{ id: string; commentId: string }>;
}

export default async function CommentPage({ params }: CommentPageProps) {
  const { id, commentId } = await params;
  return <h1>Комментарий {commentId}</h1>;
}`}</code></pre>
          </article>
          <article className="card role-card">
            <span className="tag">Навигация</span>
            <h3>Вернуться к обсуждению</h3>
            <p>Родительский <code>layout.tsx</code> и <code>template.tsx</code> из <code>app/blog</code> оборачивают и этот вложенный маршрут.</p>
            <div className="hero-actions" style={{ marginTop: 14 }}>
              <Link href={`/blog/${id}`} className="button button-dark">← К посту №{id}</Link>
              <Link href="/blog" className="button button-outline">Все посты</Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
