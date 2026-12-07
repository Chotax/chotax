import { BrainCircuit, Download } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import DramaxhubCaseStudy from "./DramaxhubCaseStudy";
import "./App.css";

const LazyHeroScene = lazy(() => import("./HeroScene.jsx"));
const LazyWorldExperience = lazy(() => import("./WorldExperience.jsx"));

/** Reusable icons loaded from the public SVG sprite. */
function SpriteIcon({ name, size = 18, className, title }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={name === "chotax-mark" ? "0 0 64 64" : "0 0 24 24"}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : "true"}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <use href={`/icons.svg#${name}`} />
    </svg>
  );
}

const projects = [
  {
    number: "01",
    name: "DramaxHub Enterprise",
    category: "Full-stack digital product",
    description:
      "End-to-end engineering across a connected entertainment ecosystem, including product interfaces, backend features, scheduled publishing and secure admin tools.",
    tags: ["React", "JavaScript", "UI/UX", "Automation", "Cloudflare"],
    status: "Featured project",
    url: "/projects/dramaxhub",
    linkLabel: "View case study",
    liveUrl: "https://dramaxhub.com/",
    scope: [
      "UI/UX design",
      "Frontend architecture",
      "Backend engineering",
      "Database integration",
      "Cloud infrastructure",
      "Automation",
      "Authentication & security",
      "API integrations",
      "Deployment & maintenance",
    ],
    gallery: [
      { src: "/projects/dramaxhub-ecosystem-desktop.webp", alt: "DramaxHub Enterprise ecosystem homepage on desktop", label: "Enterprise ecosystem" },
      { src: "/projects/dramaxhub-entertainment-desktop.webp", alt: "DramaxHub Entertainment streaming homepage on desktop", label: "Entertainment homepage" },
      { src: "/projects/dramaxhub-entertainment-browse.webp", alt: "DramaxHub Entertainment browsing interface", label: "Browse experience" },
      { src: "/projects/dramaxhub-watch-desktop.webp", alt: "DramaxHub movie watch page with video player and recommendations", label: "Watch experience" },
      { src: "/projects/dramaxhub-watch-mobile.webp", alt: "DramaxHub mobile watch page", label: "Mobile watch page" },
      { src: "/projects/dramaxhub-home-mobile.webp", alt: "DramaxHub Entertainment mobile homepage", label: "Mobile homepage" },
      { src: "/projects/dramaxhub-ecosystem-mobile.webp", alt: "DramaxHub Enterprise mobile homepage", label: "Mobile ecosystem" },
    ],
  },
  {
    number: "02",
    name: "CHOTAX Portfolio",
    category: "Personal Brand & Web",
    description:
      "A personal digital home for my engineering work, ideas and ongoing journey in technology.",
    tags: ["React", "Vite", "Cloudflare"],
    status: "Personal portfolio",
    gallery: [
      { src: "/projects/chotax-portfolio-desktop.webp", alt: "CHOTAX portfolio homepage on desktop", label: "Desktop view" },
      { src: "/projects/chotax-portfolio-mobile.webp", alt: "CHOTAX portfolio homepage on a mobile screen", label: "Mobile view" },
    ],
  },
];

const skills = [
  { name: "HTML & CSS", level: "Web fundamentals", icon: "code" },
  { name: "JavaScript", level: "Programming", icon: "terminal" },
  { name: "React", level: "Frontend", icon: "layers" },
  { name: "SQL", level: "Database queries", icon: "globe" },
  { name: "SQLite + Cloudflare D1", level: "Relational data", icon: "globe" },
  { name: "Cloudflare Workers", level: "Serverless runtime", icon: "code" },
  { name: "Cloudflare KV + R2", level: "Storage", icon: "layers" },
  { name: "Cloudflare Wrangler", level: "Cloud tooling", icon: "terminal" },
  { name: "Git + GitHub", level: "Version control", icon: "github" },
  { name: "VS Code", level: "Development environment", icon: "code" },
  { name: "Node.js testing tools", level: "Testing", icon: "terminal" },
];

const navigation = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Services", id: "services" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

function HeroSceneFallback() {
  return (
    <div className="hero-scene-fallback" aria-hidden="true">
      <svg viewBox="0 0 360 320" focusable="false">
        <circle cx="180" cy="158" r="112" />
        <circle cx="180" cy="158" r="80" />
        <path d="m180 70 70 43-13 81-75 50-71-52-12-79 74-43 71 43-62 38-83-38 12 79 75-41 71 43-71 50-2-88 75-41M109 113l63 38 78-38m-88 151v-103" />
        <circle cx="180" cy="70" r="4" />
        <circle cx="250" cy="113" r="4" />
        <circle cx="237" cy="194" r="4" />
        <circle cx="162" cy="244" r="4" />
        <circle cx="91" cy="192" r="4" />
        <circle cx="79" cy="113" r="4" />
      </svg>
      <span>CHOTAX / SYSTEMS IN MOTION</span>
    </div>
  );
}

function FeaturedProjectPreview({ gallery, projectName, projectNumber }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedShot = gallery[selectedIndex];
  const previewImageId = `project-preview-image-${projectNumber}`;

  const selectWithKeyboard = (event, index) => {
    const nextIndex = event.key === "ArrowRight"
      ? (index + 1) % gallery.length
      : event.key === "ArrowLeft"
        ? (index - 1 + gallery.length) % gallery.length
        : event.key === "Home"
          ? 0
          : event.key === "End"
            ? gallery.length - 1
            : null;
    if (nextIndex === null) return;

    event.preventDefault();
    setSelectedIndex(nextIndex);
    const tabs = event.currentTarget.parentElement?.querySelectorAll('[role="tab"]');
    tabs?.[nextIndex]?.focus();
  };

  return (
    <div className="project-preview">
      <a
        className={`project-preview-main${selectedShot.label.toLowerCase().includes("mobile") ? " is-mobile" : ""}`}
        href={selectedShot.src}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open full-size screenshot: ${selectedShot.label}`}
      >
        <img
          id={previewImageId}
          src={selectedShot.src}
          alt={selectedShot.alt}
          loading="lazy"
        />
        <span>{selectedShot.label}</span>
        <span className="project-preview-count" aria-hidden="true">
          {String(selectedIndex + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
        </span>
      </a>
      <div className="project-preview-rail" role="tablist" aria-label={`${projectName} screenshots`}>
        {gallery.map((shot, index) => (
          <button
            className={`project-gallery-item${index === selectedIndex ? " is-selected" : ""}`}
            type="button"
            role="tab"
            aria-selected={index === selectedIndex}
            aria-controls={previewImageId}
            aria-label={`Show ${shot.label} screenshot`}
            tabIndex={index === selectedIndex ? 0 : -1}
            key={shot.src}
            onClick={() => setSelectedIndex(index)}
            onKeyDown={(event) => selectWithKeyboard(event, index)}
          >
            <img src={shot.src} alt="" loading="lazy" />
            <span>{shot.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [worldOpen, setWorldOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [repositories, setRepositories] = useState([]);
  const [repositoriesLoading, setRepositoriesLoading] = useState(true);
  const [repositoriesError, setRepositoriesError] = useState(false);
  const [repositoriesStale, setRepositoriesStale] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const updateScrollState = () => {
      const nextState = window.scrollY > 24;
      setIsScrolled((currentState) => currentState === nextState ? currentState : nextState);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/repositories?schema=3")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Repository feed returned ${response.status}.`);
        }
        return {
          data: await response.json(),
          isStale: response.headers.get("X-Repository-Feed") === "stale",
        };
      })
      .then(({ data, isStale }) => {
        if (!Array.isArray(data)) {
          throw new Error("Repository feed returned an invalid response.");
        }
        if (!cancelled) {
          setRepositories(data);
          setRepositoriesStale(isStale);
        }
      })
      .catch(() => {
        if (!cancelled) setRepositoriesError(true);
      })
      .finally(() => {
        if (!cancelled) setRepositoriesLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsIntersectionObserver = "IntersectionObserver" in window;
    let revealObserver;
    let sectionObserver;
    let updateActiveSection;
    const sections = [...document.querySelectorAll("main > section[id]")];

    if (supportsIntersectionObserver) {
      if (!reduceMotion) {
        document.documentElement.classList.add("motion-ready");
        revealObserver = new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
        );
        document.querySelectorAll("[data-reveal]").forEach((element) => {
          revealObserver.observe(element);
        });
      }

      sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(entry.target.id);
          });
        },
        { rootMargin: "-28% 0px -62% 0px", threshold: 0 },
      );
      sections.forEach((section) => sectionObserver.observe(section));
    } else {
      updateActiveSection = () => {
        const activeId = sections.reduce((active, section) => (
          section.getBoundingClientRect().top <= window.innerHeight * 0.38
            ? section.id
            : active
        ), "home");
        setActiveSection((current) => current === activeId ? current : activeId);
      };
      window.addEventListener("scroll", updateActiveSection, { passive: true });
      window.addEventListener("resize", updateActiveSection);
      updateActiveSection();
    }

    return () => {
      revealObserver?.disconnect();
      sectionObserver?.disconnect();
      if (!reduceMotion) document.documentElement.classList.remove("motion-ready");
      if (!supportsIntersectionObserver) {
        window.removeEventListener("scroll", updateActiveSection);
        window.removeEventListener("resize", updateActiveSection);
      }
    };
  }, []);

  const handleProjectPointerMove = (event) => {
    if (event.pointerType === "touch") return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty("--pointer-x", `${x * 100}%`);
    card.style.setProperty("--pointer-y", `${y * 100}%`);
    card.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
    card.style.setProperty("--tilt-y", `${(x - 0.5) * 3}deg`);
  };

  const resetProjectPointer = (event) => {
    const card = event.currentTarget;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  };

  const allProjects = [
    ...projects,
    ...repositories.map((repository, index) => ({
      number: String(projects.length + index + 1).padStart(2, "0"),
      name: repository.name,
      category: repository.language
        ? `${repository.language} repository`
        : "Software engineering",
      description: repository.description || "Public source code repository.",
      tags: [...new Set([repository.language, ...repository.topics].filter(Boolean))].slice(0, 4),
      status: "Public GitHub repository",
      url: repository.htmlUrl,
      linkLabel: "View repository",
      liveUrl: repository.homepage,
      liveLinkLabel: "Visit website",
      gallery: repository.gallery,
      repository: true,
      id: repository.id,
    })),
  ];

  if (window.location.pathname.replace(/\/$/, "") === "/projects/dramaxhub") {
    return <DramaxhubCaseStudy />;
  }

  return (
    <>
    <main inert={worldOpen || undefined}>
      <a className="skip-link" href="#home">Skip to main content</a>
      <header
        className={`navbar${isScrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenu();
        }}
      >
        <a href="#home" className="brand" onClick={closeMenu}>
          <SpriteIcon name="chotax-mark" size={35} className="brand-mark" />
          <span className="brand-wordmark">CHOTAX</span>
        </a>

        <button
          type="button"
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <SpriteIcon name="close" size={22} /> : <SpriteIcon name="menu" size={22} />}
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Primary navigation"
        >
          {navigation.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "is-active" : undefined}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a
            href="https://github.com/chotax"
            target="_blank"
            rel="noreferrer"
            className="nav-github"
          >
            GitHub <SpriteIcon name="arrow-up-right" size={15} />
          </a>
        </nav>
      </header>

      <section className="hero section-container" id="home" data-story="arrival">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            CORE DEVELOPER · DRAMAXHUB ENTERPRISE
          </div>

          <p className="eyebrow">DESIGN-MINDED SOFTWARE ENGINEER</p>

          <h1>
            I build complete
            <br />
            digital products
            <br />
            <span>from idea to launch.</span>
          </h1>

          <p className="hero-description">
            I’m <strong>Samuel David Okenwa</strong>, known as <strong>CHOTAX</strong> —
            a Full-Stack Software Developer. I bring products to life through
            thoughtful interface design, frontend engineering, backend systems,
            databases and deployment.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore my work <SpriteIcon name="arrow-up-right" size={18} />
            </a>
            <button
              className="button-world"
              type="button"
              onClick={() => setWorldOpen(true)}
            >
              <SpriteIcon name="sparkles" size={17} />
              Enter 3D world
            </button>
            <a href="#contact" className="hero-contact-link">Contact me</a>
          </div>

          <div className="cv-downloads" aria-label="Download Samuel's CV">
            <a
              href="/career-assets/Samuel_David_Okenwa_Full-Stack_Developer_CV.pdf"
              download="Samuel_David_Okenwa_Full-Stack_Developer_CV.pdf"
              className="cv-download-link"
            >
              <Download size={15} aria-hidden="true" />
              Download CV (PDF)
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/career-assets/Samuel_David_Okenwa_Full-Stack_Developer_CV.docx"
              download="Samuel_David_Okenwa_Full-Stack_Developer_CV.docx"
              className="cv-download-link"
            >
              Editable DOCX
            </a>
          </div>

          <div className="hero-proof">
            <span>Frontend</span>
            <i aria-hidden="true" />
            <span>Backend</span>
            <i aria-hidden="true" />
            <span>UI/UX</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div
            className="hero-art-frame hero-scene-frame"
            role="group"
            tabIndex={0}
            aria-label="Interactive 3D map of portfolio sections. Drag to rotate, click a glowing node to jump to that section, or use arrow keys and number keys one through seven."
          >
            <Suspense fallback={<HeroSceneFallback />}>
              <LazyHeroScene />
            </Suspense>
            <div className="hero-scene-brand" aria-hidden="true">
              <SpriteIcon name="chotax-mark" size={31} />
              <span>CHOTAX / FULL-STACK ENGINEERING</span>
            </div>
            <span className="hero-scene-hint" aria-hidden="true">DRAG TO ROTATE · TAP A NODE TO JUMP</span>
          </div>
          <div className="floating-label label-top">
            <span className="floating-label-mark">01</span>
            <span><strong>Curious by nature</strong><small>Always exploring</small></span>
          </div>
          <div className="floating-label label-bottom">
            <SpriteIcon name="code" size={17} />
            <span><strong>Ideas into software</strong><small>Built with intention</small></span>
          </div>
        </div>

        <a className="scroll-indicator" href="#about">
          <span className="scroll-line" aria-hidden="true" /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="about section-container" id="about" data-story="origin">
        <div className="section-heading" data-reveal="heading">
          <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
          <h2>Technology should make the <span>ambitious possible.</span></h2>
        </div>

        <div className="about-grid">
          <div data-reveal="from-left">
            <p className="about-statement">
              I care about building things that are useful, considered and
              genuinely enjoyable to use.
            </p>
          </div>
          <div className="about-details" data-reveal="from-right">
            <p>
              I’m a software developer working across interface design,
              frontend and backend development. I enjoy taking a project from
              its first idea through to a polished, working experience.
            </p>
            <p>
              My approach is curious and hands-on: understand the problem,
              make the experience clear, and build with care.
            </p>
            <a href="#contact" className="text-link">
              Get in touch <SpriteIcon name="arrow-up-right" size={17} />
            </a>
          </div>
        </div>
        <ul className="about-principles" aria-label="How I approach engineering" data-reveal="depth">
          <li><span>01</span>Understand the problem</li>
          <li><span>02</span>Make the experience clear</li>
          <li><span>03</span>Build with care</li>
        </ul>
      </section>

      <section className="experience section-container" id="experience" data-story="trajectory">
        <div className="section-heading" data-reveal="heading">
          <p className="eyebrow">02 / EXPERIENCE</p>
          <h2>Good work comes from getting involved.</h2>
          <p className="section-subtitle">
            Practical experience in software development and business operations.
          </p>
        </div>

        <div className="experience-list">
          <article className="experience-card" data-reveal="from-left">
            <div className="experience-meta">
              <span>May 2026 — Present</span>
              <span className="experience-current">Current</span>
            </div>
            <div>
              <h3>Core Developer</h3>
              <p className="experience-company">DramaxHub Enterprise</p>
              <p className="experience-summary">
                Developed the DramaxHub digital ecosystem end to end across
                interface design, application engineering, data and deployment.
              </p>
              <ul className="experience-responsibilities" aria-label="DramaxHub responsibilities">
                <li>UI/UX design, frontend engineering and backend development.</li>
                <li>Database architecture and integration, API integrations and cloud infrastructure.</li>
                <li>Automation, authentication and security, deployment and maintenance.</li>
              </ul>
            </div>
          </article>

          <article className="experience-card" data-reveal="from-right">
            <div className="experience-meta">
              <span>June 2023 — June 2026</span>
            </div>
            <div>
              <h3>Manager</h3>
              <p className="experience-company">Okenwa Exclusive Ventures</p>
              <p className="experience-summary">
                Managed daily operations, employee coordination and customer
                service for the business.
              </p>
              <ul className="experience-responsibilities" aria-label="Management responsibilities">
                <li>Coordinated employees and managed stock and inventory replenishment.</li>
                <li>Handled employee wage payments and banking transactions.</li>
                <li>Resolved customer and employee complaints, monitored CCTV, and supported general operations.</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="services section-container" id="services" data-story="capabilities">
        <div className="section-heading" data-reveal="heading">
          <p className="eyebrow">03 / HOW I CAN HELP</p>
          <h2>From first sketch to final build.</h2>
          <p className="section-subtitle">
            A thoughtful mix of design and engineering, shaped around the people
            who will use what we make.
          </p>
        </div>
        <div className="services-grid">
          <article className="service-card" data-reveal="depth">
            <span className="service-number">01</span>
            <SpriteIcon name="layers" size={23} className="service-icon" />
            <h3>Web experiences</h3>
            <p>Responsive websites that make your product, service or story easy to explore.</p>
            <span className="service-footer">DESIGN · FRONTEND</span>
          </article>
          <article className="service-card" data-reveal="depth">
            <span className="service-number">02</span>
            <SpriteIcon name="code" size={23} className="service-icon" />
            <h3>Product development</h3>
            <p>Practical application features built with attention to usability and detail.</p>
            <span className="service-footer">REACT · JAVASCRIPT</span>
          </article>
          <article className="service-card" data-reveal="depth">
            <span className="service-number">03</span>
            <SpriteIcon name="globe" size={23} className="service-icon" />
            <h3>Connected systems</h3>
            <p>Backend functionality that helps digital experiences work together.</p>
            <span className="service-footer">BACKEND · INTEGRATION</span>
          </article>
        </div>
      </section>

      <section className="skills section-container" id="skills" data-story="toolkit">
        <div className="section-heading" data-reveal="heading">
          <p className="eyebrow">04 / TOOLKIT</p>
          <h2>Tools I use to bring ideas to life.</h2>
          <p className="section-subtitle">
            Technologies and tools I use across software development.
          </p>
          <p className="learning-note">
            <BrainCircuit size={15} aria-hidden="true" />
            <span><strong>Currently learning:</strong> Python, TypeScript and Java.</span>
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => {
            const SkillIcon = skill.icon;
            return (
              <article className="skill-card" key={skill.name} data-reveal="depth">
                <div className="skill-icon">
                  {typeof SkillIcon === "string" ? (
                    <SpriteIcon name={SkillIcon} size={23} />
                  ) : (
                    <SkillIcon size={23} aria-hidden="true" />
                  )}
                </div>
                <div>
                  <h3>{skill.name}</h3>
                  <p>{skill.level}</p>
                </div>
                <SpriteIcon name="arrow-up-right" className="skill-arrow" size={18} />
              </article>
            );
          })}
        </div>
      </section>

      <section className="projects section-container" id="projects" data-story="work">
        <div className="section-heading project-heading" data-reveal="from-left">
          <div>
            <p className="eyebrow">05 / SELECTED WORK</p>
              <h2>A few things I've helped build.</h2>
            <p className="section-subtitle">
              A selection of projects and engineering work.
            </p>
          </div>
          <a
            href="https://github.com/chotax"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            All repositories <SpriteIcon name="arrow-up-right" size={17} />
          </a>
        </div>

        <div className="projects-grid">
          {allProjects.map((project) => (
            <article
              className={`project-card ${project.gallery ? "project-card-featured" : ""}`}
              key={project.repository ? project.id : project.number}
              data-reveal={project.repository ? undefined : "depth"}
              onPointerMove={handleProjectPointerMove}
              onPointerLeave={resetProjectPointer}
            >
              <div className="project-info">
                <div className="project-top">
                  <span>{project.number} / PROJECT</span>
                  <SpriteIcon name="arrow-up-right" size={19} />
                </div>
                <span className="project-status">{project.status}</span>
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                {project.scope ? (
                  <div className="project-scope">
                    <p>End-to-end engineering scope</p>
                    <ul aria-label={`${project.name} engineering capabilities`}>
                      {project.scope.map((capability) => (
                        <li key={capability}>{capability}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {!project.gallery ? (
                  <div className="project-art" aria-hidden="true">
                    <span>{project.number}</span>
                    <SpriteIcon name={project.number === "02" ? "sparkles" : "terminal"} size={36} />
                    <i />
                  </div>
                ) : null}
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                {project.url ? (
                  <a
                    className="text-link project-link"
                    href={project.url}
                    target={project.repository ? "_blank" : undefined}
                    rel={project.repository ? "noreferrer" : undefined}
                    aria-label={`${project.linkLabel}: ${project.name}`}
                  >
                    {project.linkLabel}
                    <SpriteIcon name="arrow-up-right" size={17} />
                  </a>
                ) : null}
              </div>
              {project.gallery ? (
                <FeaturedProjectPreview
                  gallery={project.gallery}
                  projectName={project.name}
                  projectNumber={project.number}
                />
              ) : null}
              {project.liveUrl ? (
                <a className="project-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                  {project.liveLinkLabel || "Visit the live platform"}{" "}
                  <SpriteIcon name="arrow-up-right" size={15} />
                </a>
              ) : null}
            </article>
          ))}
          {repositoriesLoading ? (
            <p className="repository-feed-status" role="status">
              Loading additional public repositories…
            </p>
          ) : null}
          {repositoriesStale ? (
            <p className="repository-feed-status" role="status">
              Showing saved repository details; the latest GitHub updates are temporarily unavailable.
            </p>
          ) : null}
          {repositoriesError ? (
            <p className="repository-feed-status" role="alert">
              Could not load the latest public repositories.{" "}
              <a href="https://github.com/chotax" target="_blank" rel="noreferrer">
                View them on GitHub
              </a>
              .
            </p>
          ) : null}
        </div>
      </section>

      <section className="contact section-container" id="contact" data-story="contact">
        <div className="contact-panel" data-reveal="depth">
          <p className="eyebrow">06 / LET'S CONNECT</p>
          <h2>Have a good idea?<br /><span>Let's make it real.</span></h2>
          <p>
            Have a project in mind, need a developer on your team, or simply
            want to talk through an idea? I’d love to hear about it.
          </p>
          <a href="mailto:techlegend4life@gmail.com" className="button-primary">
            Contact me <SpriteIcon name="arrow-up-right" size={18} />
          </a>
          <p className="contact-location">Based in Nigeria</p>
        </div>
      </section>

      <footer className="footer section-container">
        <a href="#home" className="brand" aria-label="CHOTAX home">
          <SpriteIcon name="chotax-mark" size={35} className="brand-mark" />
          <span className="brand-wordmark">CHOTAX</span>
        </a>
        <p>Dream. Build. Explore.</p>
        <div className="footer-links">
          <a href="https://github.com/chotax" target="_blank" rel="noreferrer" aria-label="CHOTAX on GitHub">
            <SpriteIcon name="github" size={18} />
          </a>
          <a href="https://www.linkedin.com/in/samuel-okenwa-ab2763444" target="_blank" rel="noreferrer" aria-label="Samuel Okenwa on LinkedIn">
            <SpriteIcon name="linkedin" size={18} />
          </a>
          <a href="mailto:techlegend4life@gmail.com" aria-label="Email Samuel David Okenwa">
            <SpriteIcon name="mail" size={18} />
          </a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Samuel David Okenwa · CHOTAX. All rights reserved.</span>
      </footer>
    </main>
    {worldOpen ? (
      <Suspense fallback={(
        <div className="world-loading" role="status">
          <span className="world-loading-orbit" aria-hidden="true" />
          <span className="world-loading-title">CHOTAX <strong>UNIVERSE</strong></span>
          <span className="world-loading-message">Preparing your world…</span>
        </div>
      )}>
        <LazyWorldExperience
          onExit={() => setWorldOpen(false)}
          projects={allProjects}
          skills={skills}
        />
      </Suspense>
    ) : null}
    </>
  );
}

export default App;