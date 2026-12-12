import { Link } from "react-router-dom";
import styles from "./AboutPage.module.css";

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.about}>
        <p className={styles.eyebrow}>WELCOME TO OUR WORLD OF ART</p>

        <h1 className={styles.title}>About Art Gallery</h1>

        <p className={styles.intro}>
          Every artwork tells a story.
        </p>

        <p className={styles.description}>
          Art Gallery is a creative space dedicated to discovering
          and showcasing unique artworks. From expressive paintings
          to delicate illustrations and digital creations, each
          piece brings a different perspective to life.
        </p>

        <div className={styles.divider}></div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <h3>Explore Art</h3>
            <p>
              Discover paintings, illustrations and digital artworks.
            </p>
          </div>

          <div className={styles.feature}>
            <h3>Discover Artists</h3>
            <p>
              Explore original creations and different artistic styles.
            </p>
          </div>

          <div className={styles.feature}>
            <h3>Our Collection</h3>
            <p>
              Browse available and sold artworks in our gallery.
            </p>
          </div>
        </div>

        <Link to="/gallery" className={styles.button}>
          Explore Gallery
        </Link>
      </section>
    </main>
  );
}