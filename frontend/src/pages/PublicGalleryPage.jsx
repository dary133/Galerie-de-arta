import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  fetchPublicArtworks,
  getArtworkImageUrl
} from "../api.js";

import styles from "./PublicGalleryPage.module.css";

export default function PublicGalleryPage() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [artworkType, setArtworkType] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    fetchPublicArtworks()
      .then(setArtworks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Available categories
  const categories = [
    ...new Set(
      artworks
        .map((artwork) => artwork.categorie_nume)
        .filter(Boolean)
    )
  ].sort();

  // Search suggestions
  const suggestions = search.trim()
    ? artworks
        .filter((artwork) =>
          artwork.title
            .toLowerCase()
            .startsWith(search.trim().toLowerCase())
        )
        .slice(0, 6)
    : [];

  // Filter artworks
  const filteredArtworks = artworks.filter((artwork) => {
    const matchesSearch = artwork.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === "all" ||
      artwork.categorie_nume === category;

    const matchesType =
      artworkType === "all" ||
      artwork.artwork_type === artworkType;

    const matchesAvailability =
      availability === "all" ||
      (availability === "available" && !artwork.sold) ||
      (availability === "sold" && artwork.sold);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesType &&
      matchesAvailability
    );
  });

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setArtworkType("all");
    setAvailability("all");
    setShowSuggestions(false);
  }

  return (
    <section className={styles.gallery}>

      <h2 className={styles.title}>
        Art Collection
      </h2>

      <p className={styles.subtitle}>
        Discover our collection of paintings,
        illustrations and digital artworks.
      </p>

      {/* Search and filter toolbar */}

      <div className={styles.toolbar}>

        <div
          className={styles.searchWrapper}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setShowSuggestions(false);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setShowSuggestions(false);
            }
          }}
        >

          <div className={styles.searchBox}>

            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>

            <input
              type="search"
              placeholder="Search artworks..."
              aria-label="Search artworks"
              autoComplete="off"
              value={search}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSuggestions(true);
              }}
            />

          </div>

          {/* Search autocomplete */}

          {showSuggestions &&
            search.trim() &&
            suggestions.length > 0 && (
              <div className={styles.suggestions}>

                {suggestions.map((artwork) => (
                  <Link
                    key={artwork.id}
                    to={`/gallery/${artwork.id}`}
                    className={styles.suggestionItem}
                    onClick={() => setShowSuggestions(false)}
                  >

                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <circle cx="10.5" cy="10.5" r="6.5" />
                      <path d="m16 16 5 5" />
                    </svg>

                    <span>
                      {artwork.title.slice(0, search.trim().length)}
                      <strong>
                        {artwork.title.slice(search.trim().length)}
                      </strong>
                    </span>

                  </Link>
                ))}

              </div>
            )}

        </div>

        {/* Filter button */}

        <button
          type="button"
          className={styles.filterButton}
          onClick={() => {
            setShowFilters(!showFilters);
            setShowSuggestions(false);
          }}
          aria-expanded={showFilters}
        >

          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M4 6h16M7 12h10M10 18h4" />
          </svg>

          Filter

        </button>

      </div>

      {/* Filter options */}

      {showFilters && (
        <div className={styles.filters}>

          <label>
            Category

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">
                All categories
              </option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            Artwork type

            <select
              value={artworkType}
              onChange={(e) => setArtworkType(e.target.value)}
            >
              <option value="all">All artwork types</option>
              <option value="Painting">Painting</option>
              <option value="Illustration">Illustration</option>
              <option value="Digital Art">Digital Art</option>
            </select>
          </label>

          <label>
            Availability

            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
            >
              <option value="all">All artworks</option>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
            </select>
          </label>

          <button
            type="button"
            className={styles.clearButton}
            onClick={clearFilters}
          >
            Clear filters
          </button>

        </div>
      )}

      {/* Loading and errors */}

      {loading && (
        <p className={styles.empty}>
          Loading artworks...
        </p>
      )}

      {error && (
        <p className={styles.empty} role="alert">
          {error}
        </p>
      )}

      {!loading && !error && (
        <p className={styles.results}>
          Showing {filteredArtworks.length} of {artworks.length} artworks
        </p>
      )}

      {!loading &&
        !error &&
        filteredArtworks.length === 0 && (
          <p className={styles.empty}>
            No artworks match your search.
          </p>
        )}

      {/* Clickable artwork cards */}

      <div className={styles.grid}>

        {filteredArtworks.map((artwork) => (
          <Link
            key={artwork.id}
            to={`/gallery/${artwork.id}`}
            className={`${styles.card} ${styles.artworkLink}`}
          >

            <div className={styles.imageContainer}>

              {artwork.image && (
                <img
                  src={getArtworkImageUrl(artwork.image)}
                  alt={artwork.title}
                  className={styles.image}
                  loading="lazy"
                />
              )}

            </div>

            <div className={styles.content}>

              <h3>{artwork.title}</h3>

              <p>{artwork.artwork_type}</p>

              <p>{artwork.categorie_nume}</p>

              <p className={styles.artist}>
                Artist: {artwork.artist_name}
              </p>

              <span
                className={`${styles.status} ${
                  artwork.sold
                    ? styles.sold
                    : styles.available
                }`}
              >
                {artwork.sold ? "Sold" : "Available"}
              </span>

              <span className={styles.viewDetails}>
                View details →
              </span>

            </div>

          </Link>
        ))}

      </div>

      {/* Back to top */}

      <button
        type="button"
        className={styles.backToTop}
        onClick={() => {
          document.getElementById("top")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }}
      >
        Back to top ↑
      </button>

    </section>
  );
}