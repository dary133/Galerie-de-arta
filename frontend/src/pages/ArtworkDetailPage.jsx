import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchArtwork } from "../api.js";
import styles from "./ArtworkDetailPage.module.css";

function ArtworkDetails({ id }) {
  const [artwork, setArtwork] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    fetchArtwork(id)
      .then((data) => {
        if (!ignore) {
          setArtwork(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <p data-testid="loading">
        Loading artwork...
      </p>
    );
  }

  if (error || !artwork) {
    return (
      <section className={styles.detail}>
        <p className="error" data-testid="error">
          Artwork could not be loaded: {error || "Artwork not found"}
        </p>

        <Link to="/" className={styles.back}>
          Back to gallery
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.detail} data-testid="detail">
      <Link to="/" className={styles.back}>
        Back to gallery
      </Link>

      <h2 className={styles.title} data-testid="detail-title">
        {artwork.title}
      </h2>

      {artwork.image && (
        <img
          src={artwork.image}
          alt={artwork.title}
          className={styles.image}
        />
      )}

      <dl className={styles.fields}>
        <dt>Artwork type</dt>
        <dd>{artwork.artwork_type}</dd>

        <dt>Status</dt>
        <dd>{artwork.sold ? "Sold" : "Available"}</dd>

        <dt>Artwork ID</dt>
        <dd>{artwork.id}</dd>
      </dl>
    </section>
  );
}

export default function ArtworkDetailPage() {
  const { id } = useParams();

  return <ArtworkDetails key={id} id={id} />;
}