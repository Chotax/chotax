import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CircleUserRound,
  Download,
  Film,
  GraduationCap,
  LayoutDashboard,
  LockKeyhole,
  ShieldCheck,
  Workflow,
} from "lucide-react";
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

const platforms = [
  {
    number: "01",
    name: "DramaxHub Entertainment",
    description: "An entertainment platform focused on content discovery and the streaming experience.",
    icon: Film,
  },
  {
    number: "02",
    name: "DramaxHub Studios",
    description: "The creative production division of the DramaxHub ecosystem.",
    icon: Boxes,
  },
  {
    number: "03",
    name: "DramaxHub Academy",
    description: "The education and learning division of the ecosystem.",
    icon: GraduationCap,
  },
];

const features = [
  {
    number: "01",
    category: "AUTOMATION",
    title: "Scheduled video pipeline",
    description: "A cron job discovers, filters and enriches videos, then publishes them to the website every six hours.",
    icon: Workflow,
  },
  {
    number: "02",
    category: "ADMIN TOOLS",
    title: "Permission-based workspaces",
    description: "Separate admin workspaces limit each person’s operations to their permitted features.",
    icon: LockKeyhole,
  },
  {
    number: "03",
    category: "SECURITY",
    title: "Two-factor access and activity logs",
    description: "Two-factor authentication is required for admin access, and admin activity is monitored and logged.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    category: "USER PROFILES",
    title: "Editable profiles and avatars",
    description: "Profile pages let users update their username and avatar.",
    icon: CircleUserRound,
  },
];

function CaseStudyGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedShot = screenshots[selectedIndex];

  const handleTabKeyDown = (event, index) => {
    let nextIndex;
    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % screenshots.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + screenshots.length) % screenshots.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = screenshots.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setSelectedIndex(nextIndex);
    const tabs = event.currentTarget.parentElement?.querySelectorAll('[role="tab"]');
    tabs?.[nextIndex]?.focus();
  };

  return (
    <div className="case-showcase" data-reveal>
      <div
        className="case-showcase-stage"
        id="case-showcase-panel"
        role="tabpanel"
        aria-label={selectedShot.title}
        aria-labelledby={`case-gallery-tab-${selectedIndex}`}
      >
        <a
          href={selectedShot.src}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open full-size ${selectedShot.title} screenshot`}
        >
          <img
            src={selectedShot.src}
            alt={selectedShot.description}
            loading="lazy"
          />
        </a>
        <div className="case-showcase-caption">
          <span>{selectedShot.title}</span>
          <span>{String(selectedIndex + 1).padStart(2, "0")} / {String(screenshots.length).padStart(2, "0")}</span>
        </div>
      </div>
      <div className="case-gallery-tabs" role="tablist" aria-label="DramaxHub interface screenshots">
        {screenshots.map((shot, index) => (
          <button
            className={`case-gallery-tab${index === selectedIndex ? " is-selected" : ""}`}
            type="button"
            role="tab"
            id={`case-gallery-tab-${index}`}
            aria-selected={index === selectedIndex}
            aria-controls="case-showcase-panel"
            aria-label={`Show ${shot.title}`}
            tabIndex={index === selectedIndex ? 0 : -1}
            key={shot.src}
            onClick={() => setSelectedIndex(index)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            <img src={shot.src} alt="" loading="lazy" />
            <span>{shot.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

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
      <nav className="case-nav" aria-label="Project navigation">
        <a href="/" className="case-brand">
          <span className="case-brand-mark" aria-hidden="true">CT</span>
          <span>CHOTAX<small>PROJECT ARCHIVE</small></span>
        </a>
        <a
          href="/career-assets/Samuel_David_Okenwa_Full-Stack_Developer_CV.pdf"
          download="Samuel_David_Okenwa_Full-Stack_Developer_CV.pdf"
          className="case-cv-link"
          aria-label="Download Samuel David Okenwa's CV (PDF)"
        >
          <Download size={15} aria-hidden="true" />
          <span>Download CV</span>
        </a>
        <a href="https://dramaxhub.com/" target="_blank" rel="noreferrer" className="case-live-link">
          Visit live platform <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </nav>

      <nav className="case-chapter-nav" aria-label="Case study sections">
        <a href="#overview">Overview</a>
        <a href="#my-role">My role</a>
        <a href="#features">Engineering</a>
        <a href="#showcase">Interface</a>
      </nav>

      <section className="case-hero">
        <div className="case-hero-copy" data-reveal>
          <p className="case-eyebrow"><span className="case-eyebrow-dot" />FEATURED PROJECT / 01</p>
          <p className="case-company">DRAMAXHUB ENTERPRISE <span>·</span> CORE DEVELOPER</p>
          <h1>Engineering a connected <span>entertainment ecosystem.</span></h1>
          <p className="case-intro">
            I built every feature on the DramaxHub website across frontend and
            backend, working with the team to solve challenges throughout development.
          </p>
          <ul className="case-scope" aria-label="My project responsibilities">
            <li>End-to-end features</li>
            <li>Full-stack development</li>
            <li>Team problem-solving</li>
          </ul>
          <div className="case-actions">
            <a href="#my-role" className="case-primary">
              Explore my contribution <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href="https://dramaxhub.com/" target="_blank" rel="noreferrer" className="case-secondary">
              Live platform <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="case-hero-meta" aria-label="Project summary">
            <div><span>ROLE</span><strong>Core Developer</strong></div>
            <div><span>BUILD</span><strong>Frontend + backend</strong></div>
          </div>
        </div>

        <div className="case-hero-visual" data-reveal>
          <div className="case-visual-orbit" aria-hidden="true" />
          <a
            className="case-hero-image"
            href="/projects/dramaxhub-ecosystem-desktop.webp"
            target="_blank"
            rel="noreferrer"
            aria-label="Open the DramaxHub Enterprise desktop screenshot"
          >
            <img
              src="/projects/dramaxhub-ecosystem-desktop.webp"
              alt="DramaxHub Enterprise desktop interface"
              loading="eager"
              fetchPriority="high"
            />
            <span className="case-image-label">DRAMAXHUB ENTERPRISE <span>DESKTOP EXPERIENCE</span></span>
            <span className="case-image-index">01 / 07</span>
          </a>
          <a
            className="case-phone-shot"
            href="/projects/dramaxhub-watch-mobile.webp"
            target="_blank"
            rel="noreferrer"
            aria-label="Open the DramaxHub mobile streaming screenshot"
          >
            <img src="/projects/dramaxhub-watch-mobile.webp" alt="DramaxHub mobile streaming interface" />
          </a>
          <div className="case-pipeline-badge">
            <span className="case-pipeline-icon"><Workflow size={19} aria-hidden="true" /></span>
            <span><strong>Scheduled publishing</strong><small>Every six hours</small></span>
          </div>
        </div>
      </section>

      <section className="case-section case-role" id="my-role">
        <div className="case-section-heading" data-reveal>
          <div>
            <p className="case-eyebrow">01 / MY CONTRIBUTION</p>
            <h2>One product. <span>Built end to end.</span></h2>
          </div>
          <p>
            As Core Developer, I owned feature development across frontend and
            backend and collaborated with the team to work through challenges.
          </p>
        </div>
        <div className="case-role-grid">
          <article data-reveal>
            <span className="case-card-icon"><Workflow size={20} aria-hidden="true" /></span>
            <span className="case-card-index">01 / OWNERSHIP</span>
            <h3>Feature ownership</h3>
            <p>Created every feature on the DramaxHub website.</p>
          </article>
          <article data-reveal>
            <span className="case-card-icon"><Boxes size={20} aria-hidden="true" /></span>
            <span className="case-card-index">02 / FULL STACK</span>
            <h3>Frontend and backend</h3>
            <p>Built features across user-facing experiences and backend functionality.</p>
          </article>
          <article data-reveal>
            <span className="case-card-icon"><LayoutDashboard size={20} aria-hidden="true" /></span>
            <span className="case-card-index">03 / EXPERIENCE</span>
            <h3>UI/UX design</h3>
            <p>Worked across interface design and the website’s user experience.</p>
          </article>
          <article data-reveal>
            <span className="case-card-icon"><ArrowRight size={20} aria-hidden="true" /></span>
            <span className="case-card-index">04 / COLLABORATION</span>
            <h3>Team problem-solving</h3>
            <p>Collaborated with teammates to resolve challenges during development.</p>
          </article>
        </div>
      </section>

      <section className="case-section case-platforms" id="overview">
        <div className="case-section-heading" data-reveal>
          <div>
            <p className="case-eyebrow">02 / THE ECOSYSTEM</p>
            <h2>Three experiences. <span>One connected vision.</span></h2>
          </div>
          <p>
            DramaxHub brings entertainment, creative production and education
            into a connected set of digital experiences.
          </p>
        </div>
        <div className="case-platform-grid">
          {platforms.map(({ number, name, description, icon: Icon }) => (
            <article key={number} data-reveal>
              <div className="case-platform-top">
                <span>{number}</span>
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
              <span className="case-platform-line" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="case-section case-features" id="features">
        <div className="case-section-heading" data-reveal>
          <div>
            <p className="case-eyebrow">03 / ENGINEERING HIGHLIGHTS</p>
            <h2>Useful systems, <span>not just screens.</span></h2>
          </div>
          <p>
            Automation, access controls and user-facing tools built to support
            the people using and managing the platform.
          </p>
        </div>
        <div className="case-feature-grid">
          {features.map(({ number, category, title, description, icon: Icon }) => (
            <article key={number} data-reveal>
              <div className="case-feature-top">
                <span className="case-feature-icon"><Icon size={21} aria-hidden="true" /></span>
                <span>{number} / {category}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="case-feature-corner" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="case-section case-outcome" id="approach">
        <div className="case-outcome-copy" data-reveal>
          <p className="case-eyebrow">04 / CHALLENGE → RESPONSE</p>
          <h2>Making repeat visits <span>feel faster.</span></h2>
          <p>
            Slow loading on the landing page and other pages was a challenge.
            I introduced caching to improve loading performance.
          </p>
        </div>
        <div className="case-cache-flow" data-reveal aria-label="Caching response to slow page loads">
          <div><span>01</span><strong>Page request</strong></div>
          <ArrowRight size={18} aria-hidden="true" />
          <div className="case-cache-node"><span>02</span><strong>Cache</strong></div>
          <ArrowRight size={18} aria-hidden="true" />
          <div><span>03</span><strong>Content served</strong></div>
        </div>
      </section>

      <section className="case-section case-showcase-section" id="showcase">
        <div className="case-section-heading" data-reveal>
          <div>
            <p className="case-eyebrow">05 / PRODUCT SHOWCASE</p>
            <h2>Explore the <span>interface.</span></h2>
          </div>
          <p>Seven selected views from the DramaxHub ecosystem, across desktop and mobile.</p>
        </div>
        <CaseStudyGallery />
      </section>

      <section className="case-cta" data-reveal>
        <div className="case-cta-mark" aria-hidden="true"><ArrowUpRight size={23} /></div>
        <p className="case-eyebrow">YOUR NEXT PROJECT</p>
        <h2>Have something ambitious <span>in mind?</span></h2>
        <p>
          If you’re looking for full-stack development for a website or digital
          product, let’s talk about what you’re building.
        </p>
        <div className="case-cta-actions">
          <a
            href="mailto:techlegend4life@gmail.com?subject=Project%20inquiry%20for%20CHOTAX"
            className="case-primary"
          >
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="https://dramaxhub.com/" target="_blank" rel="noreferrer" className="case-secondary">
            Explore DramaxHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="case-footer">
        <a href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to CHOTAX</a>
        <span>Samuel David Okenwa · CHOTAX</span>
        <span className="case-footer-tagline">DREAM. BUILD. EXPLORE.</span>
      </footer>
    </main>
  );
}
