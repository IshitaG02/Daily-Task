
const http = require("node:http");

const PORT = process.env.PORT || 3000;

const recipes = [
  {
    id: 1,
    name: "Pancakes",
    ingredients: ["Flour", "Milk", "Eggs"],
    substitutions: {
      Milk: "Almond Milk",
      Eggs: "Mashed Banana",
    },
  },
  {
    id: 2,
    name: "Pasta",
    ingredients: ["Pasta", "Tomatoes", "Cheese"],
    substitutions: {
      Cheese: "Nutritional Yeast",
    },
  },
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/recipes" && req.method === "GET") {
    res.writeHead(200);
    return res.end(JSON.stringify(recipes));
  }

  if (req.url === "/grocery-list" && req.method === "GET") {
    const groceryList = recipes.flatMap((recipe) => recipe.ingredients);

    res.writeHead(200);
    return res.end(JSON.stringify({ groceryList }));
  }

  if (req.url === "/substitutions" && req.method === "GET") {
    const substitutions = recipes.map((recipe) => ({
      recipe: recipe.name,
      alternatives: recipe.substitutions,
    }));

    res.writeHead(200);
    return res.end(JSON.stringify(substitutions));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Recipe Planner running on port ${PORT}`);
});

server.on("error", (error) => {
  console.error("Service startup error:", error.message);
  process.exitCode = 1;
});
