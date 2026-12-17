# routing-next-app

Практическая работа **«Маршрутизация и навигация в Next.js. Layouts и Templates»**.

Next.js 16.5.2 · React 19.3.1 · TypeScript · App Router.

## Запуск

```bash
npm ci --legacy-peer-deps
npm run dev
```

Открыть http://localhost:3000. Production: `npm run build && npm start`.

## Маршруты

| URL | Файл | Что показывает |
|---|---|---|
| `/` | `app/page.tsx` | Карта учебных маршрутов |
| `/about` | `app/about/page.tsx` | Статическая страница «О нас» |
| `/blog` | `app/blog/page.tsx` | Статический список из трёх постов |
| `/blog/1`, `/blog/42` | `app/blog/[id]/page.tsx` | Динамический сегмент `[id]`, `params: Promise<{ id: string }>` |
| `/blog/1/comments/5` | `app/blog/[id]/comments/[commentId]/page.tsx` | Два вложенных динамических сегмента |
| `/courses` | `app/courses/page.tsx` | Каталог курсов внутри `app/courses/layout.tsx` |
| `/courses/nextjs-router` и др. | `app/courses/[courseId]/page.tsx` | Динамическая страница курса, `generateStaticParams` |

## Ключевые файлы

- `app/components/NavBar.tsx` — клиентская навигация: `Link`, `usePathname` (подсветка активного пункта `aria-current="page"`), `useRouter().push("/about")`.
- `app/layout.tsx` — корневой layout с `<html lang="ru">`, `<body>`, `NavBar` и `{children}`.
- `app/blog/layout.tsx` — вложенный layout раздела «Блог»; сохраняется при переходах.
- `app/blog/template.tsx` — `'use client'` template с `console.log("BlogTemplate смонтирован заново")`; создаёт новый экземпляр при каждом переходе.
- `app/blog/BlogLayoutProbe.tsx` — `useEffect` логирует монтирование layout один раз.
- `app/courses/layout.tsx` — layout раздела «Курсы» с навигацией по курсам.
- `app/blog/[id]/page.tsx`, `app/blog/[id]/comments/[commentId]/page.tsx`, `app/courses/[courseId]/page.tsx` — типизированные `Promise`-параметры.

## Проверка

`npm run lint`, `npm run typecheck`, `npm run build` — успешно. Результаты браузерных проверок и скриншоты: `docs/REPORT.pdf`, `docs/REPORT.md`, `docs/logs/`, `docs/screenshots/`.

## Схема маршрутов

На главной странице, в разделе «О нас» и в блоге можно нажимать на станции схемы. Жёлтая линия ведёт к статической странице, коралловая — к публикации и комментарию, бирюзовая — к каталогу и программе курса. Текущий раздел отмечен лаймовым цветом.

- `app/components/RouteMap.tsx` — схема со ссылками на маршруты.
- `app/components/TrackArt.tsx` — обложки курсов.
- `docs/screenshots/` — обновлённые снимки страниц. В `docs/logs/` сохранены логи исходной версии.

Основа проекта — [oen23/next](https://github.com/oen23/next), коммит `20b2eb8`.
