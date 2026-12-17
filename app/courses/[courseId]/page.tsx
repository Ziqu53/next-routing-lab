import TrackArt from "../../components/TrackArt";
﻿import type { Metadata } from "next";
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
      <section className="hero hero-course">
        <TrackArt id={courseId} />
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

      <article className="card role-card">
        <span className="tag">Программа</span>
        <h3>Чему научитесь</h3>
        <ul className="lesson-list">
          {course.lessons.map((lesson, index) => (
            <li key={lesson}>
              <span><span>{String(index + 1).padStart(2, "0")}</span>{lesson}</span>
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
