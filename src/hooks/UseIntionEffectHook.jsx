import React, { useInsertionEffect } from 'react'

const UseIntionEffectHook = () => {
    useInsertionEffect(()=>{
 const style = document.createElement("style");
    style.textContent = `
    .dynamic-class{
    color: white;
    background-color: blue;
    padding: 10px;
    }`;

    document.head.appendChild(style);
    return () => {
        document.head.removeChild(style);
    };      

    },[]);
    // useInser(property) Node.textContent:string | null

   
  return (
    <div className='dynamic-class'>UseIntionEffectHook</div>
  )
}

export default UseIntionEffectHook

//most cases useEffect or useLayoutEffect is enough but if you are author or owner of a library of styles or css, you might useInsertionEffect

/*
useInsertionEffect is a hook in React that allows you to perform side effects that need to be executed before any DOM mutations occur. It is similar to useEffect,
but it runs synchronously before the browser has a chance to paint the screen.
This makes it ideal for tasks such as injecting styles or manipulating the DOM in a way that needs to happen before the user sees any changes. In the example provided,
the useInsertionEffect hook is used to create a style element and append it to the document head.
This allows us to define a CSS class that can be applied to elements in our component.
The cleanup function returned by useInsertionEffect ensures that the style element is removed from the document when the component unmounts,
 preventing any potential memory leaks.

Overall, useInsertionEffect is useful for performing side effects that need to happen before the DOM is updated and rendered to the screen,
ensuring that any necessary changes are made before the user sees <them className="dynamic-class"></them>


*/