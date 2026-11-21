// Artwork types used throughout the application
export const ARTWORK_TYPES = [
  "Painting",
  "Illustration",
  "Digital Art"
];

// Filters displayed in the gallery
export const ARTWORK_FILTERS = [
  "All",
  ...ARTWORK_TYPES
];

// Labels for artwork types
export const ARTWORK_TYPE_LABELS = Object.fromEntries(
  ARTWORK_TYPES.map((type) => [type, type])
);