import React from "react";
import { BRAND, NAV_LINKS } from "../../data/siteContent";
import styles from "./Header.module.css";

/**
 * Primary site header displaying the brand emblem, unit title,
 * and responsive anchor navigation.
 */
export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.brand}>
          <img
            src={BRAND.logoSrc}
            alt={BRAND.logoAlt}
            width={40}
            height={40}
            className={styles.logo}
          />
          <span className={styles.brandText}>
            <span className={styles.brandTitle}>{BRAND.title}</span>
            <span className={styles.brandSubtitle}>{BRAND.subtitle}</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
