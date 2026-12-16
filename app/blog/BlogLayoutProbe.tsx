"use client";

import { useEffect } from "react";

export default function BlogLayoutProbe() {
  useEffect(() => {
    console.log("BlogLayout смонтирован (сохраняется при навигации)");
  }, []);

  return <span className="probe-pill">layout · сохраняется</span>;
}
