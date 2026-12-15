import { useState } from "react";

function Counter() {
  const [count, setCount] = useState<number>(0);
  return (
    <>
      {count}
      <button
        onClick={() => {
          setCount((c) => c + 1);
        }}
      >
        Increase
      </button>
    </>
  );
}
export default Counter 
