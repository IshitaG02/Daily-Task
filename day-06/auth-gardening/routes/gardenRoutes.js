
const express = require("express");

const authenticateToken = require("../middleware/auth");

const {
  authorizeRoles,
  checkGardenOwnership,
} = require("../middleware/authorize");

const router = express.Router();

// Admin-only route
router.get(
  "/admin",
  authenticateToken,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({
      message: "Welcome, gardening administrator!",
      access: "All gardens",
    });
  }
);

// Protected garden recommendations
router.get(
  "/:ownerId/recommendations",
  authenticateToken,
  checkGardenOwnership,
  (req, res) => {
    res.json({
      message: "Weather-based gardening recommendations",
      gardenOwner: req.user.id,
      recommendations: [
        "Water your plants early in the morning.",
        "Check soil moisture before watering.",
        "Protect delicate plants during heavy rainfall.",
        "Avoid adding fertilizer before expected heavy rain.",
      ],
    });
  }
);

// Protected garden notifications
router.get(
  "/:ownerId/notifications",
  authenticateToken,
  checkGardenOwnership,
  (req, res) => {
    res.json({
      message: "Your gardening notifications",
      notifications: [
        "Rain is expected tomorrow. Reduce watering.",
        "Check your plants for excess moisture.",
      ],
    });
  }
);

module.exports = router;
