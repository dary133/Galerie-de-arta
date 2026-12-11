
import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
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
  const { pathname } = useLocation();

  function handleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }

  // Scroll to top when changing pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
            to="/home"
            end
            className={({ isActive }) =>
              isActive ? styles.activeLink : ""
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? styles.activeLink : ""
            }
          >
            Gallery
          </NavLink>

          <NavLink
            to="/clothes"
            end
            className={({ isActive }) =>
              isActive ? styles.activeLink : ""
            }
          >
            Clothes
          </NavLink>

          <NavLink
            to="/about"
            end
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
