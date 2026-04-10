const express = require("express");
const cors = require("cors");
const gamesRouter = require("./routes/games");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/games", gamesRouter);

// API Documentation
app.use("/docs", express.static(path.join(__dirname, "docs")));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "🎮 Game API is running" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`🎮 Game API running at http://localhost:${PORT}`);
  console.log(`📚 API Docs available at http://localhost:${PORT}/docs`);
});

module.exports = app;