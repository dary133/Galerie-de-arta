import ArtworkList from "./components/ArtworkList.jsx";
import ArtworkForm from "./components/ArtworkForm.jsx";
import ClothesGallery from "./components/ClothesGallery.jsx";
import { useEffect, useState } from "react";
import {
  createArtwork,
  deleteArtwork,
  fetchArtworks,
  updateArtwork
} from "./api.js";

// Artwork types
const ARTWORK_TYPES = [
  "All",
  "Painting",
  "Illustration",
  "Digital Art"
];

// Detect system theme
function initialTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function App() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showAllSuggestions, setShowAllSuggestions] = useState(false);
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [theme, setTheme] = useState(initialTheme);

  // Load artworks from API
  useEffect(() => {
    let ignore = false;

    async function loadArtworks() {
      try {
        const data = await fetchArtworks();

        if (!ignore) {
          setArtworks(data);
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

  // Add a new artwork
  async function handleAdd(artwork) {
    const createdArtwork = await createArtwork(artwork);

    setArtworks((prev) => [
      ...prev,
      createdArtwork
    ]);
  }

  // Change artwork status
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

    if (selectedArtwork?.id === id) {
      setSelectedArtwork(null);
    }
  } catch (err) {
    setError(`Could not delete artwork: ${err.message}`);
  }
}

  // Switch between light and dark mode
  function handleTheme() {
    const newTheme = theme === "dark" ? "light" : "dark";

    setTheme(newTheme);
    document.documentElement.dataset.theme = newTheme;
  }

  // Filter artworks by type
  function handleTypeFilter(type) {
    setTypeFilter(type);
    setSearch("");
    setShowSuggestions(false);
  }

  // Open enlarged artwork
  function handlePreview(artwork) {
    setSelectedArtwork(artwork);
  }

  // Close enlarged artwork with Escape
  useEffect(() => {
    if (!selectedArtwork) {
      return;
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setSelectedArtwork(null);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedArtwork]);

  // Count available artworks
  const available = artworks.filter(
    (artwork) => !artwork.sold
  ).length;

  // Filter artworks by type and title
  const filteredArtworks = artworks.filter((artwork) => {
    const matchesType =
      typeFilter === "All" ||
      artwork.artwork_type === typeFilter;

    const matchesSearch = artwork.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesType && matchesSearch;
  });

  // Search artworks by title
  const searchMatches = artworks.filter((artwork) =>
    artwork.title
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  // Display all suggestions when reopening search
  const suggestedArtworks = showAllSuggestions
    ? artworks
    : searchMatches;

  return (
    <>
      <header id="home" className="app-header">

        <button
          type="button"
          className="theme-toggle"
          onClick={handleTheme}
          aria-pressed={theme === "dark"}
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>

        <nav className="main-nav">
          <a href="#home">Home</a>
          <a href="#gallery">Gallery</a>
          <a href="#clothes">Clothes</a>
          <a href="#about">About</a>
        </nav>

        <h1>Art Gallery</h1>

        <p>
          Discover, showcase, buy and sell artworks.
        </p>

        <p className="app-count">
          {artworks.length} artworks, {available} available
        </p>
      </header>

      <main className="container">

        <div className="gallery-layout">

          {/* Add artwork form */}
          <section className="panel">
            <h2>Add artwork</h2>
            <ArtworkForm onAdd={handleAdd} />
          </section>

          {/* Artwork gallery */}
          <section id="gallery" className="panel">
            <h2>My Artworks</h2>

            {/* Artwork type filters */}
            <div
              className="artwork-type-filters"
              role="group"
              aria-label="Filter artworks by type"
            >
              {ARTWORK_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className="artwork-type-button"
                  aria-pressed={typeFilter === type}
                  onClick={() => handleTypeFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Artwork list */}
{loading && (
  <p className="info" data-testid="loading">
    Loading artworks...
  </p>
)}

{error && (
  <p className="error" data-testid="error">
    {error}. Check if the API is running.
  </p>
)}

{!loading && (!error || artworks.length > 0) && (
  filteredArtworks.length > 0 ? (
    <ArtworkList
      artworks={filteredArtworks}
      onToggle={handleToggle}
      onDelete={handleDelete}
      onPreview={handlePreview}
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
              className="artwork-search"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setShowSuggestions(false);
                }
              }}
            >
              <label htmlFor="artwork-search">
                Search artworks
              </label>

              <div className="search-field">
                <input
                  id="artwork-search"
                  type="search"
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
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setTypeFilter("All");
                    setShowSuggestions(true);
                    setShowAllSuggestions(false);
                  }}
                />

                <button
                  type="button"
                  className="search-clear"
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
                <div className="search-options">

                  <button
                    type="button"
                    className="search-option"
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
                      className="search-option"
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
                    <p className="search-empty">
                      No matching artworks.
                    </p>
                  )}

                </div>
              )}
            </div>
          </section>

        </div>

        {/* Painting on clothes */}
        <ClothesGallery />

        {/* About section */}
        <section id="about" className="panel">
          <h2>About Art Gallery</h2>

          <p>
            Art Gallery is a platform dedicated to discovering,
            showcasing, buying and selling artworks.
            It allows artists to share their creations
            and art enthusiasts to explore different types of art.
          </p>
        </section>

        <a href="#home" className="back-to-top">
          ↑ Back to top
        </a>
      </main>

      {/* Enlarged artwork preview */}
      {selectedArtwork && (
        <div
          className="artwork-lightbox-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedArtwork(null);
            }
          }}
        >
          <div
            className="artwork-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Preview of ${selectedArtwork.title}`}
          >
            <button
              type="button"
              className="artwork-lightbox-close"
              onClick={() => setSelectedArtwork(null)}
              aria-label="Close artwork preview"
            >
              ×
            </button>

            <img
              src={selectedArtwork.image}
              alt={selectedArtwork.title}
              className="artwork-lightbox-image"
            />

            <h3>{selectedArtwork.title}</h3>

            <p>{selectedArtwork.artwork_type}</p>
          </div>
        </div>
      )}
    </>
  );
}