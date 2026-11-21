import ArtworkCard from "./ArtworkCard.jsx";
import styles from "./ArtworkList.module.css";

export default function ArtworkList({
  artworks,
  onToggle,
  onDelete
}) {
  if (artworks.length === 0) {
    return (
      <p className="empty" data-testid="empty">
        No artworks available.
      </p>
    );
  }

  return (
    <ul className={styles.list}>
      {artworks.map((artwork) => (
        <ArtworkCard
          key={artwork.id}
          artwork={artwork}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}