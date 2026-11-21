import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <main className="container">
      <section className="panel" data-testid="not-found">
        <h2>Page not found</h2>

        <p>The page you are looking for does not exist.</p>

        <Link to="/" className={styles.back}>
          Back to gallery
        </Link>
      </section>
    </main>
  );
}