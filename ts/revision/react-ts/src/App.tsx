import "./App.css";
import Card from "./components/Card.tsx";
import CompA from "./components/CompA";
import Counter from "./components/Counter";
import Form from "./components/Form.tsx";
import StudentList from "./components/StudentList.tsx";
import type { Student } from "./types.ts";
const students: Student[] = [
  { name: "John", age: 17 },
  { name: "Jane", age: 18 },
  { name: "Clerk", age: 19 },
];
function onSubmit(order: { name: string; cups: number }) {
  console.log(order);
}
function App() {
  return (
    <>
      <section id="center">
        <h1>Get started</h1>
        <p>
          Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
        </p>
        <CompA name={`John`} isSpecial={false} price={15} />
        <CompA name={`Jane`} isSpecial={true} price={15} />
        <Counter />
        <StudentList students={students}></StudentList>
        <Form onSubmit={onSubmit} />
        <Card title="TypeScript" footer={<button>Footer Button</button>}>
          <h1>Child Element</h1>
        </Card>
      </section>
    </>
  );
}

export default App;
