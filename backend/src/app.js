import express from "express";
import cors from "cors";
import artworksRouter from "./routes/artworks.js";

const app = express();

// Configure CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173"
  })
);

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Artwork routes
app.use("/artworks", artworksRouter);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// Centralized error handling
app.use((err, req, res, next) => {
  console.error(err);

  const status = err.status || 500;

  res.status(status).json({
    error: status === 500
      ? "Internal server error"
      : err.message
  });
});

export default app;