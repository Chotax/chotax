import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Globe,
  Layers3,
  Mail,
  Menu,
  Sparkles,
  Terminal,
  X,
  BrainCircuit,
} from "lucide-react";
import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "Dramaxhub",
    category: "Entertainment Ecosystem",
    description:
      "A digital entertainment ecosystem involving web experiences, streaming functionality and connected platforms.",
    tags: ["React", "JavaScript", "Backend", "UI/UX"],
    status: "Featured project",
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
  { name: "HTML & CSS", level: "Frontend", icon: Code2 },
  { name: "JavaScript", level: "Programming", icon: Terminal },
  { name: "React", level: "Frontend", icon: Layers3 },
  { name: "Python", level: "Programming", icon: BrainCircuit },
  { name: "SQL", level: "Databases", icon: Globe },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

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
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Skills", "Projects", "Contact"].map((item) => (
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
            GitHub <ArrowUpRight size={15} />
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
            I'm <strong>CHOTAX</strong> — a software developer focused on
            engineering meaningful digital experiences, solving problems
            and exploring what's possible with technology.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore my work <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="button-secondary">
              Let's connect
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/chotax" target="_blank" rel="noreferrer">
              <Code2 size={19} /> GitHub
            </a>
            <a href="mailto:techlegend4life@gmail.com">
              <Mail size={19} /> Email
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
            <Sparkles size={15} /> INNOVATION
          </div>
          <div className="floating-label label-bottom">
            <Code2 size={15} /> ENGINEERING
          </div>
        </div>

        <a className="scroll-indicator" href="#about">
          <ArrowDown size={16} /> SCROLL TO EXPLORE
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
              Get in touch <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="skills section-container" id="skills">
        <div className="section-heading">
          <p className="eyebrow">02 / CAPABILITIES</p>
          <h2>My technical toolkit.</h2>
          <p className="section-subtitle">
            Technologies I work with and continue developing my expertise in.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <article className="skill-card" key={skill.name}>
                <div className="skill-icon"><Icon size={23} /></div>
                <div>
                  <h3>{skill.name}</h3>
                  <p>{skill.level}</p>
                </div>
                <ArrowUpRight className="skill-arrow" size={18} />
              </article>
            );
          })}
        </div>
      </section>

      <section className="projects section-container" id="projects">
        <div className="section-heading project-heading">
          <div>
            <p className="eyebrow">03 / SELECTED WORK</p>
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
            All repositories <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <ArrowUpRight size={19} />
              </div>
              <span className="project-status">{project.status}</span>
              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-container" id="contact">
        <div className="contact-panel">
          <p className="eyebrow">04 / LET'S CONNECT</p>
          <h2>Have an idea?<br /><span>Let's build it.</span></h2>
          <p>
            Interested in collaboration, engineering opportunities or
            building something meaningful? Let's start a conversation.
          </p>
          <a href="mailto:techlegend4life@gmail.com" className="button-primary">
            Contact CHOTAX <Mail size={18} />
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
            <Code2 size={18} />
          </a>
          <a href="mailto:techlegend4life@gmail.com">
            <Mail size={18} />
          </a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} CHOTAX. All rights reserved.</span>
      </footer>
    </main>
  );
}

export default App;