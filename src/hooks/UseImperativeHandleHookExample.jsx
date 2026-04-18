import React, {useRef, forwardRef, useImperativeHandle} from 'react'

export const UseImperativeHandleHookExample = () => {
    const inputRef = useRef();
  return (
    <div>
        <CustomInput ref={inputRef} />
        <button onClick={() => inputRef.current.focusInput()}>Focus Input</button>
        <button onClick={() => inputRef.current.clearInput()}>Clear Input</button>
    </div>
  )
}

const CustomInput = forwardRef((props, ref)=>{
    const inputRef = useRef();
    useImperativeHandle(ref, ()=>{
        return {
            focus: ()=>{
                inputRef.current.focus();
            },
            clearInput: ()=>{
                inputRef.current.value = "";        
        },
    }});
    return <input ref={inputRef} type='text' placeholder='Type something'/>;
});

// export default UseImperativeHandleHookExample;

/*
why useImperativeHandle is used in react?

The useImperativeHandle hook is used in React to customize the instance value that is exposed to parent components when using forwardRef.
It allows you to define specific methods or properties that can be accessed by the parent component when it holds a reference to the child component.
In the example provided, the CustomInput component uses forwardRef to receive a ref from its parent component. The useImperativeHandle hook is then used to define two methods,
focus and clearInput, which can be called by the parent component through the ref.
This allows the parent component to control the behavior of the child component (CustomInput) by calling these methods directly on the ref.
*/