
export const ARTWORK_TYPES = [
  "Painting",
  "Illustration",
  "Digital Art"
];

const TITLE_MAX = 100;

// Server-side validation
export function validateArtwork(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      errors: ["Invalid request body"],
      data
    };
  }

  // Validate title
  if (!partial || body.title !== undefined) {
    if (
      typeof body.title !== "string" ||
      body.title.trim() === ""
    ) {
      errors.push("Title is required");
    } else if (body.title.trim().length > TITLE_MAX) {
      errors.push(`Title must have maximum ${TITLE_MAX} characters`);
    } else {
      data.title = body.title.trim();
    }
  }

  // Validate artwork type
  if (!partial || body.artwork_type !== undefined) {
    const type = body.artwork_type ?? "Painting";

    if (!ARTWORK_TYPES.includes(type)) {
      errors.push(
        `Artwork type must be one of: ${ARTWORK_TYPES.join(", ")}`
      );
    } else {
      data.artwork_type = type;
    }
  }

  // Validate sold status
  if (body.sold !== undefined) {
    if (typeof body.sold !== "boolean") {
      errors.push("Sold must be true or false");
    } else {
      data.sold = body.sold;
    }
  } else if (!partial) {
    data.sold = false;
  }

  // Validate image
  if (body.image !== undefined) {
    if (typeof body.image !== "string") {
      errors.push("Image must be a string");
    } else {
      data.image = body.image.trim();
    }
  } else if (!partial) {
    data.image = "";
  }

  // Validate category
  if (!partial || body.categorie_id !== undefined) {
    const categoryId = body.categorie_id ?? null;

    if (
      categoryId !== null &&
      (!Number.isInteger(categoryId) || categoryId <= 0)
    ) {
      errors.push("Category ID must be a positive integer or null");
    } else {
      data.categorie_id = categoryId;
    }
  }

  return { errors, data };
}

// Validate ID
export function parseId(value) {
  const id = Number(value);

  return Number.isSafeInteger(id) && id > 0
    ? id
    : null;
}
