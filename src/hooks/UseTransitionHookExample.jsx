import React, { useState, useTransition } from 'react'

const UseTransitionHookExample = () => {
    const [query, setQuery] = useState("");
    const [filteredItems, setFilteredItems] = useState([]);
    const [isPending, startTransition] = useTransition();  

    const itemsArray = Array.from({length: 10000}, (_, i) => `Item ${i + 1}`);

    const handleFilter = (e) => {
      const value = e.target.value;
      setQuery(value);

      startTransition(() => {
        const filtered = itemsArray.filter((item) =>
          item.toLowerCase().includes(value.toLowerCase()),
        );
        setFilteredItems(filtered);
      });
    };
  return (
    <div>
        <input
        type="text"
        value={query}
        onChange={handleFilter}
        placeholder="Search items..."
        />
        {
            isPending && <p>Loading...</p> 
        }
        <ul>
            {filteredItems.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    </div>
  )
}

export default UseTransitionHookExample

/*
useTransition is a hook in React that allows you to manage the state of a transition, which is a way to indicate that a component is in the process of updating or changing.
In the example provided, the useTransition hook is used to manage the state of a search input and a list of filtered items. 
When the user types in the search input, the handleFilter function is called, which updates the query state and starts a transition using startTransition.
Inside the transition, the itemsArray is filtered based on the query, and the filteredItems state is updated with the results. 
The isPending variable indicates whether the transition is still in progress, allowing you to show a loading indicator while the filtering is happening.
The useTransition hook is useful for improving the user experience by providing feedback during long-running operations, 
such as filtering a large list of items. It allows you to keep the UI responsive and provide visual cues to users 
while they wait for the operation to <complete className="loading">Complete</complete>
*/