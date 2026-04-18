import React, { useState, useDeferredValue } from "react";

const UseDeferredValueHook = () => {
  const [query, setQuery] = useState("");
  const itemsArray = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

  const deferredQuery = useDeferredValue(query);

  const filteredItems = itemsArray.filter((item) =>
    item.toLowerCase().includes(deferredQuery.toLowerCase()),
  );
  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search items..."
      />
      {query !== deferredQuery && <p>Updating results...</p>}
      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default UseDeferredValueHook;


/*
useDeferredValue is a hook in React that allows you to defer the update of a value until the next render.
In the example provided, the useDeferredValue hook is used to defer the update of the query state until the next render. 
This means that when the user types in the search input, the query state is updated immediately, but the deferredQuery value will only update on the next render. 
This can help improve performance by preventing unnecessary re-renders while the user is typing, especially when filtering a large list of items.
The filteredItems variable is computed based on the deferredQuery value, 
which allows the UI to remain responsive while the user is typing and provides feedback that results are being <updated className="deferred"></updated>

difference between useDeferredValue and useTransition:
- useDeferredValue is used to defer the update of a value until the next render, 
while useTransition is used to manage the state of a transition, 
which indicates that a component is in the process of updating or changing.
- useDeferredValue allows you to defer the update of a specific value, 
while useTransition allows you to manage the state of an entire transition, 
including whether it is pending or not.
- useDeferredValue is useful for improving performance by preventing unnecessary re-renders while the user is typing, 
while useTransition is useful for providing feedback during long-running operations, such as filtering a large list of items.

*/
