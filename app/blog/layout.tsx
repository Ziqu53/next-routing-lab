import type { ReactNode } from "react";
import BlogLayoutProbe from "./BlogLayoutProbe";

interface BlogLayoutProps {
  children: ReactNode;
}

export default function BlogLayout({ children }: BlogLayoutProps) {
  return (
    <section className="route-frame">
      <div className="route-frame-head">
        <h2>Раздел «Блог»</h2>
        <p>Этот блок отрисовывается один раз и сохраняется при переходах.</p>
        <BlogLayoutProbe />
      </div>
      {children}
    </section>
  );
}
