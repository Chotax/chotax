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
      "A connected digital ecosystem spanning entertainment, creative production and education.",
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
      "A personal digital home for my engineering work, ideas and ongoing journey in technology.",
    tags: ["React", "Vite", "Cloudflare"],
    status: "Personal portfolio",
  },
  {
    number: "03",
    name: "Engineering Lab",
    category: "Software Engineering",
    description:
      "A growing collection of experiments, automation tools and practical engineering solutions.",
    tags: ["Python", "JavaScript", "SQL"],
    status: "Ongoing work",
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
            alt="CHOTAX"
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
            CORE DEVELOPER · DRAMAXHUB ENTERPRISE
          </div>

          <p className="eyebrow">DESIGN-MINDED SOFTWARE ENGINEER</p>

          <h1>
            I build digital
            <br />
            experiences for
            <br />
            <span>what's next.</span>
          </h1>

          <p className="hero-description">
            I'm <strong>Samuel David Okenwa</strong>, known as
            <strong> CHOTAX</strong>. I bring thoughtful design and software
            engineering together to turn ambitious ideas into useful digital
            products.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore selected work <SpriteIcon name="arrow-up-right" size={18} />
            </a>
            <a href="#contact" className="button-secondary">
              Start a conversation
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
          <div className="hero-art-frame">
            <img
              src="/brand/chotax-logo.webp"
              alt="The CHOTAX emblem, featuring a crowned CT mark and dragon"
              className="hero-brand-art"
              width="1152"
              height="922"
              fetchPriority="high"
            />
            <span className="hero-art-caption">DREAM. BUILD. EXPLORE.</span>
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

      <section className="about section-container" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
          <h2>Technology should make the <span>ambitious possible.</span></h2>
        </div>

        <div className="about-grid">
          <div>
            <p className="about-statement">
              I care about building things that are useful, considered and
              genuinely enjoyable to use.
            </p>
          </div>
          <div className="about-details">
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
      </section>

<section className="experience section-container" id="experience">
  <div className="section-heading">
    <p className="eyebrow">02 / EXPERIENCE</p>
      <h2>Good work comes from getting involved.</h2>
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

      <section className="services section-container" id="services">
        <div className="section-heading">
          <p className="eyebrow">03 / HOW I CAN HELP</p>
          <h2>From first sketch to final build.</h2>
          <p className="section-subtitle">
            A thoughtful mix of design and engineering, shaped around the people
            who will use what we make.
          </p>
        </div>
        <div className="services-grid">
          <article className="service-card">
            <span className="service-number">01</span>
            <SpriteIcon name="layers" size={23} className="service-icon" />
            <h3>Web experiences</h3>
            <p>Responsive websites that make your product, service or story easy to explore.</p>
            <span className="service-footer">DESIGN · FRONTEND</span>
          </article>
          <article className="service-card">
            <span className="service-number">02</span>
            <SpriteIcon name="code" size={23} className="service-icon" />
            <h3>Product development</h3>
            <p>Practical application features built with attention to usability and detail.</p>
            <span className="service-footer">REACT · JAVASCRIPT</span>
          </article>
          <article className="service-card">
            <span className="service-number">03</span>
            <SpriteIcon name="globe" size={23} className="service-icon" />
            <h3>Connected systems</h3>
            <p>Backend functionality that helps digital experiences work together.</p>
            <span className="service-footer">BACKEND · INTEGRATION</span>
          </article>
        </div>
      </section>

      <section className="skills section-container" id="skills">
        <div className="section-heading">
          <p className="eyebrow">04 / TOOLKIT</p>
          <h2>Tools I use to bring ideas to life.</h2>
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
          {projects.map((project) => (
            <article className={`project-card ${project.gallery ? "project-card-featured" : ""}`} key={project.number}>
              <div className="project-info">
                <div className="project-top">
                  <span>{project.number} / PROJECT</span>
                  <SpriteIcon name="arrow-up-right" size={19} />
                </div>
                <span className="project-status">{project.status}</span>
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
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
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.linkLabel}: ${project.name}`}
                  >
                    {project.linkLabel}
                    <SpriteIcon name="arrow-up-right" size={17} />
                  </a>
                ) : null}
              </div>
              {project.gallery ? (
                <div className="project-preview">
                  <a
                    className="project-preview-main"
                    href={project.gallery[0].src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open screenshot: ${project.gallery[0].label}`}
                  >
                    <img src={project.gallery[0].src} alt={project.gallery[0].alt} loading="lazy" />
                    <span>{project.gallery[0].label}</span>
                  </a>
                  <div className="project-preview-rail">
                    {project.gallery.slice(1, 4).map((shot) => (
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
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-container" id="contact">
        <div className="contact-panel">
          <p className="eyebrow">06 / LET'S CONNECT</p>
          <h2>Have a good idea?<br /><span>Let's make it real.</span></h2>
          <p>
            Have a project in mind, need a developer on your team, or simply
            want to talk through an idea? I’d love to hear about it.
          </p>
          <a href="mailto:techlegend4life@gmail.com" className="button-primary">
            Tell me about your project <SpriteIcon name="arrow-up-right" size={18} />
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