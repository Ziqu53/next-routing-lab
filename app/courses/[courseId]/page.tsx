import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, getCourseById } from "../data";

interface CoursePageProps {
  params: Promise<{ courseId: string }>;
}

export async function generateStaticParams() {
  return courses.map((course) => ({ courseId: course.id }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { courseId } = await params;
  const course = getCourseById(courseId);
  return { title: course?.title ?? "Курс не найден", description: course?.description };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { courseId } = await params;
  const course = getCourseById(courseId);
  if (!course) notFound();

  return (
    <>
      <section className="hero hero-article" style={{ padding: "clamp(26px, 4vw, 44px)" }}>
        <span className="eyebrow">Динамическая страница · /courses/[courseId]</span>
        <h1>{course.title}</h1>
        <p className="hero-lead">{course.description}</p>
        <div className="article-meta">
          <span className="tag">{course.level}</span>
          <span>{course.duration}</span>
          <span>·</span>
          <span>courseId = {courseId}</span>
        </div>
      </section>

      <article className="card role-card" style={{ marginTop: 20 }}>
        <span className="tag">Программа</span>
        <h3>Чему научитесь</h3>
        <ul className="blog-posts">
          {course.lessons.map((lesson, index) => (
            <li key={lesson} style={{ padding: "13px 16px", border: "1px solid #dcd6c8", borderRadius: 14, background: "rgba(255,253,248,.8)", fontWeight: 650 }}>
              <span><span style={{ color: "#0c7c89", marginRight: 8 }}>{String(index + 1).padStart(2, "0")}</span>{lesson}</span>
            </li>
          ))}
        </ul>
        <div className="end-actions">
          <Link href="/courses" className="button button-dark">← Все курсы</Link>
        </div>
      </article>
    </>
  );
}
