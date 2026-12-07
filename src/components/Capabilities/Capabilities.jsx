import React from "react";
import { CAPABILITIES_CONTENT } from "../../data/siteContent";
import styles from "./Capabilities.module.css";

/**
 * Capabilities section highlighting the three core manufacturing services
 * in a mobile-first single-column stack that expands to three columns.
 */
export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className={styles.section}
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <p className={styles.eyebrow}>{CAPABILITIES_CONTENT.eyebrow}</p>
        <h2 id="capabilities-heading" className={styles.heading}>
          {CAPABILITIES_CONTENT.heading}
        </h2>

        <div className={styles.grid}>
          {CAPABILITIES_CONTENT.items.map((item) => (
            <article key={item.number} className={styles.card}>
              <h3 className={styles.cardTitle}>
                <span className={styles.cardNumber}>{item.number}</span>
                <span className={styles.cardSeparator} aria-hidden="true">
                  {" / "}
                </span>
                <span className={styles.cardName}>{item.title}</span>
              </h3>
              <p className={styles.cardDescription}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
