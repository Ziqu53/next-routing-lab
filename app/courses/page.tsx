import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "./data";

export const metadata: Metadata = {
  title: "Курсы",
  description: "Раздел «Курсы» с вложенным layout и динамическими страницами /courses/[courseId].",
};

export default function CoursesPage() {
  return (
    <>
      <div className="section-head" style={{ marginBottom: 26 }}>
        <div>
          <p className="section-kicker">Каталог · app/courses/page.tsx</p>
          <h1 style={{ margin: 0, fontSize: "clamp(2rem, 4vw, 2.9rem)", lineHeight: 1.12, letterSpacing: "-0.045em" }}>Курсы</h1>
        </div>
        <p>Выберите курс — откроется динамическая страница <code>/courses/[courseId]</code> внутри общего layout.</p>
      </div>

      <div className="course-grid" style={{ marginTop: 0 }}>
        {courses.map((course) => (
          <Link key={course.id} href={`/courses/${course.id}`} className="course-card">
            <span className="course-badge">{course.level} · {course.duration}</span>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <span className="text-link">Программа курса</span>
          </Link>
        ))}
      </div>
    </>
  );
}
