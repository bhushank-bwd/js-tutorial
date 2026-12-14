function getStatus(status: number | boolean) {
  if (typeof status === "number") {
    // type/guard checking
    return `You are ${status == 1 ? "Activated" : "Deactivated"}`;
  } else return status;
}
function getDefaultStatus(status?: string) {
  // can use union "masala" | "ginger" | number
  if (status) {
    return `You are ${status}`;
  } else return "Default Status";
}
console.log(getStatus(false));
console.log(getStatus(0));
console.log(getStatus(1));
console.log(getDefaultStatus("0"));
console.log(getDefaultStatus());

type Student = {
  name: string;
  marks: number;
};
function displayMarks(student: Student) {
  console.log(`${student.name} got ${student.marks}`);
}
displayMarks({ name: "John", marks: 55 });
function isStudent(obj: any): obj is Student {
  return (
    typeof obj == "object" &&
    obj !== null &&
    typeof obj.name == "string" &&
    typeof obj.marks == "number"
  );
}
console.log(isStudent({ name: "John", marks: 55 }));
