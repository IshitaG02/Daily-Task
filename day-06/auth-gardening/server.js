
require("dotenv").config();

const express = require("express");

const authRoutes = require("./routes/authRoutes");
const gardenRoutes = require("./routes/gardenRoutes");

const app = express();

// Middleware to read JSON request bodies
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Weather-Aware Gardening API is running!",
  });
});

// Authentication routes
app.use("/auth", authRoutes);

// Gardening routes
app.use("/gardens", gardenRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found.",
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Gardening server running on port ${PORT}`);
});
