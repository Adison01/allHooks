import React, { useState, useEffect } from "react";

const UseEffectHooks = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setData(data));
  }, []);
  console.log(data);
  return (
    <div>
      <h1>UseEffectHooks</h1>
      <ul>
        {data.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default UseEffectHooks;

/*
useEffect is a hook in React that allows you to perform side effects in functional components.
 It serves a similar purpose to lifecycle methods in class components, such as componentDidMount, componentDidUpdate, and componentWillUnmount.

The useEffect hook takes two arguments: a function that contains the side effect logic, and an optional array of dependencies.
 The function will be executed after the component renders, and it can be used to perform tasks such as fetching data, subscribing to events, or manipulating the DOM.
*/

//"https://jsonplaceholder.typicode.com/posts"
