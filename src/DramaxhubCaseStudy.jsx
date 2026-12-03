import { useEffect } from "react";
import "./DramaxhubCaseStudy.css";

const SITE_URL = "https://chotax.techlegend4life.workers.dev";
const PAGE_URL = `${SITE_URL}/projects/dramaxhub`;
const PAGE_TITLE = "DramaxHub Case Study | Samuel David Okenwa (CHOTAX)";
const PAGE_DESCRIPTION =
  "Explore how Samuel David Okenwa (CHOTAX) contributes to DramaxHub Enterprise, a connected digital entertainment ecosystem spanning entertainment, creative production and education.";
const SOCIAL_IMAGE = `${SITE_URL}/projects/dramaxhub-ecosystem-desktop.webp`;

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

const screenshots = [
  { src: "/projects/dramaxhub-ecosystem-desktop.webp", title: "Enterprise ecosystem", description: "The main DramaxHub ecosystem experience." },
  { src: "/projects/dramaxhub-entertainment-desktop.webp", title: "Entertainment platform", description: "The entertainment platform homepage." },
  { src: "/projects/dramaxhub-entertainment-browse.webp", title: "Content discovery", description: "Browsing and discovering entertainment content." },
  { src: "/projects/dramaxhub-watch-desktop.webp", title: "Streaming experience", description: "The desktop video watching experience." },
  { src: "/projects/dramaxhub-watch-mobile.webp", title: "Mobile streaming", description: "The responsive mobile watching experience." },
  { src: "/projects/dramaxhub-home-mobile.webp", title: "Mobile entertainment", description: "The entertainment homepage on mobile." },
  { src: "/projects/dramaxhub-ecosystem-mobile.webp", title: "Mobile ecosystem", description: "The enterprise experience on mobile." },
];

export default function DramaxhubCaseStudy() {
  useEffect(() => {
    document.title = PAGE_TITLE;
    setMeta("name", "description", PAGE_DESCRIPTION);
    setCanonical(PAGE_URL);

    setMeta("property", "og:type", "article");
    setMeta("property", "og:site_name", "CHOTAX");
    setMeta("property", "og:url", PAGE_URL);
    setMeta("property", "og:title", PAGE_TITLE);
    setMeta("property", "og:description", PAGE_DESCRIPTION);
    setMeta("property", "og:image", SOCIAL_IMAGE);
    setMeta("property", "og:image:alt", "DramaxHub Enterprise digital ecosystem interface");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", PAGE_TITLE);
    setMeta("name", "twitter:description", PAGE_DESCRIPTION);
    setMeta("name", "twitter:image", SOCIAL_IMAGE);
    setMeta("name", "twitter:image:alt", "DramaxHub Enterprise digital ecosystem interface");

    let structuredData = document.getElementById("dramaxhub-case-study-schema");
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.id = "dramaxhub-case-study-schema";
      structuredData.type = "application/ld+json";
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: "DramaxHub Enterprise Case Study",
      url: PAGE_URL,
      description: PAGE_DESCRIPTION,
      image: SOCIAL_IMAGE,
      creator: {
        "@type": "Person",
        name: "Samuel David Okenwa",
        alternateName: "CHOTAX",
        url: SITE_URL,
      },
      about: {
        "@type": "Thing",
        name: "Digital entertainment ecosystem engineering",
      },
    });
  }, []);

  return (
    <main className="case-study">
      <nav className="case-nav">
        <a href="/" className="case-back">← CHOTAX Portfolio</a>
        <a href="https://dramaxhub.com/" target="_blank" rel="noreferrer" className="case-live-link">Visit live website ↗</a>
      </nav>

      <section className="case-hero">
        <p className="case-eyebrow">FEATURED ENGINEERING PROJECT / 01</p>
        <p className="case-company">DRAMAXHUB ENTERPRISE</p>
        <h1>Engineering a connected <span>digital entertainment ecosystem.</span></h1>
        <p className="case-intro">
          A multi-platform digital ecosystem bringing entertainment, creative production
          and education together through connected web experiences.
        </p>
        <div className="case-actions">
          <a href="#overview" className="case-primary">Explore the project ↓</a>
          <a href="https://dramaxhub.com/" target="_blank" rel="noreferrer" className="case-secondary">Live website ↗</a>
        </div>
        <div className="case-hero-image">
          <img src="/projects/dramaxhub-ecosystem-desktop.webp" alt="DramaxHub Enterprise desktop interface" />
        </div>
      </section>

      <section className="case-section" id="overview">
        <p className="case-eyebrow">01 / PROJECT OVERVIEW</p>
        <h2>One ecosystem. Multiple digital experiences.</h2>
        <p>
          DramaxHub Enterprise is a digital ecosystem developed to bring different areas
          of the entertainment and creative industry into connected online experiences.
        </p>
        <div className="case-platform-grid">
          <article><span>01</span><h3>DramaxHub Entertainment</h3><p>An entertainment platform focused on content discovery and the streaming experience.</p></article>
          <article><span>02</span><h3>DramaxHub Studios</h3><p>The creative production division of the DramaxHub ecosystem.</p></article>
          <article><span>03</span><h3>DramaxHub Academy</h3><p>The education and learning division of the ecosystem.</p></article>
        </div>
      </section>

      <section className="case-section case-role">
        <p className="case-eyebrow">02 / MY ROLE</p>
        <h2>From interface design to implementation.</h2>
        <p>
          As a Core Developer at DramaxHub Enterprise, I contribute to the development
          of its digital ecosystem, working across design and engineering.
        </p>
        <div className="case-role-grid">
          <article><h3>UI/UX Design</h3><p>Designing user interfaces and digital experiences.</p></article>
          <article><h3>Frontend Development</h3><p>Building responsive interfaces and interactive experiences.</p></article>
          <article><h3>Backend Development</h3><p>Developing server-side functionality and application logic.</p></article>
          <article><h3>Platform Engineering</h3><p>Working toward connected systems designed for maintainability and independent operation.</p></article>
        </div>
      </section>

      <section className="case-section">
        <p className="case-eyebrow">03 / PRODUCT SHOWCASE</p>
        <h2>Designed for desktop and mobile.</h2>
        <p>A look at selected interfaces from the DramaxHub ecosystem.</p>
        <div className="case-gallery">
          {screenshots.map((shot) => (
            <figure key={shot.src}>
              <a href={shot.src} target="_blank" rel="noreferrer">
                <img src={shot.src} alt={shot.title} loading="lazy" />
              </a>
              <figcaption><h3>{shot.title}</h3><p>{shot.description}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="case-section case-outcome">
        <p className="case-eyebrow">04 / ENGINEERING APPROACH</p>
        <h2>Built with long-term maintainability in mind.</h2>
        <p>
          An important objective of my development work is creating systems that can
          maintain their core operations with less repetitive manual intervention,
          reducing ongoing operational effort for the owners.
        </p>
        <p>
          The project brings together interface design, application development and
          the engineering of connected digital experiences.
        </p>
      </section>

      <section className="case-cta">
        <p className="case-eyebrow">EXPLORE DRAMAXHUB</p>
        <h2>Experience the live platform.</h2>
        <p>Visit the public DramaxHub website to explore the ecosystem.</p>
        <a href="https://dramaxhub.com/" target="_blank" rel="noreferrer" className="case-primary">Visit DramaxHub ↗</a>
      </section>

      <footer className="case-footer">
        <a href="/">← Back to CHOTAX</a>
        <span>Samuel David Okenwa · CHOTAX</span>
      </footer>
    </main>
  );
}
