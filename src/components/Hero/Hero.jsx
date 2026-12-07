import React from "react";
import { HERO_CONTENT } from "../../data/siteContent";
import styles from "./Hero.module.css";

/**
 * Hero section introducing Star Manufacturing Unit India with
 * primary positioning copy, capabilities anchor CTA, and workcell artwork.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className={styles.hero}
      aria-labelledby="hero-heading"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{HERO_CONTENT.eyebrow}</p>
          <h1 id="hero-heading" className={styles.heading}>
            {HERO_CONTENT.headingLines.map((line, index) => (
              <React.Fragment key={line}>
                {line}
                {index < HERO_CONTENT.headingLines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </h1>
          <p className={styles.description}>{HERO_CONTENT.description}</p>
          <a href={HERO_CONTENT.ctaHref} className={styles.cta}>
            {HERO_CONTENT.ctaLabel}
          </a>
        </div>

        <div className={styles.media}>
          <img
            src={HERO_CONTENT.imageSrc}
            alt={HERO_CONTENT.imageAlt}
            width={600}
            height={420}
            className={styles.illustration}
          />
        </div>
      </div>
    </section>
  );
}
