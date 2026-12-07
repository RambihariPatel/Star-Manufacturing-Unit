/**
 * Centralized copy, navigation anchors, and capability items
 * sourced from INPUT_FILES/CONTENT_AND_DESIGN.txt.
 */

export const BRAND = {
  title: "STAR MANUFACTURING",
  subtitle: "UNIT INDIA",
  fullName: "Star Manufacturing Unit India",
  logoSrc: "/assets/logo.svg",
  logoAlt: "Star Manufacturing Unit India star emblem",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
  eyebrow: "ENGINEERING & MANUFACTURING",
  headingLines: ["Precision built.", "Reliability delivered."],
  description:
    "Machining, fabrication and quality inspection for industrial components.",
  ctaLabel: "Explore capabilities",
  ctaHref: "#capabilities",
  imageSrc: "/assets/workcell.svg",
  imageAlt: "Illustrated industrial machining and control workcell.",
};

export const CAPABILITIES_CONTENT = {
  eyebrow: "WHAT WE DO",
  heading: "Our capabilities",
  items: [
    {
      number: "01",
      title: "Precision machining",
      description: "Component machining for repeatable dimensions.",
    },
    {
      number: "02",
      title: "Fabrication",
      description: "Metal assemblies built to defined specifications.",
    },
    {
      number: "03",
      title: "Quality inspection",
      description: "Dimensional checks and clear inspection records.",
    },
  ],
};

export const CONTACT_CONTENT = {
  eyebrow: "LET’S CONNECT",
  heading: "Discuss your next project.",
  description:
    "Prepare your drawings, quantities and target delivery schedule.",
  ctaLabel: "Inquiry checklist",
  ctaHref: "./inquiry.html",
};

export const FOOTER_CONTENT = {
  brandName: "Star Manufacturing Unit India",
  tagline: "Industrial manufacturing capabilities",
};
