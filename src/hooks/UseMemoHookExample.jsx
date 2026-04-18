import React, { useMemo, useState } from "react";

const UseMemoHookExample = () => {
  const [number, setNumber] = useState(5);
  const [counter, setCounter] = useState(0);

  function cubeNumber(num) {
    console.log("Calculating cube...");
    return Math.pow(num, 3);
  }

  /*at this moment if we click on Counter++ button then CubeNumber function will be called as well
    but in real time we do not want to call cubeNumber function when we click on Counter++ button 
    because it is an expensive function and it will take time to execute 
    so we can use useMemo hook to memoize the result of cubeNumber function and 
    it will only be called when the number state changes not when the counter state changes
    */

  // const result = cubeNumber(number);
  const result = useMemo(() => cubeNumber(number), [number]);
  // const result = cubeNumber(number);

  return (
    <div>
      <input
        type="number"
        onChange={(e) => setNumber(e.target.value)}
        value={number}
      />
      <h6>Cube the number: {result}</h6>
      <button onClick={() => setCounter(counter + 1)}>Counter ++ </button>
      <h6>Counter: {counter}</h6>
    </div>
  );
};

export default UseMemoHookExample;

/*
useMemo is a hook in React that allows you to optimize the performance of your components by memoizing the result of a function. 
It takes two arguments: a function that returns a value, and an array of dependencies.
 The function will only be re-evaluated when one of the dependencies changes.

 it will only run if one of the dependencies has changed since the last render. If the dependencies haven't changed, 
 it will return the previously memoized value, which can help to avoid unnecessary re-renders and improve the performance of your component.

This can be useful for expensive calculations or operations that don't need to be re-computed on every render. 
By using useMemo, you can avoid unnecessary re-renders and improve the performance of your <application className="deferred"></application>

In the example provided, you could use useMemo to memoize the result of an expensive calculation, such as filtering a large list of items.
 This way, the calculation will only be performed when the dependencies (e.g., the list of items or the filter criteria) change, 
 rather than on every render of the <component className="deferred"></component>
*/

/*
difference between useMemo and useCallback:
- useMemo is used to memoize the result of a function, while useCallback is used to memoize a function itself.
- useMemo returns the memoized value, while useCallback returns the memoized function.
- useMemo is useful for optimizing expensive calculations, while useCallback is useful for preventing unnecessary re-renders when passing functions as props to child <components className="deferred"></components>


*/
