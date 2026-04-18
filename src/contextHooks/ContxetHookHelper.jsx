import React, { createContext, useReducer, useContext }from 'react'
const GlobalContext = createContext();

const initialState ={
    user:{
        name: "InitialName Value",
        age: 24,
    },
    theme:{
        darkTheme: false
    }
};

const reduce =(state, action)=>{
    switch(action.type){
        case "UPDATE_USER":
            return{
                ...state, 
                user:{
                    ...state.user,  name: action.payload
                }
            }
            case "UPDATE_THEME":
                return{
                    ...state,
                    theme:{ ...state.theme, darkTheme: !state.theme.darkTheme }
                }
                default: return state;
    }
}

export const UpdateComponent = () => {
     const {state, dispatch} = useContext(GlobalContext)
     return(
        <>
        <h5>{state.user.name}</h5>
        <button onClick={()=>dispatch({type:"UPDATE_USER",  payload: "UpdateNameHere"})}>UpdateName</button>
        </>
     )
}


export const ContxetHookHelper = () => {
    const [state, dispatch] = useReducer(reduce, initialState);
 return (
   <GlobalContext.Provider value={{ state, dispatch }}>
    <div>aaaaa</div>
   <UpdateComponent />
   </GlobalContext.Provider>
  )
}
export default ContxetHookHelper

const myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const originalArray = myArray;

const modifiedArray = originalArray.splice(2, 8); // Removes 8 elements starting at index 2
console.log(modifiedArray); // Output: [3, 4, 5, 6, 7, 8, 9, 10]
console.log(originalArray); // Output: [1, 2] (original array mutated by splice)    
console.log(myArray); // Output: [1, 2] (same reference as originalArray, also mutated)

// const newArray = myArray.slice(2,8);
// const newArrayy = myArray.slice(0);
// const newArray2 = myArray.slice(2);
// const newArray3 = myArray.slice(-6);    
// const newArray4 = myArray.slice(0, -2);
// const newArray5 = myArray.slice(-4, -1);               
// const newArray6 = myArray.splice(2, 4); // This will modify the original array and return the removed elements          

// console.log(newArray); // Output: [3, 4, 5, 6, 7, 8]
// console.log(newArrayy); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// console.log(newArray2); // Output: [3, 4, 5, 6, 7, 8, 9, 10]
// console.log(newArray3); // Output: [5, 6, 7, 8, 9, 10]
// console.log(newArray4); // Output: [1, 2, 3, 4, 5, 6, 7, 8]
// console.log(newArray5); // Output: [7, 8, 9]
// console.log(newArray6); // Output: [3, 4, 5, 6]
// console.log(myArray); // Output: [1, 2, 7, 8, 9, 10] (original array modified by splice)

