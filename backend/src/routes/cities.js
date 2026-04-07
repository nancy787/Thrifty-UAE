const express = require("express");
const router = express.Router();
const { getCities, getCityById } = require("../controllers/citiesController");

// GET /api/v1/cities
router.get("/", getCities);

// GET /api/v1/cities/:cityId
router.get("/:cityId", getCityById);

module.exports = router;