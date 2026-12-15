import { useState } from "react";

interface FormProps {
  onSubmit(order: { name: string; cups: number }): void;
}
function Form({ onSubmit }: FormProps) {
  const [name, setName] = useState<string>("");
  const [cups, setCups] = useState<number>(1);
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit({name, cups});
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          setName(e.target.value);
        }}
      ></input>
      <input
        type="number"
        value={cups}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          setCups(Number(e.target.value) || 0);
        }}
      ></input>
      <button type="submit">Submit</button>
    </form>
  );
}
export default Form;
