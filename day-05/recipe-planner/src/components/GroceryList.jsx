
function GroceryList({ items, onRemoveItem }) {
  return (
    <div className="grocery-list">
      <h3>My Grocery List</h3>

      {items.length === 0 ? (
        <p>Your grocery list is empty. Add ingredients from a recipe!</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={`${item}-${index}`}>
              {item}

              <button onClick={() => onRemoveItem(item)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <p>Total ingredients: {items.length}</p>
    </div>
  );
}

export default GroceryList;
