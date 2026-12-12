import { Router } from "express";
import { pool } from "../db.js";
import { parseId, validateArtwork } from "../validation.js";

const router = Router();

// Stage 11: ownership rule
// The user ID comes exclusively from req.user.id,
// obtained from the verified JWT token.

// Select artworks together with category names
const SELECT_ARTWORK = `
  SELECT
    a.id,
    a.title,
    a.sold,
    a.artwork_type,
    a.image,
    a.categorie_id,
    c.nume AS categorie_nume,
    a.created_at
  FROM artworks a
  LEFT JOIN categories c ON c.id = a.categorie_id
`;

// Convert MariaDB boolean values
function mapArtwork(row) {
  return {
    ...row,
    sold: Boolean(row.sold)
  };
}

// Get a single artwork belonging to the current user
async function getArtwork(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_ARTWORK}
     WHERE a.id = ? AND a.user_id = ?`,
    [id, userId]
  );

  return rows.length > 0
    ? mapArtwork(rows[0])
    : null;
}

// Validate ID and load artwork
async function loadArtwork(req, res) {
  const id = parseId(req.params.id);

  if (id === null) {
    res.status(400).json({
      error: "Invalid ID"
    });

    return null;
  }

  const artwork = await getArtwork(id, req.user.id);

  if (!artwork) {
    res.status(404).json({
      error: "Artwork not found"
    });

    return null;
  }

  return artwork;
}

// GET /artworks
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_ARTWORK}
     WHERE a.user_id = ?
     ORDER BY a.id ASC`,
    [req.user.id]
  );

  res.status(200).json(rows.map(mapArtwork));
});

// GET /artworks/:id
router.get("/:id", async (req, res) => {
  const artwork = await loadArtwork(req, res);

  if (artwork) {
    res.status(200).json(artwork);
  }
});

// POST /artworks
router.post("/", async (req, res) => {
  const { errors, data } = validateArtwork(req.body ?? {});

  if (errors.length > 0) {
    return res.status(400).json({
      error: errors.join("; ")
    });
  }

  const [result] = await pool.query(
    `INSERT INTO artworks
      (user_id, categorie_id, title, sold, artwork_type, image)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      req.user.id,
      data.categorie_id,
      data.title,
      data.sold,
      data.artwork_type,
      data.image
    ]
  );

  const artwork = await getArtwork(
    result.insertId,
    req.user.id
  );

  res.status(201).json(artwork);
});

// PATCH /artworks/:id
router.patch("/:id", async (req, res) => {
  const artwork = await loadArtwork(req, res);

  if (!artwork) return;

  const { errors, data } = validateArtwork(
    req.body ?? {},
    { partial: true }
  );

  if (errors.length > 0) {
    return res.status(400).json({
      error: errors.join("; ")
    });
  }

  const columns = Object.keys(data);

  if (columns.length === 0) {
    return res.status(400).json({
      error: "Nothing to update"
    });
  }

  const set = columns
    .map((column) => `${column} = ?`)
    .join(", ");

  await pool.query(
    `UPDATE artworks
     SET ${set}
     WHERE id = ? AND user_id = ?`,
    [
      ...columns.map((column) => data[column]),
      artwork.id,
      req.user.id
    ]
  );

  const updatedArtwork = await getArtwork(
    artwork.id,
    req.user.id
  );

  res.status(200).json(updatedArtwork);
});

// DELETE /artworks/:id
router.delete("/:id", async (req, res) => {
  const artwork = await loadArtwork(req, res);

  if (!artwork) return;

  await pool.query(
    "DELETE FROM artworks WHERE id = ? AND user_id = ?",
    [artwork.id, req.user.id]
  );

  res.status(204).end();
});

export default router;