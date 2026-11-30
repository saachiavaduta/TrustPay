
const express = require("express");
const cors = require("cors");
const os = require("os");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TrustPay backend is running!",
    status: "healthy",
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to TrustPay API"
  });
});

// Handle unknown routes
app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error"
  });
});

// Server configuration
const PORT = process.env.PORT || 5000;
const HOST = "0.0.0.0";

// Start server
const server = app.listen(PORT, HOST, () => {
  console.log("\n==================================");
  console.log("       TRUSTPAY BACKEND");
  console.log("==================================");
  console.log(`Server running on port ${PORT}`);
  console.log(`Local: http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/api/health`);

  // Display available network IP addresses
  const interfaces = os.networkInterfaces();

  console.log("\nNetwork URLs:");

  Object.values(interfaces).forEach((addresses) => {
    addresses.forEach((address) => {
      if (address.family === "IPv4" && !address.internal) {
        console.log(
          `Network: http://${address.address}:${PORT}`
        );
        console.log(
          `Health: http://${address.address}:${PORT}/api/health`
        );
      }
    });
  });

  console.log("\n==================================\n");
});

// Handle server errors
server.on("error", (error) => {
  console.error("Server startup error:", error.message);

  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
  }
});
