import { Link } from "react-router-dom";
import styles from "./ArtworkCard.module.css";

export default function ArtworkCard({
  artwork,
  onToggle,
  onDelete
}) {
  const typeClass =
    artwork.artwork_type === "Digital Art"
      ? "digital"
      : artwork.artwork_type.toLowerCase();

  return (
    <li
      className={`item-card ${styles.card} ${
        artwork.sold ? `done ${styles.done}` : ""
      }`}
      data-testid="item"
      data-id={artwork.id}
    >
      <div className={`artwork-content ${styles.content}`}>
        <Link
          to={`/artworks/${artwork.id}`}
          className={`artwork-preview-button ${styles.imageLink}`}
          aria-label={`View details for ${artwork.title}`}
        >
          <img
            src={artwork.image}
            alt={artwork.title}
            className={`artwork-image ${styles.image}`}
          />
        </Link>

        <div className={`artwork-info ${styles.info}`}>
          <h3 className={styles.heading}>
            <div className={`artwork-toggle ${styles.toggle}`}>
              <input
                type="checkbox"
                checked={artwork.sold}
                onChange={() => onToggle(artwork.id)}
                aria-label={`Mark ${artwork.title} as sold`}
                data-testid="item-toggle"
              />

              <Link
                to={`/artworks/${artwork.id}`}
                className={styles.titleLink}
                data-testid="item-link"
              >
                {artwork.title}
              </Link>
            </div>
          </h3>

          <span className={`badge badge-${typeClass}`}>
            {artwork.artwork_type}
          </span>
        </div>
      </div>

      <div className={`artwork-actions ${styles.actions}`}>
        <span className={`status ${styles.status}`}>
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