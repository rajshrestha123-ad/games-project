const express = require("express");
const cors = require("cors");
const path = require("path");

const gamesRouter = require("./routes/games");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// API Routes
app.use("/api/games", gamesRouter);

// API Docs - serve static apidoc output
app.use("/docs", express.static(path.join(__dirname, "apidoc")));

// Root redirect to client
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 404 handler for unknown API routes
app.use("/api/*", (req, res) => {
  res.status(404).json({ success: false, message: "API endpoint not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined
  });
});

// Only listen if not in test mode
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`🎮 Game API running at http://localhost:${PORT}`);
    console.log(`📖 API Docs at http://localhost:${PORT}/docs`);
  });
}

module.exports = app;
