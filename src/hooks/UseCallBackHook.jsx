import React, { useCallback, useState } from "react";
import HeaderForUseCallBackHook from "./HeaderForUseCallBackHook";

const UseCallBackHook = () => {
  const [count, setCount] = useState(0);

  /*
  we need to remember referencial equality. it means two function can not be same . 
    with every re render newFn will be re render as well. 
     means it will get call every time when the component re render. 
     and it will cause the child component to re render as well.
     so to prevent this we can use useCallback hook to memoize the function.
     so that it will only get re created when the dependencies change.
     in this case we have no dependencies so it will only get created once and will not get re created on every render.
    */

  // const newFn = () => {};
  // since this newFn will create new reference so it will rerender the HeaderForUseCallBackHook component everytime with state change.

  const newFn = useCallback(() => {}, []);
  //in this case it will get re created when count changes.

  // const newFn = useCallback((count) => {}, [count]);
  //now if count state change then useCallback will rerender.

  return (
    <div>
      {/* <HeaderForUseCallBackHook newFn={newFn} /> */}
      <HeaderForUseCallBackHook newFn={newFn} />
      <h6>CounterValue: {count}</h6>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <p>**************************************************</p>
    </div>
  );
};

export default UseCallBackHook;

/*read about referencial equality */

/*
useCallback is a hook in React that allows you to memoize a function, preventing it from being recreated on every render. It takes two arguments: the function you want to memoize and an array of dependencies. 
The function will only be recreated if one of the dependencies changes.

when we use the useCallback Hook, it does not create multiple instance of same function on every render,
it will only create a new instance of the function when one of the dependencies has changed.

This can be useful for optimizing performance, especially when passing functions as props to child components.
By using useCallback, you can ensure that the same function instance is used across renders, 
which can help to prevent unnecessary re-renders of child components that depend on that function.
In the example provided, you could use useCallback to memoize a function that is passed as a prop to a child component. 
This way, the child component will only re-render when the dependencies of the memoized function change, 
rather than on every render of the parent <component className=""></component>

*/
