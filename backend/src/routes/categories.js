
import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET /categories
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT id, nume FROM categories ORDER BY nume"
  );

  res.status(200).json(rows);
});

export default router;
