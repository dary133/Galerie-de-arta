
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPublicArtworks } from "../api.js";
import styles from "./HomePage.module.css";

const FEATURED_TITLES = [
  ["abstract flowers", "abstract flower"],
  ["gold panther"],
  ["sunset landscape"]
];

export default function HomePage() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load artworks from API
  useEffect(() => {
    let ignore = false;

    async function loadArtworks() {
      try {
        const data = await fetchPublicArtworks();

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

  // Select featured artworks
  const featuredArtworks = FEATURED_TITLES
    .map((titles) =>
      artworks.find((artwork) =>
        titles.includes(artwork.title.trim().toLowerCase())
      )
    )
    .filter(Boolean);

  return (
    <main className={`container ${styles.home}`}>

      {/* Featured artworks */}
      <section className={`panel ${styles.featured}`}>

        <span className={styles.eyebrow}>
          The Collection
        </span>

        <h2>Featured Artworks</h2>

        <div className={styles.ornament} aria-hidden="true">
          <span />
          <span>◆</span>
          <span />
        </div>

        <p className={styles.description}>
          A selection of the most favorite artworks.
        </p>

        {loading && (
          <p className="info">Loading artworks...</p>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        {!loading && !error && (
          <>
            <div className={styles.artworkGrid}>
              {featuredArtworks.map((artwork) => (
                <Link
                  key={artwork.id}
                  to={`/gallery/${artwork.id}`}
                  className={styles.artworkCard}
                >
                  <div className={styles.imageFrame}>
                    {artwork.image && (
                      <img
                        src={artwork.image}
                        alt={artwork.title}
                        className={styles.artworkImage}
                      />
                    )}
                  </div>

                  <div className={styles.artworkContent}>
                    <h3>{artwork.title}</h3>

                    <p className={styles.artworkType}>
                      {artwork.artwork_type}
                    </p>

                    <span className={styles.viewArtwork}>
                      View Artwork →
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {featuredArtworks.length < FEATURED_TITLES.length && (
              <p className="info">
                Some featured artworks are currently unavailable.
              </p>
            )}
          </>
        )}

        <Link to="/gallery" className={styles.exploreButton}>
          Explore More →
        </Link>
      </section>

      {/* Painting on clothes */}
      <section className={`panel ${styles.clothing}`}>

        <span className={styles.eyebrow}>
          Beyond the Canvas
        </span>

        <h2>Wearable Art</h2>

        <div className={styles.ornament} aria-hidden="true">
          <span />
          <span>◆</span>
          <span />
        </div>

        <p className={styles.description}>
          Discover unique hand-painted clothing designs,
          where creativity meets fashion.
        </p>

        <Link
          to="/clothes"
          className={styles.exploreButton}
        >
          Explore Clothing Collection →
        </Link>

      </section>
    </main>
  );
}
