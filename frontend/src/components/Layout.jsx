import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import styles from "./Layout.module.css";

function initialTheme() {
  const savedTheme = document.documentElement.dataset.theme;

  if (savedTheme) {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function Layout() {
  const [theme, setTheme] = useState(initialTheme);
  const { pathname, hash } = useLocation();

  function handleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }

  // Navigate to sections without reloading the page
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1));

      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <>
      <header id="home" className={styles.header}>
        {/* Theme button */}
        <button
          type="button"
          className={styles.themeToggle}
          onClick={handleTheme}
          aria-pressed={theme === "dark"}
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>

        {/* Navigation */}
        <nav className={styles.nav} data-testid="nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive && !hash ? styles.activeLink : ""
            }
          >
            Home
          </NavLink>

          <Link
            to="/#gallery"
            className={
              pathname === "/" && hash === "#gallery"
                ? styles.activeLink
                : ""
            }
          >
            Gallery
          </Link>

          <Link
            to="/#clothes"
            className={
              pathname === "/" && hash === "#clothes"
                ? styles.activeLink
                : ""
            }
          >
            Clothes
          </Link>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? styles.activeLink : ""
            }
          >
            About
          </NavLink>
        </nav>

        <h1>Art Gallery</h1>

        <p>Discover, showcase, buy and sell artworks.</p>
      </header>

      {/* Current page */}
      <Outlet />

      {/* Shared footer */}
      <footer className={styles.footer}>
        Art Gallery · Web Technologies Project
      </footer>
    </>
  );
}