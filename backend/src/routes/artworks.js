
import { Router } from "express";
import { parseId, validateArtwork } from "../validation.js";

const router = Router();

// Stage 9: artworks stored in memory
let artworks = [
  {
    id: 1,
    title: "Sunset Landscape",
    sold: false,
    artwork_type: "Painting",
    image: "/tablouri/sunset.png"
  },
  {
    id: 2,
    title: "Silent Forest",
    sold: true,
    artwork_type: "Painting",
    image: "/tablouri/forest.png"
  },
  {
    id: 3,
    title: "Abstract Flowers",
    sold: false,
    artwork_type: "Painting",
    image: "/tablouri/flowers.png"
  },
  {
    id: 4,
    title: "Pink Blossoms",
    sold: false,
    artwork_type: "Painting",
    image: "/tablouri/blossoms.png"
  },
  {
    id: 5,
    title: "Forgotten Knight",
    sold: false,
    artwork_type: "Painting",
    image: "/tablouri/knight.png"
  },
  {
    id: 6,
    title: "Panther",
    sold: false,
    artwork_type: "Illustration",
    image: "/tablouri/panther.png"
  },
  {
    id: 7,
    title: "Gold Panther",
    sold: false,
    artwork_type: "Painting",
    image: "/tablouri/gold-panther.png"
  },
  {
    id: 8,
    title: "Tropical Bloom",
    sold: false,
    artwork_type: "Painting",
    image: "/tablouri/bloom.png"
  },
  {
    id: 9,
    title: "Whispering Woods",
    sold: false,
    artwork_type: "Painting",
    image: "/tablouri/woods.png"
  },
  {
    id: 10,
    title: "Mythical Forest",
    sold: false,
    artwork_type: "Digital Art",
    image: "/tablouri/mythical.jpeg"
  },
  {
    id: 11,
    title: "Sakura Mountain",
    sold: false,
    artwork_type: "Digital Art",
    image: "/tablouri/sakura.jpeg"
  },
  {
    id: 12,
    title: "Coastal Path",
    sold: false,
    artwork_type: "Digital Art",
    image: "/tablouri/beach.jpeg"
  },
  {
    id: 13,
    title: "Pink Panther",
    sold: false,
    artwork_type: "Painting",
    image: "/tablouri/pink_panther.png"
  },
  {
    id: 14,
    title: "Christmas Underwater",
    sold: false,
    artwork_type: "Painting",
    image: "/tablouri/christmas_underwater.png"
  }
];

// Automatically calculate the next available ID
let nextId = Math.max(0, ...artworks.map((item) => item.id)) + 1;

// Find artwork by ID
function findArtworkIndex(req, res) {
  const id = parseId(req.params.id);

  if (id === null) {
    res.status(400).json({
      error: "Invalid ID"
    });

    return -1;
  }

  const index = artworks.findIndex(
    (artwork) => artwork.id === id
  );

  if (index === -1) {
    res.status(404).json({
      error: "Artwork not found"
    });
  }

  return index;
}

// GET /artworks
router.get("/", (req, res) => {
  res.status(200).json(artworks);
});

// GET /artworks/:id
router.get("/:id", (req, res) => {
  const index = findArtworkIndex(req, res);

  if (index === -1) return;

  res.status(200).json(artworks[index]);
});

// POST /artworks
router.post("/", (req, res) => {
  const { errors, data } = validateArtwork(req.body ?? {});

  if (errors.length > 0) {
    return res.status(400).json({
      error: errors.join("; ")
    });
  }

  const artwork = {
    id: nextId++,
    ...data
  };

  artworks.push(artwork);

  res.status(201).json(artwork);
});

// PATCH /artworks/:id
router.patch("/:id", (req, res) => {
  const index = findArtworkIndex(req, res);

  if (index === -1) return;

  const { errors, data } = validateArtwork(
    req.body ?? {},
    { partial: true }
  );

  if (errors.length > 0) {
    return res.status(400).json({
      error: errors.join("; ")
    });
  }

  artworks[index] = {
    ...artworks[index],
    ...data
  };

  res.status(200).json(artworks[index]);
});

// DELETE /artworks/:id
router.delete("/:id", (req, res) => {
  const index = findArtworkIndex(req, res);

  if (index === -1) return;

  artworks.splice(index, 1);

  res.status(204).end();
});

export default router;
