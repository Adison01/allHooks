//subscribe, getSnapshot 

let state = {pokemons: []} // initial state
let listeners = [] // list of subscribers


export const fetchPokemons = async() =>{
    const response = await fetch( "https://pokeapi.co/api/v2/pokemon?limit=5")
    const data = await response.json();
    state = { pokemons: data.results}
    listeners.forEach(listener => listener()) //notify all subscribers about the state change
}

export const getState =()=>state;

export const subscribe = (listener) =>{
    listeners.push(listener) // add the listener to the list of <subscribers> </subscribers>
 return () => {
    listeners = listeners.filter(l => l !== listener) // remove the listener from the list of subscribers when it unsubscribes
 }
}