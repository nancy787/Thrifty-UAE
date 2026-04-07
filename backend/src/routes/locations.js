const express = require("express");
const router = express.Router();
const {
  getLocations,
  getLocationById,
  getLocationsByCity,
} = require("../controllers/locationsController");

// GET /api/v1/locations
router.get("/", getLocations);

// GET /api/v1/locations/by-city/:cityId   ← key route for dropdown
router.get("/by-city/:cityId", getLocationsByCity);

// GET /api/v1/locations/:locationId
router.get("/:locationId", getLocationById);

module.exports = router;