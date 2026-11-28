
const express = require("express");
const vehicleRoutes = require("./routes/vehicleRoutes");

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Fleet Maintenance Tracker API is running!"
  });
});

// Vehicle API routes
app.use("/vehicles", vehicleRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
