import type { Student } from "../types";
interface StudentArrProps {
  students: Student[];
}
function StudentList({  students }: StudentArrProps) {
  return (
    <div>
      {students.map((item, index) => (
        <div key={index}>
          {item.name} {item.age}
        </div>
      ))}
    </div>
  );
}
export default StudentList;
