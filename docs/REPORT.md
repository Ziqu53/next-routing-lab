# Практическая работа: Маршрутизация и навигация в Next.js. Layouts и Templates

**Проект:** `routing-next-app`. **Стек:** Next.js 16.5.2 (Turbopack), React 19.3.1, TypeScript, App Router. **Среда:** Node.js 24.22.3, npm 11.19.1.  
**Итог:** lint, typecheck и production build успешны; навигация, активные ссылки, программный переход, разница layout/template и раздел «Курсы» проверены в Chrome (Playwright).

## 1. Структура App Router

```text
routing-next-app/
├── app/
│   ├── layout.tsx                 # корневой layout: <html lang="ru">, <body>, NavBar, {children}
│   ├── page.tsx                   # /
│   ├── globals.css
│   ├── components/NavBar.tsx      # 'use client': Link, usePathname, useRouter
│   ├── about/page.tsx             # /about — статический маршрут
│   ├── blog/
│   │   ├── layout.tsx             # вложенный layout «Блог»
│   │   ├── template.tsx           # 'use client': новый экземпляр при каждом переходе
│   │   ├── BlogLayoutProbe.tsx    # клиентский зонд монтирования layout
│   │   ├── posts.ts               # interface Post, массив постов
│   │   ├── page.tsx               # /blog — список постов
│   │   └── [id]/
│   │       ├── page.tsx           # /blog/[id]
│   │       └── comments/[commentId]/page.tsx
│   └── courses/
│       ├── layout.tsx             # layout раздела «Курсы»
│       ├── data.ts                # interface Course, массив курсов
│       ├── page.tsx               # /courses
│       └── [courseId]/page.tsx    # /courses/[courseId]
├── docs/                          # REPORT.md/.pdf, screenshots, logs
├── next.config.ts
├── package.json
└── tsconfig.json
```

Файл `page.tsx` делает сегмент публичным. Папки без `page.tsx` сами страницу не создают. `layout.tsx` оборачивает сегмент и всех потомков, `template.tsx` создаёт новую обёртку при каждом переходе. `app/` — корень маршрутизации; `public/` — статические файлы; `next.config.ts` — настройки (в Next 16 TypeScript-конфиг); `package.json` — зависимости и скрипты.

## 2. Корневой layout и навигация

`app/layout.tsx` содержит `<html lang="ru">`, `<body>`, общий header с брендом, `<NavBar />`, `<main>{children}</main>` и footer. `children` типизирован как `ReactNode` через `interface RootLayoutProps`.

`app/components/NavBar.tsx` — клиентский компонент:

```tsx
"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const pathname = usePathname();
const router = useRouter();
const isActive = (href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

<Link href={link.href} aria-current={active ? "page" : undefined}>{link.label}</Link>
<button type="button" onClick={() => router.push("/about")}>Перейти к «О нас»</button>
```

Активный пункт получает `aria-current="page"` и подсвечивается лаймовым фоном. Для вложенных маршрутов `/blog/1` и `/blog/1/comments/5` активен пункт «Блог», для `/courses/nextjs-router` — «Курсы». Проверено в Chrome: при переходе по `Link` с `/` на `/about` адрес и заголовок изменились, активная ссылка стала «О нас», а маркер `window.__marker` сохранился — полной перезагрузки документа не было. Кнопка `router.push("/about")` с `/blog/1` также привела на `/about`, сохранив маркер `window.__prog`.

## 3. Статические и динамические маршруты

- `app/about/page.tsx` → `/about`: H1 «О нас», текст «Мы изучаем маршрутизацию в Next.js.».
- `app/blog/page.tsx` → `/blog`: `interface Post { id: string; title: string; summary: string; readTime: string }`, три поста: «Введение в App Router» (id 1), «Layouts и Templates на практике» (id 2), «Динамические маршруты и params» (id 3). Каждый заголовок — `<Link href={`/blog/${post.id}`}>`.
- `app/blog/[id]/page.tsx` → `/blog/[id]`: `interface PostPageProps { params: Promise<{ id: string }> }`, `export default async function PostPage({ params })`, `const { id } = await params`. Выводит `<h1>Пост №{id}</h1>` и `<p>Это содержимое поста с идентификатором {id}.</p>`. Проверено: `/blog/1` показывает «Пост №1» и «Это содержимое поста с идентификатором 1.», произвольный `/blog/42` — «Пост №42».
- `app/blog/[id]/comments/[commentId]/page.tsx` → `/blog/1/comments/5`: `interface CommentPageProps { params: Promise<{ id: string; commentId: string }> }`, `const { id, commentId } = await params`. H1 «Комментарий 5», абзац «К посту №1». Проверено в Chrome.

## 4. Layout и Template в разделе «Блог»

`app/blog/layout.tsx` — Server Component, принимает `children: ReactNode`, выводит блок «Раздел «Блог»» с подписью «Этот блок отрисовывается один раз и сохраняется при переходах.» и клиентский зонд `BlogLayoutProbe`:

```tsx
"use client";
useEffect(() => {
  console.log("BlogLayout смонтирован (сохраняется при навигации)");
}, []);
```

`app/blog/template.tsx` — клиентский шаблон:

```tsx
"use client";
export default function BlogTemplate({ children }: BlogTemplateProps) {
  console.log("BlogTemplate смонтирован заново");
  return <div className="template-frame">{children}</div>;
}
```

**Демонстрация различия в реальном Chrome:**

1. При первой загрузке `/blog` в консоли браузера появились оба сообщения: `BlogTemplate смонтирован заново` и `BlogLayout смонтирован (сохраняется при навигации)`.
2. На странице `/blog` в DOM-узел `.route-frame` записан маркер `data-persist="layout"`, в `.template-frame` — `data-template-old="yes"`.
3. После клика по ссылке «Введение в App Router» и перехода на `/blog/1`:
   - маркер `data-persist` у `.route-frame` **сохранился** — layout не перемонтировался, его DOM и состояние живы;
   - маркер `data-template-old` у `.template-frame` **исчез** — template создан заново;
   - в консоли появились новые сообщения `BlogTemplate смонтирован заново` (в продакшене 2 записи на одно монтирование из-за внутреннего рендера), а сообщений `BlogLayout смонтирован` — **0**.
4. При переходе на вложенный `/blog/1/comments/5` layout также сохранил маркер, template снова перемонтировался.

Скриншоты: `docs/screenshots/03-blog.png`, `04-blog-post.png`, `05-blog-comment.png`. Лог браузера: `docs/logs/browser-check.txt`.

## 5. Раздел «Курсы»

- `app/courses/layout.tsx` — вложенный layout: заголовок «Раздел «Курсы»», пояснение и навигационные ссылки на каталог и три курса. Сохраняется между `/courses` и `/courses/[courseId]`.
- `app/courses/page.tsx` — H1 «Курсы», карточки трёх курсов (Next.js-маршрутизация, Основы React, TypeScript для начинающих) со ссылками `next/link`.
- `app/courses/[courseId]/page.tsx` — `interface CoursePageProps { params: Promise<{ courseId: string }> }`, `await params`, поиск курса, `generateStaticParams()` для трёх `courseId`, `generateMetadata`, `notFound()` для неизвестного. Выводит H1 с названием курса, описание, уровень, длительность, `courseId`, список уроков.
- Проверено в Chrome: `/courses` → H1 «Курсы», 3 карточки, активная ссылка «Курсы»; клик по «Маршрутизация в Next.js» → `/courses/nextjs-router`, H1 совпадает с названием, есть `courseId = nextjs-router`, маркер layout раздела сохранился. Скриншоты: `06-courses.png`, `07-course-detail.png`.

## 6. Production build

```text
▲ Next.js 16.5.2 (Turbopack)
✓ Compiled successfully
✓ Generating static pages (10/10)
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /blog
├ ƒ /blog/[id]
├ ƒ /blog/[id]/comments/[commentId]
├ ○ /courses
└   /courses/[courseId]
  ├ ● /courses/nextjs-router
  ├ ● /courses/react-basics
  └ ● /courses/typescript-base
```

`/`, `/about`, `/blog`, `/courses` — статические; курсы — SSG по `generateStaticParams`; `/blog/[id]` и вложенный комментарий — динамические. Логи: `docs/logs/build.txt`, `docs/logs/browser-check.txt`.

## 7. Ответы на вопросы самопроверки

1. **Как определяется URL?** Относительно `app/`: каждая папка — сегмент пути, `page.tsx` делает сегмент публичным. `app/page.tsx` → `/`, `app/about/page.tsx` → `/about`, `app/blog/page.tsx` → `/blog`. Группы в скобках `(group)` не влияют на URL; динамические `[id]` добавляют параметр.
2. **layout.tsx vs template.tsx.** Layout сохраняет состояние и DOM между переходами между своими дочерними маршрутами, не перемонтируется; используют для общей навигации, сайдбаров, футера. Template при каждой навигации создаёт новый экземпляр (сбрасывает состояние, запускает анимации входа/логирование). Вложенный template оборачивает children внутри layout того же уровня. В нашем проекте `app/blog/layout.tsx` сохранился, а `app/blog/template.tsx` перемонтировался.
3. **Динамический маршрут.** Папка `[id]` внутри `app/blog` и файл `page.tsx`: `app/blog/[id]/page.tsx` → `/blog/:id`. В серверном компоненте `params` — Promise: `export default async function PostPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; ... }`. В клиентском компоненте используют `useParams<{ id: string }>()` из `next/navigation`.
4. **Почему `<Link>`?** Он выполняет клиентскую навигацию без полной перезагрузки, сохраняет состояние клиентских компонентов и предзагружает видимые ссылки. Обычный `<a>` вызывает полный HTTP-запрос и перезагрузку приложения. Внешние ссылки можно оставлять `<a>`.
5. **Параметры в клиентском компоненте.** `import { useParams } from "next/navigation"; const { id } = useParams<{ id: string }>();` — generic задаёт типы. Для вложенного `[commentId]`: `useParams<{ id: string; commentId: string }>()`. В серверных компонентах — только пропс `params: Promise<...>` с `await`.
6. **layout.tsx в app/blog и переход /blog → /blog/1.** Layout остаётся смонтированным, его DOM/состояние сохраняются, он не рендерится заново; обновляется только содержимое `children` (и template, если есть). Именно это подтвердил маркер `.route-frame` и отсутствие повторного лога `BlogLayout`.
7. **Вложенные сегменты.** Создать иерархию папок `app/blog/[id]/comments/[commentId]/page.tsx`. URL `/blog/1/comments/5`; `params` — `Promise<{ id: string; commentId: string }>`, после `await params` доступны оба значения. Имена ключей совпадают с именами папок в квадратных скобках.
8. **Почему params — Promise в Next.js 15+?** API переведён на асинхронные params для совместимости с асинхронным рендерингом и будущими оптимизациями; компонент страницы объявляется `async` и делает `const { id } = await params` (или использует `use(params)` в клиенте). Без `await` в типизированном TypeScript будет ошибка, а во время выполнения — неверный доступ. В нашем `PostPage`, `CommentPage`, `CoursePage` используется `await params`.

## 8. Соответствие критериям

| Критерий | Реализация |
|---|---|
| Статические `/about` и `/blog` с корректными `page.tsx` | `app/about/page.tsx`, `app/blog/page.tsx`; проверено в браузере |
| Динамические `[id]` и вложенный `[commentId]` с типизацией `params` | `app/blog/[id]/page.tsx`, `app/blog/[id]/comments/[commentId]/page.tsx`; `/blog/1`, `/blog/42`, `/blog/1/comments/5` работают |
| Навигация через `Link`, активная ссылка подсвечивается | `app/components/NavBar.tsx`: `Link`, `usePathname`, `aria-current="page"`; лаймовый фон проверен на всех разделах |
| `layout.tsx` и `template.tsx`, показана разница | `app/blog/layout.tsx`, `app/blog/template.tsx`, `BlogLayoutProbe`; DOM-маркеры и консольные логи в Chrome |
| Раздел «Курсы» с layout и динамической страницей | `app/courses/layout.tsx`, `app/courses/page.tsx`, `app/courses/[courseId]/page.tsx`; три курса SSG |
| Программный переход `useRouter` | кнопка «Перейти к «О нас»» в `NavBar`; проверено без перезагрузки |

**Примечание о версии.** Проект выполнен на актуальном Next.js 16.5.2 (React 19.3.1); синтаксис `params: Promise<...>` и `await params` соответствует требованию Next.js 15+. Временные `AGENTS.md`/`.next`/`node_modules` в Git не входят; исходники, lock-файл, отчёт, скриншоты и логи — в репозитории.
