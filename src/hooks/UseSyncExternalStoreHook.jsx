import React, { useEffect, useSyncExternalStore } from "react";
import { subscribe, getState, fetchPokemons } from "./pokemonStore";

const UseSyncExternalStoreHook = () => {
//   const [pokemon, setPokemon] = useState([]);

  const { pokemons } = useSyncExternalStore( subscribe, getState );

useEffect(() => {
    fetchPokemons();
}, [])

//   useEffect(() => {
//     const fetchPokemons = async () => {
//       const response = await fetch(
//         "https://pokeapi.co/api/v2/pokemon?limit=10",
//       );
//       const data = await response.json();
//       console.log(">>>>>>>>>>>>>>>>>",data.count);
//       setPokemon(data.results);
      
//     };
//     fetchPokemons();
//   }, []);
  return <div>
    
    <h1>Pokemons List</h1>
    <ul>
      {
        pokemons.length ===0 ? <p>Loading...</p> : pokemons.map((poke) => <li key={poke.name}>{poke.name}</li>)   
      }
    </ul>
    </div>;
};

export default UseSyncExternalStoreHook;

/*
useSyncExternalStore is a hook in React that allows components to subscribe to an external store and receive updates when the store's state changes.
It is typically used in scenarios where you have a global state management solution, 
such as Redux or MobX, and you want your components to react to changes in that <state className="deferred"></state>
The useSyncExternalStore hook takes three arguments: a subscribe function, a getSnapshot function, and an optional getServerSnapshot function.
The subscribe function is responsible for subscribing to the external store and returning an unsubscribe function. 
The getSnapshot function is used to retrieve the current state from the external store, and it will be called whenever the store's state changes.
The optional getServerSnapshot function is used for server-side rendering and allows you to provide a snapshot of the state that can be used during the initial render on the server.
When you use the useSyncExternalStore hook in a component, it will automatically subscribe to the external store and re-render the component whenever the store's state changes.
This allows you to keep your components in sync with the external store and ensure that they always reflect the latest <state className="deferred"></state>



*/
