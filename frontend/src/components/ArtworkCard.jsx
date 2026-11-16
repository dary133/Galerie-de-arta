export default function ArtworkCard({
  artwork,
  onToggle,
  onDelete,
  onPreview
}) {
  const typeClass = artwork.artwork_type === "Digital Art"
    ? "digital"
    : artwork.artwork_type.toLowerCase();

  return (
    <li
      className={artwork.sold ? "item-card done" : "item-card"}
      data-testid="item"
      data-id={artwork.id}
    >
      <div className="artwork-content">

        {/* Artwork preview */}
        <button
          type="button"
          className="artwork-preview-button"
          onClick={() => onPreview(artwork)}
          aria-label={`View ${artwork.title} enlarged`}
        >
          <img
            src={artwork.image}
            alt={artwork.title}
            className="artwork-image"
          />
        </button>

        <div className="artwork-info">
          <h3>
            <label className="artwork-toggle">
              <input
                type="checkbox"
                checked={artwork.sold}
                onChange={() => onToggle(artwork.id)}
                data-testid="item-toggle"
              />

              <span data-testid="item-title">
                {artwork.title}
              </span>
            </label>
          </h3>

          <span className={`badge badge-${typeClass}`}>
            {artwork.artwork_type}
          </span>
        </div>
      </div>

      <div className="artwork-actions">
        <span className="status">
          {artwork.sold ? "Sold" : "Available"}
        </span>

        <button
          type="button"
          className="btn-danger"
          onClick={() => onDelete(artwork.id)}
          aria-label={`Delete ${artwork.title}`}
          data-testid="item-delete"
        >
          Delete
        </button>
      </div>
    </li>
  );
}