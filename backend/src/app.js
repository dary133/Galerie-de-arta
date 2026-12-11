
import express from "express";
import cors from "cors";
import artworksRouter from "./routes/artworks.js";
import categoriesRouter from "./routes/categories.js";
import uploadsRouter, {
  uploadDirectory
} from "./routes/uploads.js";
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

// Category routes
app.use("/categories", categoriesRouter);

// Artwork image uploads
app.use("/uploads", uploadsRouter);

app.use("/uploads", express.static(uploadDirectory, {
  setHeaders(res) {
    res.setHeader("X-Content-Type-Options", "nosniff");
  }
}));
// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// Error handling
app.use((err, req, res, next) => {
  // Invalid foreign key
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({
      error: "Category does not exist"
    });
  }

  console.error(err);

  const status = err.status || 500;

  res.status(status).json({
    error: status === 500
      ? "Internal server error"
      : err.message
  });
});

export default app;
