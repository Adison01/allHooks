import React, {useState, createContext, useContext} from 'react'

const GlobalStateContext = createContext();

export const ContextExample = () => {
    const [isToggle, setIsToggle] = useState(false);
  return (
    <GlobalStateContext.Provider value={{ isToggle, setIsToggle }}>
    <div>
        <h1>Parent Component</h1>
        <ChildToggle />
        <ChildDisplay />
      </div>
    </GlobalStateContext.Provider>
  )
}



export const ChildToggle = () => {
    const {setIsToggle} = useContext(GlobalStateContext);
    return (
        <div>
            <button onClick={()=>setIsToggle((prev)=> !prev)}>Toggle State</button>
        </div>
    )
};

export const ChildDisplay = () => {
        const {isToggle} = useContext(GlobalStateContext);
    return ( 
        <div>
           <p>{isToggle ? "Toggled On" : "Toggled Off"}</p>
        </div>
    )
}

