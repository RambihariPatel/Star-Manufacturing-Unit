import React from "react";
import { FOOTER_CONTENT, NAV_LINKS } from "../../data/siteContent";
import styles from "./Footer.module.css";

/**
 * Semantic site footer containing brand summary and repeat section anchors.
 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.title}>{FOOTER_CONTENT.brandName}</p>
        <p className={styles.tagline}>{FOOTER_CONTENT.tagline}</p>

        <nav className={styles.nav} aria-label="Footer">
          <ul className={styles.navList}>
            {NAV_LINKS.map((link, index) => (
              <li key={link.href} className={styles.navItem}>
                <a href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
                {index < NAV_LINKS.length - 1 && (
                  <span className={styles.divider} aria-hidden="true">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
