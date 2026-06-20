import { useState } from "react";
import { NavLink, Link } from "react-router";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { useScroll } from "~/hooks/use-scroll";
import cn from "classnames";
import styles from "./navbar.module.css";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Contact", to: "/contact" },
] as const;

export function Navbar() {
  const scrolled = useScroll(50);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={cn(styles.navbar, { [styles.scrolled]: scrolled })} role="navigation" aria-label="Main navigation">
      <div className={styles.container}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          <span className={styles.logoText}>LEXIQOUR</span>
          <span className={styles.logoSub}>School of Global Beverages</span>
        </Link>

        <ul className={styles.navLinks} role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => cn(styles.navLink, { [styles.active]: isActive })}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/contact" className={styles.ctaButton}>
          Enroll Now
        </Link>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu} aria-label="Mobile navigation">
          <ul className={styles.mobileLinks} role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) => cn(styles.mobileLink, { [styles.active]: isActive })}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/contact" className={styles.mobileCta} onClick={closeMenu}>
                Enroll Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
