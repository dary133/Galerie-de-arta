
// API address
export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001";

// Handle HTTP requests
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));

    throw new Error(
      body.error || `Server error: ${res.status}`
    );
  }

  return res.status === 204 ? null : res.json();
}

// Get all artworks
export function fetchArtworks() {
  return request("/artworks");
}

// Add a new artwork
export function createArtwork(artwork) {
  return request("/artworks", {
    method: "POST",
    body: JSON.stringify(artwork)
  });
}

// Update an artwork
export function updateArtwork(id, changes) {
  return request(`/artworks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes)
  });
}

// Delete an artwork
export function deleteArtwork(id) {
  return request(`/artworks/${id}`, {
    method: "DELETE"
  });
}

// Fetch a single artwork by ID
export function fetchArtwork(id) {
  return request(`/artworks/${id}`);
}
// Get all categories
export function fetchCategories() {
  return request("/categories");
}
// Upload an artwork image
export async function uploadImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`${API_URL}/uploads`, {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Could not upload image.");
  }

  return data.image;
}

// Resolve artwork image paths
export function getArtworkImageUrl(image) {
  if (!image) {
    return "";
  }

  if (image.startsWith("/uploads/")) {
    return `${API_URL.replace(/\/$/, "")}${image}`;
  }

  return image;
}