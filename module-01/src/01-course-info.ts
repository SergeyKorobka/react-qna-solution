const courseTitle: string = "React Basics";
const lessonsCount: number = 12;
const isPublished: boolean = true;
let rating: number;

// level: "beginner" — const не можна перезаписати, тому тип літеральний.
const level = "beginner";
// maxStudents: number — let можна перезаписати будь-яким числом.
let maxStudents = 30;

maxStudents = 35;
rating = 4.8;

console.log(courseTitle, lessonsCount, isPublished, rating);
console.log(level, maxStudents);
