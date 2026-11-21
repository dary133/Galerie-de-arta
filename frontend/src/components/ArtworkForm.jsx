import { useState } from "react";
import { ARTWORK_TYPES } from "../constants.js";
import styles from "./ArtworkForm.module.css";

export default function ArtworkForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [artworkType, setArtworkType] = useState("Painting");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setError("Artwork title is required.");
      return;
    }

    if (cleanTitle.length > 100) {
      setError("Artwork title must be at most 100 characters.");
      return;
    }

    setError("");
    setSaving(true);

    try {
      await onAdd({
        title: cleanTitle,
        sold: false,
        artwork_type: artworkType,
        image: image.trim() || "/tablouri/sunset.png"
      });

      // Reset form after successful saving
      setTitle("");
      setArtworkType("Painting");
      setImage("");
    } catch (err) {
      setError(err.message || "Could not save artwork.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      data-testid="form"
      noValidate
    >
      <label htmlFor="artwork-title">
        Artwork title
      </label>

      <input
        id="artwork-title"
        type="text"
        placeholder="Enter artwork title"
        value={title}
        maxLength={100}
        onChange={(event) => {
          setTitle(event.target.value);
          setError("");
        }}
        aria-invalid={Boolean(error)}
        data-testid="form-title"
      />

      {error && (
        <p className={styles.error} data-testid="form-error">
          {error}
        </p>
      )}

      <label htmlFor="artwork-type">
        Artwork type
      </label>

      <select
        id="artwork-type"
        value={artworkType}
        onChange={(event) => setArtworkType(event.target.value)}
        data-testid="form-artwork_type"
      >
        {ARTWORK_TYPES.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <label htmlFor="artwork-image">
        Image path (optional)
      </label>

      <input
        id="artwork-image"
        type="text"
        placeholder="/tablouri/image.png"
        value={image}
        onChange={(event) => setImage(event.target.value)}
        data-testid="form-image"
      />

      <button
        type="submit"
        disabled={saving}
        data-testid="form-submit"
      >
        {saving ? "Saving..." : "Add artwork"}
      </button>
    </form>
  );
}