import { useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate
} from "react-router-dom";

import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const destination = location.state?.from?.pathname || "/";

  if (user) {
    return <Navigate to={destination} replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setSubmitting(true);

    try {
      await login(email, password);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={styles.wrap}>
      <h2>Welcome to Art Gallery</h2>

      <p className={styles.subtitle}>
        Sign in to manage your personal art collection.
      </p>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
      >
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            data-testid="login-email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            data-testid="login-password"
          />
        </label>

        {error && (
          <p
            className={styles.error}
            data-testid="login-error"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          data-testid="login-submit"
        >
          {submitting ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className={styles.alt}>
        Don't have an account?{" "}
        <Link to="/register">Create one</Link>
      </p>
      <div className={styles.divider}>
  <span>or</span>
</div>

<Link
  to="/gallery"
  className={styles.guestButton}
>
  Continue as guest →
</Link>

<p className={styles.guestDescription}>
  Explore our gallery without signing in.
</p>
    </section>
  );
}