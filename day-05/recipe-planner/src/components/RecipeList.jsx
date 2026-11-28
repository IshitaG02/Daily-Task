
import RecipeCard from "./RecipeCard";

function RecipeList({ recipes, loading, error, onAddToGrocery }) {

  // Loading state
  if (loading) {
    return <p className="status-message">Loading recipes...</p>;
  }

  // Error state
  if (error) {
    return <p className="error-message">{error}</p>;
  }

  // Empty state
  if (recipes.length === 0) {
    return <p className="status-message">No recipes found. Add a recipe!</p>;
  }

  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onAddToGrocery={onAddToGrocery}
        />
      ))}
    </div>
  );
}

export default RecipeList;
