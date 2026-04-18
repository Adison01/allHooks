import React, { useEffect, useRef, useState } from "react";

const UseRefHookExample = () => {
  const [showValue, setShowValue] = useState("");
  const [count, setCount] = useState(0);
  const [previousCount, setPreviousCount] = useState(0);
  const countRef = useRef(0);
  const inputReference = useRef(null);

  const handleClick = () => {
    if (!inputReference.current) return;
    inputReference.current.focus();
    setShowValue(inputReference.current.value);
  };

  useEffect(() => {
    setPreviousCount(countRef.current); // set what was previous
    countRef.current = count; // update ref for next render
  }, [count]);

  return (
    <>
      <div><h1>{showValue}</h1></div>
      <div>
        <h2>UseRefHookExample</h2>
        <input type="text" ref={inputReference} />
        <button onClick={handleClick}>handleClick</button>
      </div>
      <div>
        <h2>Count: {count}</h2>
        <h5>Previous Count: {previousCount}</h5>
        <button onClick={() => setCount((c) => c + 1)}>Increase Count</button>
      </div>
    </>
  );
};

export default UseRefHookExample;

/*
1. we use it if we need to access a DOM element directly, for example, to focus an input field or to measure the size of an element.
2. we can also use useRef to store mutable values that persist across renders without causing a re-render when they change.
   This is useful for keeping track of previous values or for storing timers and intervals.
3. it also help to avoid unnecessary re-renders when we want to store a value that doesn't affect the rendering of the component, such as a reference to an external library or a mutable object.
4. we can also use useRef to create a reference to a child component, allowing us to call methods or access properties of that component from the parent component.
5. it can be used to store a reference to a DOM element that is created dynamically, such as when rendering a list of items, allowing us to access the specific element when needed.   
6. it also helped to keep the previous value of a state variable, allowing us to compare the current value with the previous value and perform actions based on that comparison.
*/
