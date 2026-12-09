type Student = {
  readonly id: string;
  name: string;
  age: number;
  email?: string;
};

const firstStudent: Student = {
  id: "s1",
  name: "Alice",
  age: 21,
  email: "alice@mail.com",
};

// email необовʼязковий, тому обʼєкт без нього відповідає типу Student.
const secondStudent: Student = {
  id: "s2",
  name: "Bob",
  age: 23,
};

firstStudent.age = 22;
// firstStudent.id = "s3"; // Помилка: id тільки для читання.

console.log(firstStudent, secondStudent);
