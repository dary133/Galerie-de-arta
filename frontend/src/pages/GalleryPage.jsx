
import { useEffect, useState } from "react";

import ArtworkList from "../components/ArtworkList.jsx";
import ArtworkForm from "../components/ArtworkForm.jsx";

import { ARTWORK_FILTERS } from "../constants.js";

import {
  createArtwork,
  deleteArtwork,
  fetchArtworks,
  fetchCategories,
  updateArtwork
} from "../api.js";

import styles from "./GalleryPage.module.css";

export default function GalleryPage() {
  const [artworks, setArtworks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showAllSuggestions, setShowAllSuggestions] = useState(false);
  const [typeFilter, setTypeFilter] = useState("All");

  // Load artworks and categories from API
  useEffect(() => {
    let ignore = false;

    async function loadArtworks() {
      try {
        const [artworkData, categoryData] = await Promise.all([
          fetchArtworks(),
          fetchCategories()
        ]);

        if (!ignore) {
          setArtworks(artworkData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadArtworks();

    return () => {
      ignore = true;
    };
  }, []);

  // Add artwork
  async function handleAdd(artwork) {
    const createdArtwork = await createArtwork(artwork);

    setArtworks((prev) => [
      ...prev,
      createdArtwork
    ]);
  }

  // Update Sold/Available
  async function handleToggle(id) {
    const artwork = artworks.find((item) => item.id === id);

    if (!artwork) {
      return;
    }

    try {
      setError(null);

      const updatedArtwork = await updateArtwork(id, {
        sold: !artwork.sold
      });

      setArtworks((prev) =>
        prev.map((item) =>
          item.id === id ? updatedArtwork : item
        )
      );
    } catch (err) {
      setError(`Could not update artwork: ${err.message}`);
    }
  }

  // Delete artwork
  async function handleDelete(id) {
    try {
      setError(null);

      await deleteArtwork(id);

      setArtworks((prev) =>
        prev.filter((artwork) => artwork.id !== id)
      );
    } catch (err) {
      setError(`Could not delete artwork: ${err.message}`);
    }
  }

  // Filter by artwork type
  function handleTypeFilter(type) {
    setTypeFilter(type);
    setSearch("");
    setShowSuggestions(false);
  }

  // Count available artworks
  const available = artworks.filter(
    (artwork) => !artwork.sold
  ).length;

  // Apply gallery filters
  const filteredArtworks = artworks.filter((artwork) => {
    const matchesType =
      typeFilter === "All" ||
      artwork.artwork_type === typeFilter;

    const matchesSearch = artwork.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesType && matchesSearch;
  });

  // Search suggestions
  const searchMatches = artworks.filter((artwork) =>
    artwork.title
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  const suggestedArtworks = showAllSuggestions
    ? artworks
    : searchMatches;

  return (
    <main className="container">
      <div className={styles.galleryLayout}>

        {/* Add artwork panel */}
        <section className={`panel ${styles.formPanel}`}>
          <h2>Add artwork</h2>

          <ArtworkForm
            categories={categories}
            onSubmit={handleAdd}
          />
        </section>

        {/* Artwork gallery panel */}
        <section
          id="gallery"
          className={`panel ${styles.galleryPanel}`}
        >
          <h2>My Artworks</h2>

          <p className={styles.count}>
            {artworks.length} artworks, {available} available
          </p>

          {/* Artwork filters */}
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter artworks by type"
          >
            {ARTWORK_FILTERS.map((type) => (
              <button
                key={type}
                type="button"
                className={styles.filterButton}
                aria-pressed={typeFilter === type}
                onClick={() => handleTypeFilter(type)}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Loading state */}
          {loading && (
            <p className="info" data-testid="loading">
              Loading artworks...
            </p>
          )}

          {/* API error */}
          {error && (
            <p className="error" data-testid="error">
              {error}. Check if the API is running.
            </p>
          )}

          {/* Artwork list */}
          {!loading && (!error || artworks.length > 0) && (
            filteredArtworks.length > 0 ? (
              <ArtworkList
                artworks={filteredArtworks}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ) : (
              <p className="empty" data-testid="empty">
                {artworks.length === 0
                  ? "No artworks available."
                  : "No artworks found."}
              </p>
            )
          )}

          {/* Artwork search */}
          <div
            className={styles.search}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setShowSuggestions(false);
              }
            }}
          >
            <label
              htmlFor="artwork-search"
              className={styles.searchLabel}
            >
              Search artworks
            </label>

            <div className={styles.searchField}>
              <input
                id="artwork-search"
                type="search"
                className={styles.searchInput}
                placeholder="Search or select an artwork..."
                value={search}
                onFocus={() => {
                  setShowSuggestions(true);
                  setShowAllSuggestions(true);
                }}
                onClick={() => {
                  setShowSuggestions(true);
                  setShowAllSuggestions(true);
                }}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setTypeFilter("All");
                  setShowSuggestions(true);
                  setShowAllSuggestions(false);
                }}
              />

              <button
                type="button"
                className={styles.clearButton}
                onClick={() => {
                  setSearch("");
                  setShowSuggestions(true);
                  setShowAllSuggestions(true);
                }}
              >
                Clear
              </button>
            </div>

            {showSuggestions && (
              <div className={styles.searchOptions}>
                <button
                  type="button"
                  className={styles.searchOption}
                  onClick={() => {
                    setSearch("");
                    setTypeFilter("All");
                    setShowSuggestions(false);
                    setShowAllSuggestions(true);
                  }}
                >
                  All artworks
                </button>

                {suggestedArtworks.map((artwork) => (
                  <button
                    type="button"
                    className={styles.searchOption}
                    key={artwork.id}
                    onClick={() => {
                      setSearch(artwork.title);
                      setTypeFilter("All");
                      setShowSuggestions(false);
                      setShowAllSuggestions(true);
                    }}
                  >
                    {artwork.title}
                  </button>
                ))}

                {suggestedArtworks.length === 0 && (
                  <p className={styles.searchEmpty}>
                    No matching artworks.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Back to top */}
      <a href="#home" className={styles.backToTop}>
        ↑ Back to top
      </a>
    </main>
  );
}
