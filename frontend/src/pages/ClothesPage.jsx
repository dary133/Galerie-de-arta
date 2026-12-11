import ClothesGallery from "../components/ClothesGallery.jsx";
import styles from "./ClothesPage.module.css";

export default function ClothesPage() {
  return (
    <main className={`container ${styles.page}`}>
      <ClothesGallery />
    </main>
  );
}