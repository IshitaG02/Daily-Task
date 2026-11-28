
const express = require("express");
const vehicles = require("../data/vehicles");

const router = express.Router();

// 1. GET all vehicles
router.get("/", (req, res) => {
  res.status(200).json({
    message: "Vehicles fetched successfully",
    count: vehicles.length,
    vehicles
  });
});

// 2. GET vehicle by ID
router.get("/:id", (req, res) => {
  const vehicle = vehicles.find(
    (v) => v.id === Number(req.params.id)
  );

  if (!vehicle) {
    return res.status(404).json({
      error: "Vehicle not found"
    });
  }

  res.status(200).json({
    message: "Vehicle details fetched successfully",
    vehicle
  });
});

// 3. POST add a new vehicle
router.post("/", (req, res) => {
  const {
    registrationNumber,
    model,
    vehicleType,
    healthStatus,
    mileage,
    serviceDueDate
  } = req.body;

  if (
    !registrationNumber ||
    !model ||
    !vehicleType ||
    !healthStatus ||
    mileage === undefined ||
    !serviceDueDate
  ) {
    return res.status(400).json({
      error: "All vehicle fields are required"
    });
  }

  if (!Number.isFinite(mileage) || mileage < 0) {
    return res.status(400).json({
      error: "Mileage must be a non-negative number"
    });
  }

  const validHealthStatuses = [
    "Good",
    "Needs Attention",
    "Critical"
  ];

  if (!validHealthStatuses.includes(healthStatus)) {
    return res.status(400).json({
      error: "Invalid vehicle health status"
    });
  }

  const duplicate = vehicles.find(
    (v) => v.registrationNumber.toLowerCase() ===
      registrationNumber.toLowerCase()
  );

  if (duplicate) {
    return res.status(409).json({
      error: "Vehicle registration number already exists"
    });
  }

  const newVehicle = {
    id: vehicles.length
      ? Math.max(...vehicles.map((v) => v.id)) + 1
      : 1,
    registrationNumber,
    model,
    vehicleType,
    healthStatus,
    mileage,
    serviceDueDate,
    serviceRecords: []
  };

  vehicles.push(newVehicle);

  res.status(201).json({
    message: "Vehicle added successfully",
    vehicle: newVehicle
  });
});

// 4. POST add a service record
router.post("/:id/service-records", (req, res) => {
  const vehicle = vehicles.find(
    (v) => v.id === Number(req.params.id)
  );

  if (!vehicle) {
    return res.status(404).json({
      error: "Vehicle not found"
    });
  }

  const { serviceDate, description, cost, odometer } = req.body;

  if (
    !serviceDate ||
    !description ||
    cost === undefined ||
    odometer === undefined
  ) {
    return res.status(400).json({
      error: "Service date, description, cost and odometer are required"
    });
  }

  if (
    !Number.isFinite(cost) ||
    cost < 0 ||
    !Number.isFinite(odometer) ||
    odometer < vehicle.mileage
  ) {
    return res.status(400).json({
      error: "Invalid cost or odometer reading"
    });
  }

  const serviceRecord = {
    id: vehicle.serviceRecords.length + 1,
    serviceDate,
    description,
    cost,
    odometer
  };

  vehicle.serviceRecords.push(serviceRecord);
  vehicle.mileage = odometer;

  res.status(201).json({
    message: "Service record added successfully",
    serviceRecord
  });
});

module.exports = router;
