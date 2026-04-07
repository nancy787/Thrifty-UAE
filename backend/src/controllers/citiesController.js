const { UAE_CITIES } = require("../data/uaeData");

/**
 * GET /api/v1/cities
 * Returns all UAE cities available for pickup/dropoff.
 *
 * Query params:
 *   ?search=dub   → filter by partial name match (case-insensitive)
 */
const getCities = (req, res) => {
  let cities = UAE_CITIES;

  if (req.query.search) {
    const q = req.query.search.toLowerCase();
    cities = cities.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.emirate.toLowerCase().includes(q)
    );
  }

  res.json({
    success: true,
    count: cities.length,
    data: cities,
  });
};

/**
 * GET /api/v1/cities/:cityId
 * Returns a single city by id.
 */
const getCityById = (req, res) => {
  const city = UAE_CITIES.find((c) => c.id === req.params.cityId);

  if (!city) {
    return res.status(404).json({
      success: false,
      message: `City '${req.params.cityId}' not found`,
    });
  }

  res.json({ success: true, data: city });
};

module.exports = { getCities, getCityById };