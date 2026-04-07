/**
 * UAE Car Rental Locations Data
 *
 * Structure:
 *  - Each city has an id, name, emirate, and lat/lng (city centre)
 *  - Each location belongs to a city and has its own coordinates
 *    so the frontend can show a map pin if needed.
 *
 * Tags:
 *  - "airport"      → airport terminal
 *  - "delivery"     → delivery & collection only (no walk-in counter)
 *  - "city_office"  → walk-in branch
 *  - "hotel"        → hotel collection point
 */

const UAE_CITIES = [
  { id: "dubai",       name: "Dubai",       emirate: "Dubai",         lat: 25.2048,  lng: 55.2708 },
  { id: "abu_dhabi",   name: "Abu Dhabi",   emirate: "Abu Dhabi",     lat: 24.4539,  lng: 54.3773 },
  { id: "sharjah",     name: "Sharjah",     emirate: "Sharjah",       lat: 25.3463,  lng: 55.4209 },
  { id: "ajman",       name: "Ajman",       emirate: "Ajman",         lat: 25.4052,  lng: 55.5136 },
  { id: "rak",         name: "Ras Al Khaimah", emirate: "RAK",        lat: 25.7895,  lng: 55.9432 },
  { id: "fujairah",    name: "Fujairah",    emirate: "Fujairah",      lat: 25.1288,  lng: 56.3265 },
  { id: "umm_al_quwain", name: "Umm Al Quwain", emirate: "UAQ",       lat: 25.5647,  lng: 55.5533 },
];

const UAE_LOCATIONS = [
  // ── Dubai ───────────────────────────────────────────────────────
  { id: "dxb_t1_arr",   cityId: "dubai", name: "Dubai Airport Terminal 1 (Arrival Area)",    tags: ["airport"],  lat: 25.2532, lng: 55.3657 },
  { id: "dxb_t1_dep",   cityId: "dubai", name: "Dubai Airport Terminal 1 (Departures Area)", tags: ["airport"],  lat: 25.2558, lng: 55.3641 },
  { id: "dxb_t2",       cityId: "dubai", name: "Dubai Airport Terminal 2",                   tags: ["airport"],  lat: 25.2494, lng: 55.3538 },
  { id: "dxb_t3",       cityId: "dubai", name: "Dubai Airport Terminal 3",                   tags: ["airport"],  lat: 25.2546, lng: 55.3644 },
  { id: "dxb_dcc",      cityId: "dubai", name: "Deira City Centre",                          tags: ["city_office"], lat: 25.2512, lng: 55.3286 },
  { id: "dxb_bbt",      cityId: "dubai", name: "Business Bay (Delivery & Collection Only)",  tags: ["delivery"], lat: 25.1865, lng: 55.2611 },
  { id: "dxb_crc_alq",  cityId: "dubai", name: "Central Reservation Cell (Al Quoz)",         tags: ["city_office"], lat: 25.1407, lng: 55.2184 },
  { id: "dxb_dafza",    cityId: "dubai", name: "Dafza (Delivery & Collection Only)",          tags: ["delivery"], lat: 25.2547, lng: 55.3901 },
  { id: "dxb_damac",    cityId: "dubai", name: "Damac Hills (Delivery & Collection Only)",   tags: ["delivery"], lat: 24.9998, lng: 55.2395 },
  { id: "dxb_difc",     cityId: "dubai", name: "DIFC (Delivery & Collection Only)",          tags: ["delivery"], lat: 25.2118, lng: 55.2796 },
  { id: "dxb_dnata",    cityId: "dubai", name: "Dnata Travel Centre – Deira",                tags: ["city_office"], lat: 25.2648, lng: 55.3143 },
  { id: "dxb_downtown", cityId: "dubai", name: "Downtown Dubai (Delivery & Collection Only)",tags: ["delivery"], lat: 25.1972, lng: 55.2744 },
  { id: "dxb_jbr",      cityId: "dubai", name: "JBR – The Walk",                             tags: ["city_office"], lat: 25.0780, lng: 55.1325 },
  { id: "dxb_jebali",   cityId: "dubai", name: "Jebel Ali (Delivery & Collection Only)",     tags: ["delivery"], lat: 24.9797, lng: 55.0587 },
  { id: "dxb_mall_em",  cityId: "dubai", name: "Mall of the Emirates",                       tags: ["city_office"], lat: 25.1185, lng: 55.2006 },
  { id: "dxb_marina",   cityId: "dubai", name: "Dubai Marina Mall",                          tags: ["city_office"], lat: 25.0779, lng: 55.1399 },
  { id: "dxb_palm",     cityId: "dubai", name: "Palm Jumeirah (Delivery & Collection Only)", tags: ["delivery"], lat: 25.1124, lng: 55.1390 },

  // ── Abu Dhabi ────────────────────────────────────────────────────
  { id: "auh_airport",  cityId: "abu_dhabi", name: "Abu Dhabi International Airport",         tags: ["airport"],  lat: 24.4330, lng: 54.6511 },
  { id: "auh_corniche", cityId: "abu_dhabi", name: "Corniche Office",                         tags: ["city_office"], lat: 24.4774, lng: 54.3713 },
  { id: "auh_yas",      cityId: "abu_dhabi", name: "Yas Island (Delivery & Collection Only)", tags: ["delivery"], lat: 24.4879, lng: 54.6077 },
  { id: "auh_khalidiya",cityId: "abu_dhabi", name: "Khalidiya Branch",                        tags: ["city_office"], lat: 24.4753, lng: 54.3496 },
  { id: "auh_musaffah", cityId: "abu_dhabi", name: "Musaffah Industrial Area",                tags: ["city_office"], lat: 24.3629, lng: 54.4882 },
  { id: "auh_marina",   cityId: "abu_dhabi", name: "Marina Mall",                             tags: ["city_office"], lat: 24.4780, lng: 54.3234 },

  // ── Sharjah ──────────────────────────────────────────────────────
  { id: "shj_airport",  cityId: "sharjah", name: "Sharjah International Airport",             tags: ["airport"],  lat: 25.3259, lng: 55.5172 },
  { id: "shj_rolla",    cityId: "sharjah", name: "Rolla Branch",                              tags: ["city_office"], lat: 25.3584, lng: 55.3906 },
  { id: "shj_mega",     cityId: "sharjah", name: "Mega Mall",                                 tags: ["city_office"], lat: 25.3324, lng: 55.3959 },
  { id: "shj_industrial",cityId:"sharjah", name: "Industrial Area Branch",                    tags: ["city_office"], lat: 25.3067, lng: 55.4701 },

  // ── Ajman ────────────────────────────────────────────────────────
  { id: "ajm_airport",  cityId: "ajman", name: "Ajman City Centre",                           tags: ["city_office"], lat: 25.4174, lng: 55.4750 },
  { id: "ajm_corniche", cityId: "ajman", name: "Ajman Corniche Branch",                       tags: ["city_office"], lat: 25.4189, lng: 55.4333 },
  { id: "ajm_al_nuaimia",cityId:"ajman", name: "Al Nuaimia (Delivery & Collection Only)",     tags: ["delivery"], lat: 25.4052, lng: 55.4502 },

  // ── RAK ──────────────────────────────────────────────────────────
  { id: "rak_airport",  cityId: "rak", name: "RAK International Airport",                     tags: ["airport"],  lat: 25.6135, lng: 55.9388 },
  { id: "rak_city",     cityId: "rak", name: "RAK City Centre",                               tags: ["city_office"], lat: 25.7895, lng: 55.9432 },
  { id: "rak_al_hamra", cityId: "rak", name: "Al Hamra Village (Delivery & Collection Only)", tags: ["delivery"], lat: 25.6909, lng: 55.7863 },

  // ── Fujairah ─────────────────────────────────────────────────────
  { id: "fuj_airport",  cityId: "fujairah", name: "Fujairah International Airport",           tags: ["airport"],  lat: 25.1122, lng: 56.3240 },
  { id: "fuj_city",     cityId: "fujairah", name: "Fujairah City Branch",                     tags: ["city_office"], lat: 25.1288, lng: 56.3265 },
  { id: "fuj_port",     cityId: "fujairah", name: "Fujairah Port (Delivery & Collection Only)",tags:["delivery"], lat: 25.1109, lng: 56.3533 },

  // ── Umm Al Quwain ────────────────────────────────────────────────
  { id: "uaq_city",     cityId: "umm_al_quwain", name: "UAQ City Branch",                     tags: ["city_office"], lat: 25.5647, lng: 55.5533 },
  { id: "uaq_marina",   cityId: "umm_al_quwain", name: "UAQ Marina (Delivery & Collection Only)", tags: ["delivery"], lat: 25.5620, lng: 55.5503 },
];

module.exports = { UAE_CITIES, UAE_LOCATIONS };