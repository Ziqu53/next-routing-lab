"use client";

import type { ReactNode } from "react";

interface BlogTemplateProps {
  children: ReactNode;
}

export default function BlogTemplate({ children }: BlogTemplateProps) {
  console.log("BlogTemplate смонтирован заново");
  return <div className="template-frame">{children}</div>;
}
