
import { useEffect, useRef, useState } from "react";
import { ARTWORK_TYPES } from "../constants.js";
import { uploadImage, getArtworkImageUrl } from "../api.js";
import styles from "./ArtworkForm.module.css";

const EMPTY_ARTWORK = {
  title: "",
  artwork_type: "Painting",
  image: "",
  categorie_id: null,
  sold: false
};

export default function ArtworkForm({
  categories = [],
  initial = EMPTY_ARTWORK,
  onSubmit,
  onAdd,
  submitLabel = "Add artwork",
  resetAfterSave = true,
  showStatus = false
}) {
  const [title, setTitle] = useState(initial.title);
  const [artworkType, setArtworkType] = useState(initial.artwork_type);
  const [image, setImage] = useState(initial.image ?? "");
  const [categoryId, setCategoryId] = useState(initial.categorie_id ?? null);
  const [sold, setSold] = useState(Boolean(initial.sold));

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const fileInput = useRef(null);

  // Preview selected image
  useEffect(() => {
  if (!file) {
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    setPreview(
      typeof reader.result === "string"
        ? reader.result
        : ""
    );
  };

  reader.readAsDataURL(file);

  return () => {
    reader.onload = null;

    if (reader.readyState === FileReader.LOADING) {
      reader.abort();
    }
  };
}, [file]);

  // Select an image from the computer
  function handleImageChange(event) {
    const selectedFile = event.target.files?.[0];

    setFile(null);
    setError("");

    if (!selectedFile) {
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setFile(selectedFile);
  }

  // Save artwork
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
      let imagePath = image.trim() || "/tablouri/sunset.png";

      // Upload selected image
      if (file) {
        imagePath = await uploadImage(file);

        setImage(imagePath);
        setFile(null);

        if (fileInput.current) {
          fileInput.current.value = "";
        }
      }

      const saveArtwork = onSubmit ?? onAdd;

      await saveArtwork({
        title: cleanTitle,
        sold,
        artwork_type: artworkType,
        image: imagePath,
        categorie_id: categoryId
      });

      // Reset form after successful saving
      if (resetAfterSave) {
        setTitle(EMPTY_ARTWORK.title);
        setArtworkType(EMPTY_ARTWORK.artwork_type);
        setImage(EMPTY_ARTWORK.image);
        setCategoryId(EMPTY_ARTWORK.categorie_id);
        setSold(EMPTY_ARTWORK.sold);
        setFile(null);
        setPreview("");

        if (fileInput.current) {
          fileInput.current.value = "";
        }
      }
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

      <label htmlFor="artwork-type">
        Artwork type
      </label>

      <select
        id="artwork-type"
        value={artworkType}
        onChange={(event) =>
          setArtworkType(event.target.value)
        }
        data-testid="form-artwork_type"
      >
        {ARTWORK_TYPES.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <label htmlFor="artwork-category">
        Category
      </label>

      <select
        id="artwork-category"
        value={categoryId ?? ""}
        onChange={(event) =>
          setCategoryId(
            event.target.value === ""
              ? null
              : Number(event.target.value)
          )
        }
        data-testid="form-categorie_id"
      >
        <option value="">No category</option>

        {categories.map((category) => (
          <option
            key={category.id}
            value={category.id}
          >
            {category.nume}
          </option>
        ))}
      </select>

      {/* Upload image */}
      <label htmlFor="artwork-file">
        Artwork image
      </label>

      <div className={styles.uploadBox}>
        <input
          ref={fileInput}
          id="artwork-file"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          disabled={saving}
          data-testid="form-image-upload"
        />

        <p className={styles.uploadHint}>
          JPG, PNG or WEBP · Maximum 5 MB
        </p>

        {(preview || image) && (
          <img
            src={preview || getArtworkImageUrl(image)}
            alt="Artwork preview"
            className={styles.imagePreview}
            onError={(event) => {
              event.currentTarget.style.visibility = "hidden";
            }}
            onLoad={(event) => {
              event.currentTarget.style.visibility = "visible";
            }}
          />
        )}
      </div>

      {/* Alternative image path */}
      <label htmlFor="artwork-image">
        Or enter an image path (optional)
      </label>

      <input
        id="artwork-image"
        type="text"
        placeholder="/tablouri/image.png"
        value={image}
        disabled={Boolean(file) || saving}
        onChange={(event) =>
          setImage(event.target.value)
        }
        data-testid="form-image"
      />

      {/* Sold status */}
      {showStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={sold}
            onChange={(event) =>
              setSold(event.target.checked)
            }
            data-testid="form-sold"
          />

          Sold
        </label>
      )}

      {error && (
        <p
          className={styles.error}
          data-testid="form-error"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        data-testid="form-submit"
      >
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
