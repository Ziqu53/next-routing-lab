import type { ReactNode } from "react";
import Link from "next/link";
import { courses } from "./data";

interface CoursesLayoutProps {
  children: ReactNode;
}

export default function CoursesLayout({ children }: CoursesLayoutProps) {
  return (
    <section className="route-frame">
      <div className="route-frame-head">
        <h2>Раздел «Курсы»</h2>
        <p>Вложенный layout раздела: сохраняется при переходах между каталогом и страницами курсов.</p>
        <span className="probe-pill">courses/layout.tsx</span>
      </div>
      <nav className="course-nav" aria-label="Курсы">
        <Link href="/courses" className="button button-outline">
          Все курсы
        </Link>
        {courses.map((course) => (
          <Link key={course.id} href={`/courses/${course.id}`} className="button button-outline">
            {course.title}
          </Link>
        ))}
      </nav>
      {children}
    </section>
  );
}
