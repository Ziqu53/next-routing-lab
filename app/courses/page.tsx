import TrackArt from "../components/TrackArt";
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
      <div className="section-head">
        <div>
          <p className="section-kicker">Каталог · app/courses/page.tsx</p>
          <h1>Курсы</h1>
        </div>
        <p>Выберите курс — откроется динамическая страница <code>/courses/[courseId]</code> внутри общего layout.</p>
      </div>

      <div className="course-grid">
        {courses.map((course) => (
          <Link key={course.id} href={`/courses/${course.id}`} className="course-card">
            <TrackArt id={course.id} />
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
