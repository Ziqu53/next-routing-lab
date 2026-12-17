import Link from "next/link";

const stations = [
  { href: "/", name: "/", x: 70, y: 170 },
  { href: "/about", name: "/about", x: 182, y: 52 },
  { href: "/blog", name: "/blog", x: 222, y: 170 },
  { href: "/blog/1", name: "/blog/1", x: 355, y: 100 },
  { href: "/blog/1/comments/5", name: "comments/5", x: 434, y: 217 },
  { href: "/courses", name: "/courses", x: 165, y: 290 },
  { href: "/courses/nextjs-router", name: "nextjs-router", x: 341, y: 290 },
];

export default function RouteMap({ current }: { current: string }) {
  return (
    <nav className="map" aria-label="Схема маршрутов">
      <svg viewBox="0 0 510 342" aria-hidden="true" fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <pattern id="dots" width="17" height="17" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.25" fill="#b4e1d7" opacity=".24" />
          </pattern>
        </defs>
        <rect width="510" height="342" fill="url(#dots)" />
        <path stroke="#ffcc50" d="M70 170V102Q70 93 77 86L104 59Q111 52 120 52H182" />
        <path stroke="#61ddc2" d="M70 170V213Q70 225 79 234L126 281Q135 290 147 290H341" />
        <path stroke="#fe795f" d="M70 170H252Q262 170 269 163L325 107Q332 100 342 100H392Q402 100 409 107L427 125Q434 132 434 142V217" />
      </svg>
      {stations.map(({ href, name, x, y }) => (
        <Link key={href} href={href} aria-label={href} title={href}
          className={current === href ? "station here" : "station"}
          style={{ left: `${100 * x / 510}%`, top: `${100 * y / 342}%` }}>
          <span>{name}</span>
        </Link>
      ))}
    </nav>
  );
}
