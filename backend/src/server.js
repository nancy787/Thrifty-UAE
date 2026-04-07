require("dotenv").config();
const express = require("express");
const cors = require("cors");

const cityRoutes = require("./routes/cities");
const locationRoutes = require("./routes/locations");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ─── Routes ──────────────────────────────────────────────────────
app.use("/api/v1/cities", cityRoutes);
app.use("/api/v1/locations", locationRoutes);

// Health check
app.get("/health", (_req, res) =>
  res.json({ status: "ok", timestamp: new Date().toISOString() })
);

// 404
app.use((_req, res) =>
  res.status(404).json({ success: false, message: "Route not found" })
);

// Global error handler
app.use(errorHandler);

app.listen(PORT, () =>
  console.log(`\n Port ${PORT} running → http://localhost:${PORT}\n`)
);

module.exports = app;