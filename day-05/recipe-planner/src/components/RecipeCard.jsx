
function RecipeCard({ recipe, onAddToGrocery }) {
  return (
    <div className="recipe-card">
      <h3>{recipe.name}</h3>

      <p>{recipe.description}</p>

      <p>⏱️ {recipe.time}</p>

      <h4>Ingredients</h4>

      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      <button onClick={() => onAddToGrocery(recipe.ingredients)}>
        Add ingredients to grocery list
      </button>
    </div>
  );
}

export default RecipeCard;
