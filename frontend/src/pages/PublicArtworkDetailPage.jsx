import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  fetchPublicArtwork,
  getArtworkImageUrl
} from "../api.js";

import styles from "./PublicArtworkDetailPage.module.css";

export default function PublicArtworkDetailPage() {
  const { id } = useParams();

  const [result, setResult] = useState({
    id: null,
    artwork: null,
    error: ""
  });

  useEffect(() => {
    let cancelled = false;

    document.getElementById("top")?.scrollIntoView({
      behavior: "instant",
      block: "start"
    });

    fetchPublicArtwork(id)
      .then((artwork) => {
        if (!cancelled) {
          setResult({
            id,
            artwork,
            error: ""
          });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setResult({
            id,
            artwork: null,
            error: err.message
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const loading = result.id !== id;
  const artwork = result.artwork;
  const error = result.error;

  if (loading) {
    return <p className={styles.message}>Loading artwork...</p>;
  }

  if (error || !artwork) {
    return (
      <section className={styles.message}>
        <p>{error || "Artwork not found."}</p>

        <Link to="/gallery" className={styles.backLink}>
          ← Back to Gallery
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>

      <Link to="/gallery" className={styles.backLink}>
        ← Back to Gallery
      </Link>

      <div className={styles.detail}>

        {/* Artwork image */}

        <div className={styles.imagePanel}>

          {artwork.image ? (
            <img
              src={getArtworkImageUrl(artwork.image)}
              alt={artwork.title}
              className={styles.image}
            />
          ) : (
            <p>Image unavailable</p>
          )}

        </div>

        {/* Artwork information */}

        <div className={styles.information}>

          <span className={styles.collection}>
            Art Collection
          </span>

          <h2 className={styles.title}>
            {artwork.title}
          </h2>

          <p className={styles.artist}>
            By {artwork.artist_name}
          </p>

          <div className={styles.separator} />

          <div className={styles.field}>
            <span>Artwork type</span>
            <strong>{artwork.artwork_type}</strong>
          </div>

          <div className={styles.field}>
            <span>Category</span>
            <strong>
              {artwork.categorie_nume || "Uncategorized"}
            </strong>
          </div>

          <div className={styles.field}>
            <span>Artist</span>
            <strong>{artwork.artist_name}</strong>
          </div>

          <div className={styles.field}>
            <span>Availability</span>

            <strong className={styles.status}>
              {artwork.sold ? "Sold" : "Available"}
            </strong>
          </div>

          <div className={styles.separator} />

          <Link
            to="/gallery"
            className={styles.exploreButton}
          >
            Explore more artworks
          </Link>

        </div>

      </div>

    </section>
  );
}