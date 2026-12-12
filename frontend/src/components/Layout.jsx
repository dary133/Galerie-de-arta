import {
  NavLink,
  Outlet,
  useNavigate
} from "react-router-dom";

import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./Layout.module.css";

function navClass({ isActive }) {
  return isActive
    ? `${styles.link} ${styles.active}`
    : styles.link;
}

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  // Back to top
  function handleBackToTop(event) {
    const element = event.target.closest("a, button");

    if (!element) return;

    const text = element.textContent.trim().toLowerCase();
    const href = element.getAttribute("href");
    const label = element.getAttribute("aria-label") || "";

    if (
      href === "#top" ||
      text.includes("back to top") ||
      label.toLowerCase().includes("back to top")
    ) {
      event.preventDefault();
      event.stopPropagation();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      event.currentTarget.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
  }

  return (
    <>
      <header id="top" className={styles.header}>
        <div className={styles.inner}>

          <h1 className={styles.logo}>
            Art Gallery
          </h1>

          <nav
            className={styles.nav}
            data-testid="nav"
          >
            <NavLink to="/home" className={navClass}>
              Home
            </NavLink>

            <NavLink to="/gallery" className={navClass}>
              Gallery
            </NavLink>

            <NavLink to="/clothes" className={navClass}>
              Clothes
            </NavLink>

            <NavLink to="/about" className={navClass}>
              About
            </NavLink>

            {user ? (
              <div className={styles.account}>

                <details className={styles.profile}>
                  <summary className={styles.profileButton}>

                    <svg
                      width="23"
                      height="23"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="9" r="3" />
                      <path d="M5 19c0-7 14-7 14 0" />
                    </svg>

                    <span>{user.nume}</span>

                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>

                  </summary>

                  <div className={styles.profileMenu}>

                    <strong>{user.nume}</strong>

                    <span className={styles.profileEmail}>
                      {user.email}
                    </span>

                    <hr />

                    <NavLink
                      to="/my-artworks"
                      className={styles.profileLink}
                      onClick={(e) => {
                        e.currentTarget
                          .closest("details")
                          ?.removeAttribute("open");
                      }}
                    >
                      My Artworks
                    </NavLink>

                  </div>
                </details>

                <button
                  type="button"
                  className={styles.logoutIcon}
                  onClick={handleLogout}
                  data-testid="logout"
                  title="Logout"
                  aria-label="Logout"
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 17l5-5-5-5" />
                    <path d="M15 12H3" />
                    <path d="M14 3h7v18h-7" />
                  </svg>
                </button>

              </div>
            ) : (
              <>
                <NavLink to="/login" className={navClass}>
                  Login
                </NavLink>

                <NavLink to="/register" className={navClass}>
                  Register
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      <main
        className={styles.main}
        onClickCapture={handleBackToTop}
      >
        <Outlet />
      </main>

      <footer className={styles.footer}>
        Art Gallery
      </footer>
    </>
  );
}