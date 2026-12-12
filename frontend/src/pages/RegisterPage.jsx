import { useState } from "react";
import {
  Link,
  Navigate,
  useNavigate
} from "react-router-dom";

import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

const PASSWORD_MIN = 8;

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  function validate() {
    if (!name.trim()) {
      return "Name is required.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Invalid email address.";
    }

    if (password.length < PASSWORD_MIN) {
      return "Password must contain at least 8 characters.";
    }

    if (password !== confirmation) {
      return "Passwords do not match.";
    }

    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const message = validate();

    if (message) {
      setError(message);
      return;
    }

    setSubmitting(true);

    try {
      await register(name.trim(), email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={styles.wrap}>
      <h2>Create your account</h2>

      <p className={styles.subtitle}>
        Start building your personal art collection.
      </p>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
      >
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
        </label>

        <label>
          Confirm password
          <input
            type="password"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            autoComplete="new-password"
          />
        </label>

        {error && (
          <p className={styles.error}>
            {error}
          </p>
        )}

        <button type="submit" disabled={submitting}>
          {submitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className={styles.alt}>
        Already have an account?{" "}
        <Link to="/login">Sign in</Link>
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
  Explore our gallery without creating an account.
</p>
    </section>
  );
}