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
    throw new Error(`Server error: ${res.status}`);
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