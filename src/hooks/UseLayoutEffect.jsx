import React, { useRef, useLayoutEffect, useState } from 'react'

const UseLayoutEffect = () => {
    const [boxWidth, setBoxWidth] = useState(0);
    const boxRef = useRef();

    useLayoutEffect(() => {
        if (boxRef.current) {
            setBoxWidth(boxRef.current.offsetWidth);
        }
    }, []);

  return (
    <div>
        <div
        ref={boxRef}
        style={{
            width: "50%",
            height: "100px",
            backgroundColor: "lightblue",
            color: "black",
        }}
        >
            Resize me: 

        </div>
        <p>The box width is : {boxWidth}px</p>
    </div>
  )
}

export default UseLayoutEffect

/*
why useLayoutEffect is used in react?
The useLayoutEffect hook is used in React to perform side effects that need to be executed synchronously after all DOM mutations but before the browser has a chance to paint.
This is particularly useful when you need to measure the layout of the DOM elements or perform operations that require access to the DOM before it is rendered to the screen.
In the example provided, the useLayoutEffect hook is used to measure the width of a box element after it has been rendered. By using useLayoutEffect, we ensure that the measurement is taken before the browser paints the screen,
preventing any visual glitches or flickering that may occur if we were to use useEffect instead.
The useLayoutEffect hook is also useful for performing operations that need to be executed immediately after the DOM has been updated, such as setting focus on an input element or synchronizing scroll positions.
Overall, useLayoutEffect is used when you need to perform side effects that require access to the DOM and need to be executed synchronously before the browser paints the screen, ensuring a smoother user experience.

*/