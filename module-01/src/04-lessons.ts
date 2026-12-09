type Lesson = {
  id: number;
  title: string;
  duration: number;
};

type Progress = {
  course: string;
  completedLessons: string[];
};

const tags: string[] = ["react", "typescript", "vite"];
const scores: number[] = [90, 75, 100];

const lessons: Lesson[] = [
  { id: 1, title: "Intro", duration: 15 },
  { id: 2, title: "Types", duration: 25 },
];

// map повертає масив того, що повертає колбек: string[].
const titles = lessons.map((lesson) => lesson.title);

// Без типу порожній масив отримує тип never[] — у нього нічого не можна додати.
const progress: Progress = {
  course: "React Basics",
  completedLessons: [],
};

progress.completedLessons.push("Intro");

console.log(tags, scores, titles, progress);
