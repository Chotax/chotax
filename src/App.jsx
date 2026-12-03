import { BrainCircuit } from "lucide-react";
import { useState } from "react";
import DramaxhubCaseStudy from "./DramaxhubCaseStudy";
import "./App.css";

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
    name: "Dramaxhub",
    category: "Entertainment Ecosystem",
    description:
      "A digital entertainment ecosystem involving web experiences, streaming functionality and connected platforms.",
    tags: ["React", "JavaScript", "Backend", "UI/UX"],
    status: "Featured project",
    url: "/projects/dramaxhub",
    linkLabel: "View case study",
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
      "A professional digital presence documenting engineering capabilities, projects and the journey of innovation.",
    tags: ["React", "Vite", "Cloudflare"],
    status: "In development",
  },
  {
    number: "03",
    name: "Engineering Lab",
    category: "Software Engineering",
    description:
      "A growing collection of experiments, automation tools and practical engineering solutions.",
    tags: ["Python", "JavaScript", "SQL"],
    status: "Growing collection",
  },
];

const skills = [
  { name: "HTML & CSS", level: "Frontend", icon: "code" },
  { name: "JavaScript", level: "Programming", icon: "terminal" },
  { name: "React", level: "Frontend", icon: "layers" },
  { name: "Python", level: "Programming", icon: BrainCircuit },
  { name: "SQL", level: "Databases", icon: "globe" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  if (window.location.pathname.replace(/\/$/, "") === "/projects/dramaxhub") {
    return <DramaxhubCaseStudy />;
  }

  return (
    <main>
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <img
            src="/brand/chotax-logo.webp"
            alt="CHOTAX — Chinecherem's Horizon of Technology and Advanced eXploration"
            className="brand-logo"
            width="320"
            height="256"
          />
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <SpriteIcon name="close" size={22} /> : <SpriteIcon name="menu" size={22} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Experience", "Skills", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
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

      <section className="hero section-container" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            SOFTWARE ENGINEERING · TECHNOLOGY · INNOVATION
          </div>

          <p className="eyebrow">THE MIND BEYOND LIMITS</p>

          <h1>
            Building the
            <br />
            <span>future</span> through
            <br />
            technology.
          </h1>

          <p className="hero-description">
            I'm <strong>Samuel David Okenwa</strong>, professionally known as
            <strong> CHOTAX</strong> — a software developer focused on
            engineering meaningful digital experiences, solving problems
            and exploring what's possible with technology.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore my work <SpriteIcon name="arrow-up-right" size={18} />
            </a>
            <a href="#contact" className="button-secondary">
              Let's connect
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/chotax" target="_blank" rel="noreferrer">
              <SpriteIcon name="github" size={19} /> GitHub
            </a>
            <a href="mailto:techlegend4life@gmail.com">
              <SpriteIcon name="mail" size={19} /> Email
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-logo-glow" aria-hidden="true" />
          <img
            src="/brand/chotax-logo.webp"
            alt="CHOTAX official emblem featuring its crowned CT symbol and dragon"
            className="hero-brand-art"
            width="1152"
            height="922"
            fetchPriority="high"
          />
          <div className="floating-label label-top">
            <SpriteIcon name="sparkles" size={15} /> INNOVATION
          </div>
          <div className="floating-label label-bottom">
            <SpriteIcon name="code" size={15} /> ENGINEERING
          </div>
        </div>

        <a className="scroll-indicator" href="#about">
          <SpriteIcon name="arrow-down" size={16} /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="about section-container" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / INTRODUCTION</p>
          <h2>Beyond writing code.</h2>
        </div>

        <div className="about-grid">
          <div>
            <p className="about-statement">
              I believe technology should do more than function. It should
              solve real problems, create opportunities and make ambitious
              ideas possible.
            </p>
          </div>
          <div className="about-details">
            <p>
              My focus is developing strong software engineering
              foundations while building practical applications and
              continuously improving my ability to design, develop and
              deliver reliable digital products.
            </p>
            <p>
              CHOTAX represents a mindset of curiosity, technical growth
              and exploration beyond conventional limits.
            </p>
            <a href="#contact" className="text-link">
              Get in touch <SpriteIcon name="arrow-up-right" size={17} />
            </a>
          </div>
        </div>
      </section>

<section className="experience section-container" id="experience">
  <div className="section-heading">
    <p className="eyebrow">02 / PROFESSIONAL EXPERIENCE</p>
    <h2>Building through experience.</h2>
    <p className="section-subtitle">
      Practical experience in business management and software development.
    </p>
  </div>

  <div className="experience-list">
    <article className="experience-card">
      <div className="experience-meta">
        <span>May 2026 — Present</span>
        <span className="experience-current">Current</span>
      </div>
      <div>
        <h3>Core Developer</h3>
        <p className="experience-company">Dramaxhub Enterprise</p>
        <p>
          Developing the Dramaxhub digital ecosystem, including
          entertainment, studio and academy platforms. Responsible
          for UI/UX design, frontend and backend development, and
          building solutions designed for independent operation.
        </p>
      </div>
    </article>

    <article className="experience-card">
      <div className="experience-meta">
        <span>June 2023 — June 2026</span>
      </div>
      <div>
        <h3>Manager</h3>
        <p className="experience-company">Okenwa Exclusive Ventures</p>
        <p>
          Three years of business management experience, developing
          practical skills in operations, responsibility and
          organizational coordination.
        </p>
      </div>
    </article>

    <article className="experience-card">
      <div className="experience-meta">
        <span>2026</span>
      </div>
      <div>
        <h3>Freelance Developer</h3>
        <p className="experience-company">Independent Projects</p>
        <p>
          Delivering freelance development work and applying
          technical skills to practical client requirements.
        </p>
      </div>
    </article>
  </div>
</section>


      <section className="skills section-container" id="skills">
        <div className="section-heading">
          <p className="eyebrow">03 / CAPABILITIES</p>
          <h2>My technical toolkit.</h2>
          <p className="section-subtitle">
            Technologies I work with and continue developing my expertise in.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => {
            const SkillIcon = skill.icon;
            return (
              <article className="skill-card" key={skill.name}>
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

      <section className="projects section-container" id="projects">
        <div className="section-heading project-heading">
          <div>
            <p className="eyebrow">04 / SELECTED WORK</p>
            <h2>Ideas into reality.</h2>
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
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <SpriteIcon name="arrow-up-right" size={19} />
              </div>
              <span className="project-status">{project.status}</span>
              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              {project.gallery ? (
                <div className="project-gallery" aria-label={`${project.name} screenshots`}>
                  {project.gallery.map((shot) => (
                    <a
                      className="project-gallery-item"
                      href={shot.src}
                      target="_blank"
                      rel="noreferrer"
                      key={shot.src}
                      aria-label={`Open screenshot: ${shot.label}`}
                    >
                      <img src={shot.src} alt={shot.alt} loading="lazy" />
                      <span>{shot.label}</span>
                    </a>
                  ))}
                </div>
              ) : null}
              {project.url ? (
                <a
                  className="text-link project-link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.linkLabel}: ${project.name}`}
                >
                  {project.linkLabel}
                  <SpriteIcon name="arrow-up-right" size={17} />
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-container" id="contact">
        <div className="contact-panel">
          <p className="eyebrow">05 / LET'S CONNECT</p>
          <h2>Have an idea?<br /><span>Let's build it.</span></h2>
          <p>
            Interested in collaboration, engineering opportunities or
            building something meaningful? Let's start a conversation.
          </p>
          <a href="mailto:techlegend4life@gmail.com" className="button-primary">
            Contact CHOTAX <SpriteIcon name="mail" size={18} />
          </a>
        </div>
      </section>

      <footer className="footer section-container">
        <a href="#home" className="brand" aria-label="CHOTAX home">
          <img
            src="/brand/chotax-logo.webp"
            alt="CHOTAX"
            className="brand-logo footer-brand-logo"
            width="320"
            height="256"
            loading="lazy"
          />
        </a>
        <p>Dream. Build. Explore.</p>
        <div className="footer-links">
          <a href="https://github.com/chotax" target="_blank" rel="noreferrer">
            <SpriteIcon name="github" size={18} />
          </a>
          <a href="mailto:techlegend4life@gmail.com">
            <SpriteIcon name="mail" size={18} />
          </a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Samuel David Okenwa · CHOTAX. All rights reserved.</span>
      </footer>
    </main>
  );
}

export default App;