const { UAE_CITIES, UAE_LOCATIONS } = require("../data/uaeData");

/**
 * GET /api/v1/locations
 * Returns all locations (optionally filtered).
 *
 * Query params:
 *   ?cityId=dubai          → filter by cityId
 *   ?tag=airport           → filter by tag (airport | delivery | city_office | hotel)
 *   ?search=terminal       → partial name search
 */
const getLocations = (req, res) => {
  let locations = UAE_LOCATIONS;

  if (req.query.cityId) {
    const cityExists = UAE_CITIES.find((c) => c.id === req.query.cityId);
    if (!cityExists) {
      return res.status(404).json({
        success: false,
        message: `City '${req.query.cityId}' not found`,
      });
    }
    locations = locations.filter((l) => l.cityId === req.query.cityId);
  }

  if (req.query.tag) {
    locations = locations.filter((l) => l.tags.includes(req.query.tag));
  }

  if (req.query.search) {
    const q = req.query.search.toLowerCase();
    locations = locations.filter((l) => l.name.toLowerCase().includes(q));
  }

  // Attach city name for convenience
  const enriched = locations.map((l) => {
    const city = UAE_CITIES.find((c) => c.id === l.cityId);
    return { ...l, cityName: city ? city.name : null };
  });

  res.json({
    success: true,
    count: enriched.length,
    data: enriched,
  });
};

/**
 * GET /api/v1/locations/:locationId
 * Returns a single location by id.
 */
const getLocationById = (req, res) => {
  const location = UAE_LOCATIONS.find((l) => l.id === req.params.locationId);

  if (!location) {
    return res.status(404).json({
      success: false,
      message: `Location '${req.params.locationId}' not found`,
    });
  }

  const city = UAE_CITIES.find((c) => c.id === location.cityId);
  res.json({ success: true, data: { ...location, cityName: city?.name } });
};

/**
 * GET /api/v1/locations/by-city/:cityId
 * Returns all locations for a specific city — the key endpoint
 * used by the frontend dropdown.
 *
 * Query params:
 *   ?tag=airport            → only airport locations
 *   ?excludeDeliveryOnly=true → hide delivery-only locations
 */
const getLocationsByCity = (req, res) => {
  const { cityId } = req.params;

  const city = UAE_CITIES.find((c) => c.id === cityId);
  if (!city) {
    return res.status(404).json({
      success: false,
      message: `City '${cityId}' not found`,
    });
  }

  let locations = UAE_LOCATIONS.filter((l) => l.cityId === cityId);

  if (req.query.tag) {
    locations = locations.filter((l) => l.tags.includes(req.query.tag));
  }

  if (req.query.excludeDeliveryOnly === "true") {
    locations = locations.filter((l) => !l.tags.includes("delivery"));
  }

  res.json({
    success: true,
    city,
    count: locations.length,
    data: locations,
  });
};

module.exports = { getLocations, getLocationById, getLocationsByCity };