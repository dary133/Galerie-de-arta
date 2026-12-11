
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import ArtworkForm from "../components/ArtworkForm.jsx";

import {
  fetchArtwork,
  fetchCategories,
  updateArtwork,
  deleteArtwork,
  getArtworkImageUrl
} from "../api.js";

import styles from "./ArtworkDetailPage.module.css";

function ArtworkDetails({ id }) {
  const navigate = useNavigate();

  const [artwork, setArtwork] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

  // Load artwork details and categories
  useEffect(() => {
    let ignore = false;

    Promise.all([
      fetchArtwork(id),
      fetchCategories()
    ])
      .then(([artworkData, categoryData]) => {
        if (!ignore) {
          setArtwork(artworkData);
          setCategories(categoryData);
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

  // Save artwork changes
  async function handleSave(changes) {
    const updatedArtwork = await updateArtwork(id, changes);

    setArtwork(updatedArtwork);
    setEditing(false);
    setActionError("");
  }

  // Delete artwork
  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${artwork.title}"?`
    );

    if (!confirmed) {
      return;
    }

    setDeleting(true);
    setActionError("");

    try {
      await deleteArtwork(id);
      navigate("/");
    } catch (err) {
      setActionError(
        err.message || "Could not delete artwork."
      );
    } finally {
      setDeleting(false);
    }
  }

  // Loading state
  if (loading) {
    return (
      <p data-testid="loading">
        Loading artwork...
      </p>
    );
  }

  // Error state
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
          src={getArtworkImageUrl(artwork.image)}
          alt={artwork.title}
          className={styles.image}
        />
      )}

      {editing ? (
        <div className={styles.editPanel}>
          <h3>Edit artwork</h3>

          <ArtworkForm
            categories={categories}
            initial={artwork}
            onSubmit={handleSave}
            submitLabel="Save changes"
            resetAfterSave={false}
            showStatus={true}
          />

          <button
            type="button"
            className={styles.cancelButton}
            onClick={() => setEditing(false)}
            data-testid="detail-cancel"
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          <dl className={styles.fields}>
            <dt>Artwork type</dt>
            <dd>{artwork.artwork_type}</dd>

            <dt>Category</dt>
            <dd>
              {artwork.categorie_nume || "No category"}
            </dd>

            <dt>Status</dt>
            <dd>
              {artwork.sold ? "Sold" : "Available"}
            </dd>

            <dt>Artwork ID</dt>
            <dd>{artwork.id}</dd>

            <dt>Created at</dt>
            <dd>
              {artwork.created_at
                ? new Date(artwork.created_at).toLocaleDateString("en-GB")
                : "Unknown"}
            </dd>
          </dl>

          {/* Artwork actions */}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.editButton}
              disabled={deleting}
              onClick={() => {
                setActionError("");
                setEditing(true);
              }}
              data-testid="detail-edit"
            >
              Edit
            </button>

            <button
              type="button"
              className={styles.deleteButton}
              onClick={handleDelete}
              disabled={deleting}
              data-testid="detail-delete"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </>
      )}

      {actionError && (
        <p className="error" data-testid="error">
          {actionError}
        </p>
      )}
    </section>
  );
}

export default function ArtworkDetailPage() {
  const { id } = useParams();

  return <ArtworkDetails key={id} id={id} />;
}
