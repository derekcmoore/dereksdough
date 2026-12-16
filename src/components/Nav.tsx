import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import styles from "./Nav.module.scss";

import logo from "../assets/logos/full.webp";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/recipes", label: "Recipes" },
  { to: "/contact", label: "Contact" },
];

// Matches $tablet-breakpoint in variables.scss.
const desktopQuery = "(min-width: 769px)";

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const close = () => setIsMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const desktop = window.matchMedia(desktopQuery);

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className={styles.nav}>
        <button
          type="button"
          className={`${styles.menuButton} ${isMenuOpen ? styles.open : ""}`}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          aria-controls="nav-items"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={styles.logoWrapper}>
          <Link to="/" onClick={closeMenu}>
            <img src={logo} className={styles.logo} alt="Derek's Dough, home" />
          </Link>
        </div>

        <nav
          id="nav-items"
          className={`${styles.items} ${isMenuOpen ? styles.show : ""}`}
          aria-label="Main"
        >
          <div className={styles.itemsInner}>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  isActive ? `${styles.item} ${styles.active}` : styles.item
                }
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>

        <div className={styles.balance} aria-hidden="true"></div>
      </header>
      {isMenuOpen && <div className={styles.overlay} onClick={closeMenu}></div>}
    </>
  );
}

export default Nav;
