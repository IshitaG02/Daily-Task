
# Day 5 – React State & Component Design

## Project: Recipe Planner

### 1. Project Overview

Recipe Planner is a React application that helps users explore recipes, find ingredient substitutions, and create a grocery list.

### 2. Reusable Components

The application uses four reusable components:

- RecipeList: Displays all recipes and handles loading, empty, and error states.
- RecipeCard: Displays individual recipe details and allows users to add ingredients to the grocery list.
- SubstitutionPanel: Displays alternative ingredients.
- GroceryList: Displays grocery items and allows users to remove them.

### 3. State Ownership

The main application state is managed in App.jsx using React useState.

The following states are maintained:

- recipes: Stores recipe information.
- groceryItems: Stores ingredients added to the grocery list.
- loading: Tracks whether recipes are loading.
- error: Stores error messages.

App.jsx passes the required data and functions to child components using props.

### 4. Component Structure

App.jsx
|
|-- RecipeList
|   |
|   |-- RecipeCard
|
|-- SubstitutionPanel
|
|-- GroceryList

### 5. Example Recipe Data

The application currently uses local sample data.

Example recipe object:

{
  "id": 1,
  "name": "Creamy Mushroom Pasta",
  "description": "A delicious and creamy pasta recipe.",
  "time": "25 minutes",
  "ingredients": ["Pasta", "Mushrooms", "Milk", "Garlic"]
}

Example API design for future integration:

GET /api/recipes

This endpoint could return a list of recipes from a backend server. The current project does not use a real API.

### 6. Loading, Empty, and Error States

- Loading State: Displays "Loading recipes..." while recipes are being loaded.
- Empty State: Displays a message when no recipes are available.
- Error State: Displays an error message if recipe loading fails.

### 7. Verification and Testing

The application was tested in the browser.

The following features were verified:

- Recipes display correctly.
- Ingredients can be added to the grocery list.
- Grocery items can be removed.
- Empty state displays correctly.
- Recipes can be restored.
- Error state displays correctly.
- Loading state appears when the page is refreshed.
- Responsive layout works on smaller screens.

### 8. Conclusion

This project demonstrates React component design, reusable components, props, state management using useState, and side effects using useEffect.
