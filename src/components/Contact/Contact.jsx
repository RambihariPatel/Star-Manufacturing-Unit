import React from "react";
import { CONTACT_CONTENT } from "../../data/siteContent";
import styles from "./Contact.module.css";

/**
 * Contact call-to-action banner linking engineering and procurement teams
 * to the bundled manufacturing inquiry checklist page.
 */
export default function Contact() {
  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <p className={styles.eyebrow}>{CONTACT_CONTENT.eyebrow}</p>
        <h2 id="contact-heading" className={styles.heading}>
          {CONTACT_CONTENT.heading}
        </h2>
        <p className={styles.description}>{CONTACT_CONTENT.description}</p>
        <a href={CONTACT_CONTENT.ctaHref} className={styles.cta}>
          {CONTACT_CONTENT.ctaLabel}
        </a>
      </div>
    </section>
  );
}
