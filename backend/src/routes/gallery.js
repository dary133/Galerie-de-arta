import { Router } from "express";
import { pool } from "../db.js";
import { parseId } from "../validation.js";

const router = Router();

const SELECT_ARTWORK = `
  SELECT
    a.id,
    a.title,
    a.sold,
    a.artwork_type,
    a.image,
    a.categorie_id,
    c.nume AS categorie_nume,
    u.nume AS artist_name
  FROM artworks a
  LEFT JOIN categories c ON c.id = a.categorie_id
  JOIN users u ON u.id = a.user_id
`;

function mapArtwork(row) {
  return {
    ...row,
    sold: Boolean(row.sold)
  };
}

// GET /gallery - All public artworks
router.get("/", async (req, res) => {
  const [rows] = await pool.query(`
    ${SELECT_ARTWORK}
    ORDER BY a.id ASC
  `);

  res.json(rows.map(mapArtwork));
});

// GET /gallery/:id - Public artwork details
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      error: "Invalid ID"
    });
  }

  const [rows] = await pool.query(
    `${SELECT_ARTWORK} WHERE a.id = ?`,
    [id]
  );

  if (rows.length === 0) {
    return res.status(404).json({
      error: "Artwork not found"
    });
  }

  res.json(mapArtwork(rows[0]));
});

export default router;