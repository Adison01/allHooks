import React, { useId } from "react";

const UseIdExample = () => {
    const id = useId();
  return (
    <div>
      <h5>UseIdExample</h5>
      <label htmlFor={id}>Enter your name:</label>
      <input id={id} type="text" />
    </div>
  );
};

export default UseIdExample;

/*
useId is a hook in React that generates a unique ID for each component instance. 
It is useful for associating labels with form elements, ensuring accessibility, and avoiding ID collisions in the DOM.
In the example provided, the useId hook is used to generate a unique ID for the input element. 
The label's htmlFor attribute is set to this unique ID, allowing screen readers and assistive technologies to correctly associate the label with the input field.
This ensures that users can easily understand the purpose of the input field and interact with it effectively.
*/
