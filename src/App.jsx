// import { useState } from 'react'
import "./App.css";
import { ContextExample } from "./hooks/ContextExample";
import { StateExample } from "./hooks/StateExample";
import UseCallBackHook from "./hooks/UseCallBackHook";
import UseEffectHooks from "./hooks/UseEffectHooks";
import UseIdExample from "./hooks/UseIdExample";
import { UseImperativeHandleHookExample } from "./hooks/UseImperativeHandleHookExample";
import UseIntionEffectHook from "./hooks/UseIntionEffectHook";
import UseLayoutEffect from "./hooks/UseLayoutEffect";
import UseMemoHookExample from "./hooks/UseMemoHookExample";
import UseReducerExample from "./hooks/UseReducerExample";
import UseRefHookExample from "./hooks/UseRefHookExample";
import UseSyncExternalStoreHook from "./hooks/UseSyncExternalStoreHook";
import UseTransitionHookExample from "./hooks/UseTransitionHookExample";
import NetworkFetchFlow from "./hooks/NetworkFetchFlow";
import { ContxetHookHelper } from "./contextHooks/ContxetHookHelper";

function App() {
  return (
    <>
      <>---------------------------------</>

      <UseCallBackHook />
      <UseMemoHookExample />

      <ContxetHookHelper />

      <NetworkFetchFlow />

      <UseMemoHookExample />
      <UseSyncExternalStoreHook />
      <UseTransitionHookExample />
      <UseIdExample />
      <br />
      <UseIntionEffectHook />
      <UseLayoutEffect />
      <UseImperativeHandleHookExample />
      {/*
    <UseRefHookExample/>
  
    <UseReducerExample/>
    <ContextExample />
    <UseEffectHooks />
    <StateExample/> */}
    </>
  );
}

export default App;
/*
what is state in react?
state refer to the data that can change over time in a component. It allows you to create dynamic and interactive user interfaces.
In React, you can use the useState hook to manage state in functional components.
 The useState hook returns an array with two elements: the current state value and a function to update that state.
 You can call the update function to change the state, which will trigger a re-render of the component with the new state value.
 */

/*
 what is hooks in react?
 Hooks are functions that let you use state and other React features in functional components.
 They were introduced in React 16.8 to allow developers to use state and lifecycle methods without writing class components.
 Some commonly used hooks include:
 - useState: for managing state in functional components.
 - useEffect: for performing side effects in functional components, such as fetching data or subscribing to events.
 - useContext: for accessing context values in functional components.
 - useRef: for creating mutable references that persist across renders.
 - useMemo: for memoizing expensive calculations to optimize performance.
 - useCallback: for memoizing functions to prevent unnecessary re-renders.

 */

/*
what is the component lifecycle in react?
The component lifecycle in React refers to the series of methods that are invoked at different stages of a component's existence. These stages include:
1. Mounting: This is when a component is being created and inserted into the DOM. The main lifecycle methods during this stage are:
   - constructor: Initializes the component's state and binds event handlers.
   - getDerivedStateFromProps: Updates the state based on changes in props.
   - render: Returns the JSX to be rendered to the DOM.
   - componentDidMount: Invoked immediately after the component is mounted, often used for fetching data or setting up subscriptions.

2. Updating: This occurs when a component's state or props change, causing it to re-render. The main lifecycle methods during this stage are:
   - getDerivedStateFromProps: Updates the state based on changes in props.
   - shouldComponentUpdate: Determines whether the component should re-render based on changes in state or props.
   - render: Returns the JSX to be rendered to the DOM.
   - getSnapshotBeforeUpdate: Captures some information from the DOM before it is potentially changed.
   - componentDidUpdate: Invoked immediately after the component updates, often used for performing side effects based on changes in state or props.

3. Unmounting: This is when a component is being removed from the DOM. The main lifecycle method during this stage is:
   - componentWillUnmount: Invoked immediately before a component is unmounted and destroyed, often used for cleanup tasks such as canceling timers or removing event listeners.

4. Error Handling: This occurs when an error is thrown during rendering, in a lifecycle method, or in the constructor of any child component. The main lifecycle method during this stage is:
   - componentDidCatch: Invoked when an error is thrown, allowing you to handle the error and display a fallback UI.

 */
