import React, { useState } from "react";
import "./ItemList.css";

function ItemList() {
  const initialItems = ["Apple", "Banana", "Mango", "Orange"];
  const [items, setItems] = useState(initialItems);

  const removeItem = (indexToRemove) => {
    setItems(items.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="list-container">
      <h2>Fruit List</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index} className="list-item">
            {item}
            <button className="remove-btn" onClick={() => removeItem(index)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p className="empty-msg">No items left!</p>}
    </div>
  );
}

export default ItemList;