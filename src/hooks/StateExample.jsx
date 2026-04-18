import { useState } from "react";

export const StateExample = () => {
  const [count, setCount] = useState(0);

  const increaseValue = () => {
    setCount((count) => count + 1);
    console.log(count);
  };
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increaseValue}>Increase Counter</button>
    </div>
  );
};
