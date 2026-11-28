
import { useState, useEffect } from "react";

import RecipeList from "./components/RecipeList";
import SubstitutionPanel from "./components/SubstitutionPanel";
import GroceryList from "./components/GroceryList";

import "./App.css";

const initialRecipes = [
  {
    id: 1,
    name: "Creamy Mushroom Pasta",
    description: "A delicious and creamy pasta recipe.",
    time: "25 minutes",
    ingredients: ["Pasta", "Mushrooms", "Milk", "Garlic"],
  },
  {
    id: 2,
    name: "Healthy Veggie Wrap",
    description: "A fresh and healthy vegetable wrap.",
    time: "15 minutes",
    ingredients: ["Tortilla", "Lettuce", "Tomato", "Cheese"],
  },
  {
    id: 3,
    name: "Simple Pancakes",
    description: "Soft and fluffy homemade pancakes.",
    time: "20 minutes",
    ingredients: ["Flour", "Milk", "Eggs", "Sugar"],
  },
];

const substitutions = [
  { original: "Milk", alternative: "Almond Milk" },
  { original: "Butter", alternative: "Olive Oil" },
  { original: "Eggs", alternative: "Mashed Banana" },
  { original: "Cheese", alternative: "Tofu" },
];

function App() {
  // Main application state
  const [recipes, setRecipes] = useState(initialRecipes);
  const [groceryItems, setGroceryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Simulate loading recipes
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Add recipe ingredients to grocery list
  const addToGrocery = (ingredients) => {
    setGroceryItems((previousItems) => [
      ...new Set([...previousItems, ...ingredients]),
    ]);
  };

  // Remove an ingredient
  const removeGroceryItem = (itemToRemove) => {
    setGroceryItems((previousItems) =>
      previousItems.filter((item) => item !== itemToRemove)
    );
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Recipe Planner</h1>
        <p>Plan your meals. Find substitutions. Shop smarter.</p>
      </header>

      <main className="container">
        <section className="recipes-section">
          <h2>Explore Recipes</h2>

          <div className="test-controls">
            <button onClick={() => setRecipes([])}>
              Show Empty State
            </button>

            <button onClick={() => setRecipes(initialRecipes)}>
              Restore Recipes
            </button>

            <button
              onClick={() => setError("Unable to load recipes. Please try again.")}
            >
              Simulate Error
            </button>

            <button onClick={() => setError("")}>
              Clear Error
            </button>
          </div>

          <RecipeList
            recipes={recipes}
            loading={loading}
            error={error}
            onAddToGrocery={addToGrocery}
          />
        </section>

        <section className="side-section">
          <SubstitutionPanel substitutions={substitutions} />

          <GroceryList
            items={groceryItems}
            onRemoveItem={removeGroceryItem}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
