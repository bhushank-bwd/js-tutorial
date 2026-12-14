type Student = {
  name: String;
  age?: number;
  subjects: string[];
  course?: string;
};
let s1: Student = {
  name: "John",
  subjects: ["Python", "C++"],
};
console.log(s1);

const UpdateStudent = (stud: Partial<Student>) => {
  console.log("Partial", stud);
};
UpdateStudent({ name: "Bhushan" });
const updateStudent = (stud: Required<Student>) => {
  console.log("Required", stud);
};
updateStudent({ name: "John", age: 11, subjects: ["JS"], course: "Nothing" });
type pickStudent = Pick<Student, "name" | "age">;
const s3: pickStudent = {
  name: "Bhushan",
  age: 17,
};
console.log("Pick", s3);
type omitStudent = Omit<Student, "subjects">;
const s4: omitStudent = {
  name: "Bhushan",
  age: 17,
  course: "Agentic AI",
  //   subjects:[""] gives error
};
console.log("Omit", s4);
