type User = {
  name: string;
  readonly course: string;
  age?: number;
};
const u1: User = { name: "John", course: "JS" };
const u2: User = { name: "John", age: 25, course: "JAVA" };
// u1.course = "JQUERY"; // gives error
