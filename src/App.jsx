import React from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Capabilities from "./components/Capabilities/Capabilities";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import styles from "./App.module.css";

/**
 * Root landing page component composing semantic Header, Main sections,
 * and Footer for Star Manufacturing Unit India.
 */
export default function App() {
  return (
    <div className={styles.page}>
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className={styles.main}>
        <Hero />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
