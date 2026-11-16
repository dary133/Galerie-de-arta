import { useState } from "react";

// Artwork types
const ARTWORK_TYPES = [
  "Painting",
  "Illustration",
  "Digital Art"
];

const TITLE_MAX = 100;

export default function ArtworkForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [artworkType, setArtworkType] = useState("Painting");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Validate form fields
  function validate() {
    const cleanTitle = title.trim();

    if (cleanTitle === "") {
      return "Artwork title is required.";
    }

    if (cleanTitle.length > TITLE_MAX) {
      return `Title must have at most ${TITLE_MAX} characters.`;
    }

    return "";
  }

  // Submit new artwork
  async function handleSubmit(e) {
    e.preventDefault();

    if (submitting) {
      return;
    }

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      await onAdd({
        title: title.trim(),
        artwork_type: artworkType,
        image: image.trim() || "/tablouri/sunset.png",
        sold: false
      });

      setTitle("");
      setArtworkType("Painting");
      setImage("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="artwork-form"
      onSubmit={handleSubmit}
      noValidate
      data-testid="form"
    >
      <label htmlFor="artwork-title">
        Artwork title
      </label>

      <input
        id="artwork-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter artwork title"
        maxLength={TITLE_MAX}
        aria-invalid={Boolean(error)}
        data-testid="form-title"
      />

      <label htmlFor="artwork-type">
        Artwork type
      </label>

      <select
        id="artwork-type"
        value={artworkType}
        onChange={(e) => setArtworkType(e.target.value)}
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
        value={image}
        onChange={(e) => setImage(e.target.value)}
        placeholder="/tablouri/image.png"
        data-testid="form-image"
      />

      {error && (
        <p className="error" data-testid="form-error">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        data-testid="form-submit"
      >
        {submitting ? "Saving..." : "Add artwork"}
      </button>
    </form>
  );
}