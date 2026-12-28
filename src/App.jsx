import React from "react";
import profileImage from "./assets/profile.jpeg";

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  Code2,
  Database,
  MonitorSmartphone,
  Terminal,
  ExternalLink,
  Sparkles,
} from "lucide-react";

const profile = {
  name: "Shalu Kumari",
  role: "Aspiring Full Stack Developer",
  email: "shaluk8284@gmail.com",
  github: "https://github.com/shalukumari30",
  linkedin: "https://www.linkedin.com/in/shalu-kumari-8161613ba",
};

const skills = [
  {
    title: "Frontend",
    icon: MonitorSmartphone,
    items: ["HTML", "CSS", "JavaScript", "React.js", "EJS"],
  },
  {
    title: "Backend",
    icon: Code2,
    items: ["Node.js", "Express.js", "REST APIs", "Middleware"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["MongoDB", "SQL basics", "PostgreSQL"],
  },
  {
    title: "Tools",
    icon: Terminal,
    items: ["Git", "GitHub", "Bash Terminal", "VS Code"],
  },
  {
    title: "Core Concepts",
    icon: Code2,
    items: [
      "OOP Basics",
      "DSA Basics",
      "API Integration",
      "Problem Solving"]
   
  }
];

const projects = [
  {
    number: "01",
    name: "Journal App",
    type: "Personal productivity · Web app",
    description:
      "A simple journal application for writing and revisiting daily entries.",
    stack: ["JavaScript", "HTML", "CSS"],
    live: "https://shalukumari30.github.io/journal-app/",
    code: "https://github.com/shalukumari30",
  },
  {
    number: "02",
    name: "Lottery Game",
    type: "Interactive · React app",
    description:
      "A small React game that generates numbers and checks the result against a target sum.",
    stack: ["React", "JavaScript", "CSS"],
    live: "https://react-mu-sepia.vercel.app",
    code: "https://github.com/shalukumari30",
  },
  {
    number: "03",
    name: "Weather App",
    type: "API integration · Web app",
    description:
      "A weather application project built to practise fetching and displaying API data.",
    stack: ["React", "JavaScript", "API"],
    live: "https://weather-app-liard-beta-15.vercel.app",
    code: "https://github.com/shalukumari30",
  },
  {
    number: "04",
    name: "Airbnb-inspired Project",
    type: "Full-stack practice",
    description:
      "A listing-style project to practise building web pages and working with full-stack concepts.",
    stack: ["JavaScript", "Node.js", "Express", "MongoDB"],
    live: "",
    code: "https://github.com/shalukumari30",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">S.</span>
          <span>
            SHALU<span className="muted">KUMARI</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu size={21} />
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a className="nav-cta" href={`mailto:${profile.email}`}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> OPEN TO INTERNSHIP OPPORTUNITIES
            </div>
            <p className="hello">Hello, I'm</p>
            <h1>
              Shalu
              <br />
              <span>Kumari.</span>
            </h1>
            <h2>
              {profile.role}
              <span className="cursor">|</span>
            </h2>
            <p className="hero-text">
              I’m a BCA student who enjoys turning ideas into clean, responsive
              web experiences. I’m learning, building, and growing one project
              at a time.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a
                className="button button-ghost"
                href={`mailto:${profile.email}`}
              >
                Contact me <Mail size={16} />
              </a>
            </div>
            <div className="socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src={profileImage}
              alt="Shalu Kumari"
              className="profile-image"
            />
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="code-card">
              <div className="window-bar">
                <span />
                <span />
                <span />
                <small>developer.js</small>
              </div>
              <div className="code-content">
                <p>
                  <span className="code-purple">const</span> developer = {"{"}
                </p>
                <p className="indent">
                  <span className="code-blue">name</span>:{" "}
                  <span className="code-green">'Shalu'</span>,
                </p>
                <p className="indent">
                  <span className="code-blue">focus</span>:{" "}
                  <span className="code-green">'Full Stack'</span>,
                </p>
                <p className="indent">
                  <span className="code-blue">learning</span>: [
                </p>
                <p className="indent2">
                  <span className="code-green">'React'</span>,{" "}
                  <span className="code-green">'Node.js'</span>,
                </p>
                <p className="indent2">
                  <span className="code-green">'Databases'</span>
                </p>
                <p className="indent">],</p>
                <p className="indent">
                  <span className="code-blue">building</span>:{" "}
                  <span className="code-purple">true</span>
                </p>
                <p>{"}"};</p>
                <p className="code-comment">// always learning ✦</p>
              </div>
            </div>
            <div className="floating-tag tag-top">
              <Sparkles size={15} /> Creative problem solver
            </div>
            <div className="floating-tag tag-bottom">
              <span className="mini-pulse" /> Building my next project
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="about-grid">
            <h2>
              Curious mind.
              <br />
              <span>Builder's mindset.</span>
            </h2>
            <div className="about-copy">
              <p>
                I’m currently pursuing a Bachelor of Computer Applications (BCA)
                through IGNOU, with an expected graduation year of 2028.
                I have completed my 10th in 2023 & 12th in 2025 from uttar pradesh board.
              </p>
              <p> 
                I’m focused on strengthening my skills in the MERN stack and
                creating practical projects that solve everyday problems. I
                enjoy learning by doing, improving my code, and exploring how
                the web works behind the scenes.
              </p>
              <div className="about-facts">
                <div>
                  <strong>2028</strong>
                  <span>Expected graduation</span>
                </div>
                <div>
                  <strong>BCA</strong>
                  <span>IGNOU</span>
                </div>
                <div>
                  <strong>India</strong>
                  <span>Open to opportunities</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-kicker">02 / MY TOOLKIT</div>
          <div className="section-heading">
            <h2>
              Skills I'm <span>growing.</span>
            </h2>
            <p>Technologies I use and practise to bring web ideas to life.</p>
          </div>
          <div className="skill-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <article className="skill-card" key={title}>
                <div className="skill-icon">
                  <Icon size={21} />
                </div>
                <h3>{title}</h3>
                <div className="chips">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading">
            <h2>
              Things I've <span>built.</span>
            </h2>
            <p>A few projects from my learning journey. More coming soon.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number} / PROJECT</span>
                  <span className="project-symbol">
                    <Code2 size={19} />
                  </span>
                </div>
                <div className="project-body">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="chips">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
                <div className="project-links">
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live preview <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="coming-soon">Live link coming soon</span>
                  )}
                  <a href={project.code} target="_blank" rel="noreferrer">
                    GitHub <Github size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-kicker">04 / GET IN TOUCH</div>
          <div className="contact-panel">
            <div>
              <p className="eyebrow">HAVE AN OPPORTUNITY?</p>
              <h2>
                Let's build
                <br />
                <span>something good.</span>
              </h2>
              <p className="contact-text">
                I’m open to learning opportunities, collaborations, and suitable
                internships in web development.
              </p>
            </div>
            <div className="contact-actions">
              <a
                className="button button-primary"
                href={`mailto:${profile.email}`}
              >
                Say hello <ArrowUpRight size={17} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> Connect on LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> Explore GitHub
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={17} /> {profile.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">
          <span className="brand-mark">S.</span>
          <span>
            SHALU<span className="muted">KUMARI</span>
          </span>
        </a>
        <p>
          Designed & built with curiosity. © {new Date().getFullYear()} Shalu
          Kumari.
        </p>
        <a className="back-top" href="#home">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
