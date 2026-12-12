// API address
export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "art_gallery_token";

// Get the saved JWT token
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Save or remove the JWT token
export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

// Handle expired or invalid tokens
let onUnauthorized = () => {};

export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

// Handle HTTP requests
async function request(path, options = {}) {
  const token = getToken();

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));

    if (
      res.status === 401 &&
      token &&
      !path.startsWith("/auth/")
    ) {
      onUnauthorized();
    }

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
  const token = getToken();

  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`${API_URL}/uploads`, {
    method: "POST",
    headers: token
      ? { Authorization: `Bearer ${token}` }
      : {},
    body: formData
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token) {
      onUnauthorized();
    }

    throw new Error(
      data.error || "Could not upload image."
    );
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

// Stage 11: Authentication

// Login
export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola })
  });
}

// Register a new user
export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola })
  });
}

// Get the authenticated user
export function fetchMe() {
  return request("/auth/me");
}
// Get all publicly displayed artworks
export function fetchPublicArtworks() {
  return request("/gallery");
}
// Get public artwork details
export function fetchPublicArtwork(id) {
  return request(`/gallery/${id}`);
}