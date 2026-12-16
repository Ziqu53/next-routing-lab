export interface Post {
  id: string;
  title: string;
  summary: string;
  readTime: string;
}

export const posts: Post[] = [
  {
    id: "1",
    title: "Введение в App Router",
    summary: "Папки как маршруты, page.tsx как публичная страница и вложенные сегменты.",
    readTime: "4 мин",
  },
  {
    id: "2",
    title: "Layouts и Templates на практике",
    summary: "Когда интерфейс должен сохраняться при переходах, а когда — создаваться заново.",
    readTime: "6 мин",
  },
  {
    id: "3",
    title: "Динамические маршруты и params",
    summary: "Сегменты [id] и [commentId], Promise-параметры и типизация в TypeScript.",
    readTime: "5 мин",
  },
];

export function getPostById(id: string): Post | undefined {
  return posts.find((post) => post.id === id);
}
