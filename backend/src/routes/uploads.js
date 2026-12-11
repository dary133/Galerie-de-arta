
import { Router } from "express";
import multer from "multer";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const router = Router();

export const uploadDirectory = fileURLToPath(
  new URL("../../uploads/", import.meta.url)
);

// Create upload directory
mkdirSync(uploadDirectory, { recursive: true });

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
    fields: 0
  }
});

// Check image signature
function getExtension(buffer) {
  if (
    buffer.subarray(0, 8).toString("hex") ===
    "89504e470d0a1a0a"
  ) {
    return ".png";
  }

  if (
    buffer.subarray(0, 3).toString("hex") ===
    "ffd8ff"
  ) {
    return ".jpg";
  }

  if (
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return ".webp";
  }

  return null;
}

// Upload artwork image
router.post("/", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      error: "Please select an image."
    });
  }

  const extension = getExtension(req.file.buffer);

  if (!extension) {
    return res.status(400).json({
      error: "Only JPG, PNG and WEBP images are allowed."
    });
  }

  const filename = randomUUID() + extension;

  await writeFile(
    path.join(uploadDirectory, filename),
    req.file.buffer
  );

  res.status(201).json({
    image: `/uploads/${filename}`
  });
});

// Handle upload errors
router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      error: err.code === "LIMIT_FILE_SIZE"
        ? "Image must be smaller than 5 MB."
        : "Could not upload image."
    });
  }

  next(err);
});

export default router;
