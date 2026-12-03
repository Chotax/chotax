import { useEffect } from "react";
import "./DramaxhubCaseStudy.css";

const SITE_URL = "https://chotax.techlegend4life.workers.dev";
const PAGE_URL = `${SITE_URL}/projects/dramaxhub`;
const PAGE_TITLE = "DramaxHub Case Study | Samuel David Okenwa (CHOTAX)";
const PAGE_DESCRIPTION =
  "See how Samuel David Okenwa (CHOTAX) built DramaxHub features including scheduled video publishing, secure admin workspaces, user profiles and caching.";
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
          As Core Developer, I built every feature on the DramaxHub website across
          frontend and backend. I also worked with the team to solve challenges
          throughout development.
        </p>
        <ul className="case-scope" aria-label="My project responsibilities">
          <li>End-to-end features</li>
          <li>Full-stack development</li>
          <li>Team problem-solving</li>
        </ul>
        <div className="case-actions">
          <a href="#my-role" className="case-primary">See my contribution ↓</a>
          <a href="https://dramaxhub.com/" target="_blank" rel="noreferrer" className="case-secondary">Live website ↗</a>
        </div>
        <div className="case-hero-image">
          <img src="/projects/dramaxhub-ecosystem-desktop.webp" alt="DramaxHub Enterprise desktop interface" />
        </div>
      </section>

      <section className="case-section case-role" id="my-role">
        <p className="case-eyebrow">01 / MY CONTRIBUTION</p>
        <h2>I built every website feature, end to end.</h2>
        <p>
          I owned feature development across the frontend and backend, and worked
          with the team to resolve the challenges we encountered during development.
        </p>
        <div className="case-role-grid">
          <article><h3>Feature ownership</h3><p>Created every feature on the DramaxHub website.</p></article>
          <article><h3>Full-stack development</h3><p>Built features across frontend experiences and backend functionality.</p></article>
          <article><h3>UI/UX design</h3><p>Worked across interface design and the website's user experience.</p></article>
          <article><h3>Team problem-solving</h3><p>Collaborated with teammates to work through challenges during development.</p></article>
        </div>
      </section>

      <section className="case-section" id="overview">
        <p className="case-eyebrow">02 / PROJECT OVERVIEW</p>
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

      <section className="case-section case-features">
        <p className="case-eyebrow">03 / FEATURES I BUILT</p>
        <h2>Practical features across the full stack.</h2>
        <p>
          From automated content publishing to secure admin tools and user
          profiles, I built features used across the DramaxHub website.
        </p>
        <div className="case-feature-grid">
          <article>
            <span>01 / AUTOMATION</span>
            <h3>Scheduled video pipeline</h3>
            <p>
              Created a cron job that discovers, filters and enriches videos,
              then deploys them to the website every six hours.
            </p>
          </article>
          <article>
            <span>02 / ADMIN TOOLS</span>
            <h3>Permission-based admin spaces</h3>
            <p>
              Built separate workspaces for admins and limited each admin’s
              operations to their permitted features.
            </p>
          </article>
          <article>
            <span>03 / SECURITY</span>
            <h3>Two-factor access and activity logs</h3>
            <p>
              Made two-factor authentication a requirement for admin access,
              with admin activity monitored and logged.
            </p>
          </article>
          <article>
            <span>04 / USER PROFILES</span>
            <h3>Editable profiles and avatars</h3>
            <p>
              Created profile pages where users can update their username
              and avatar.
            </p>
          </article>
        </div>
      </section>

      <section className="case-section case-outcome">
        <p className="case-eyebrow">04 / CHALLENGE &amp; SOLUTION</p>
        <h2>Addressing slow page loads with caching.</h2>
        <p>
          The team encountered slow loading on the landing page and other
          pages. I introduced caching to improve their loading performance.
        </p>
      </section>

      <section className="case-section">
        <p className="case-eyebrow">05 / PRODUCT SHOWCASE</p>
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

      <section className="case-cta">
        <p className="case-eyebrow">YOUR NEXT PROJECT</p>
        <h2>Need a developer for your next build?</h2>
        <p>
          If you’re looking for full-stack development for a website or digital
          product, let’s talk about what you’re building.
        </p>
        <div className="case-cta-actions">
          <a
            href="mailto:techlegend4life@gmail.com?subject=Project%20inquiry%20for%20CHOTAX"
            className="case-primary"
          >
            Discuss a project ↗
          </a>
          <a href="https://dramaxhub.com/" target="_blank" rel="noreferrer" className="case-secondary">
            Visit the live project ↗
          </a>
        </div>
      </section>

      <footer className="case-footer">
        <a href="/">← Back to CHOTAX</a>
        <span>Samuel David Okenwa · CHOTAX</span>
      </footer>
    </main>
  );
}
