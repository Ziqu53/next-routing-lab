export interface Course {
  id: string;
  title: string;
  level: string;
  duration: string;
  description: string;
  lessons: string[];
}

export const courses: Course[] = [
  {
    id: "nextjs-router",
    title: "Маршрутизация в Next.js",
    level: "Базовый",
    duration: "6 уроков",
    description: "App Router, статические и динамические сегменты, вложенные маршруты и навигация через Link.",
    lessons: ["Структура app/", "Статические маршруты", "Динамические сегменты", "Layouts и Templates"],
  },
  {
    id: "react-basics",
    title: "Основы React",
    level: "Начальный",
    duration: "8 уроков",
    description: "Компоненты, JSX, props, состояние и события — фундамент для работы с Next.js.",
    lessons: ["Компоненты и JSX", "Props", "useState", "Обработка событий"],
  },
  {
    id: "typescript-base",
    title: "TypeScript для начинающих",
    level: "Базовый",
    duration: "7 уроков",
    description: "Типы, интерфейсы, generics и строгий режим для надёжного кода.",
    lessons: ["Базовые типы", "Интерфейсы и type", "Generics", "Строгий режим"],
  },
];

export function getCourseById(courseId: string): Course | undefined {
  return courses.find((course) => course.id === courseId);
}
