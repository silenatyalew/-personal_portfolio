import Navbar from "./Component/Navbar.jsx";
import {
  Code2,
  Smartphone,
  Cpu,
  Github,
  Linkedin,
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  Sparkles,
  ExternalLink,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";

import "./App.css";

const contactEmail = "your-email@example.com";
const currentYear = new Date().getFullYear();

const specialties = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Building responsive and modern websites with React, JavaScript, HTML, and CSS.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Android Development",
    description:
      "Developing mobile applications using Kotlin and Android Studio.",
    icon: Smartphone,
  },
  {
    number: "03",
    title: "Electronics & Embedded Systems",
    description:
      "Exploring electronics, hardware components, and embedded system development.",
    icon: Cpu,
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building modern web interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    icon: Code2,
  },
  {
    number: "02",
    title: "Mobile Development",
    description: "Creating Android applications.",
    skills: ["Kotlin", "Android Studio"],
    icon: Smartphone,
  },
  {
    number: "03",
    title: "Embedded Systems",
    description: "Working with electronics and hardware.",
    skills: ["Electronics", "Hardware", "Proteus"],
    icon: Cpu,
  },
  {
    number: "04",
    title: "Development Tools",
    description: "Tools for building and managing projects.",
    skills: ["Git", "GitHub", "VS Code"],
    icon: BriefcaseBusiness,
  },
];

const projects = [
  {
    number: "01",
    title: "DailyNews Website",
    category: "WEB DEVELOPMENT",
    description:
      "A news website designed to help users explore news from Ethiopia and around the world, with categories, search, and authentication features.",
    tags: ["React", "CSS", "API"],
    symbol: "DN",
    style: "news",
    link: "",
  },
  {
    number: "02",
    title: "Personal Portfolio",
    category: "WEB DEVELOPMENT",
    description:
      "A personal portfolio showcasing my skills, projects, interests, and experience in web, mobile, and embedded systems development.",
    tags: ["React", "JavaScript", "CSS"],
    symbol: "P",
    style: "portfolio",
    link: "",
  },
  {
    number: "03",
    title: "Android Application",
    category: "MOBILE DEVELOPMENT",
    description:
      "An Android application project focused on building useful mobile experiences with Kotlin and Android Studio.",
    tags: ["Kotlin", "Android Studio"],
    symbol: "A",
    style: "android",
    link: "",
  },
  {
    number: "04",
    title: "Embedded Systems Project",
    category: "ELECTRONICS & HARDWARE",
    description:
      "An exploration of electronic components, circuit simulation, and embedded hardware development using Proteus.",
    tags: ["Electronics", "Proteus", "Hardware"],
    symbol: "ES",
    style: "embedded",
    link: "",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <Sparkles size={15} />
        {eyebrow}
      </span>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}

function HeroSection() {
  return (
    <section className="hero section-container" id="home">
      <div className="hero-content">
        <span className="hero-badge">
          <span className="status-dot" />
          Welcome to my portfolio
        </span>

        <p className="hero-intro">HELLO, WORLD! I'M</p>

        <h1>
          Silenat
          <br />
          <span>Yalew.</span>
        </h1>

        <h2 className="hero-role">
          Developer <span>&</span> Creative Problem Solver
        </h2>

        <p className="hero-description">
          I’m a developer interested in building useful, modern experiences
          across the web, mobile, and embedded systems. I enjoy learning new
          technologies and turning ideas into practical projects.
        </p>

        <div className="hero-specialties">
          <span>
            <Code2 size={16} /> Web
          </span>
          <span>
            <Smartphone size={16} /> Android
          </span>
          <span>
            <Cpu size={16} /> Embedded
          </span>
        </div>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore My Work
            <ArrowUpRight size={18} />
          </a>

          <a className="button button-secondary" href="#contact">
            Contact Me
            <Mail size={17} />
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={19} />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={19} />
          </a>

          <a href={`mailto:${contactEmail}`} aria-label="Email">
            <Mail size={19} />
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-glow" />

        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />

        <div className="hero-portrait">
          <div className="portrait-top">
            <span className="portrait-dot" />
            <span className="portrait-dot" />
            <span className="portrait-dot" />
            <span className="portrait-label">PORTFOLIO / 2026</span>
          </div>

          <div className="portrait-image-wrap">
            <img
              src="/profile.jpg"
              alt="Portrait of Silenat Yalew"
              className="portrait-image"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            <div className="portrait-placeholder">
              <span>SY</span>
              <p>Developer & Creator</p>
            </div>
          </div>

          <div className="portrait-bottom">
            <div>
              <span className="portrait-small-label">BUILDING WITH</span>
              <strong>Curiosity & Code</strong>
            </div>

            <span className="portrait-symbol">
              <Code2 size={23} />
            </span>
          </div>
        </div>

        <div className="floating-card floating-card-top">
          <span className="floating-icon purple">
            <Code2 size={19} />
          </span>
          <div>
            <strong>Web Developer</strong>
            <span>React · JavaScript</span>
          </div>
        </div>

        <div className="floating-card floating-card-bottom">
          <span className="floating-icon blue">
            <Cpu size={19} />
          </span>
          <div>
            <strong>Always Learning</strong>
            <span>Software + Hardware</span>
          </div>
        </div>

        <div className="visual-decoration decoration-one">{"{"}</div>
        <div className="visual-decoration decoration-two">{"}"}</div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span />
        Scroll to explore
      </a>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section section-container" id="about">
      <SectionHeading
        eyebrow="GET TO KNOW ME"
        title="About Me"
        description="A little about who I am, what I do, and what I'm passionate about."
      />

      <div className="about-layout">
        <div className="about-copy">
          <span className="about-kicker">MY STORY</span>

          <h3>
            Turning ideas into
            <span> meaningful digital experiences.</span>
          </h3>

          <p>
            Hello! I'm Silenat Yalew, a developer passionate about technology
            and problem-solving. My interests span web development, Android
            application development, and electronics and embedded systems.
          </p>

          <p>
            I enjoy learning by building projects, exploring new tools, and
            improving my skills step by step. My goal is to create useful,
            accessible, and reliable digital experiences.
          </p>

          <div className="about-facts">
            <div className="about-fact">
              <span className="fact-icon">
                <GraduationCap size={20} />
              </span>
              <div>
                <strong>Continuous Learning</strong>
                <span>Growing my technical skills</span>
              </div>
            </div>

            <div className="about-fact">
              <span className="fact-icon">
                <Code2 size={20} />
              </span>
              <div>
                <strong>Project-Based Practice</strong>
                <span>Learning through development</span>
              </div>
            </div>
          </div>
        </div>

        <div className="specialty-panel">
          <div className="panel-heading">
            <span>WHAT I DO</span>
            <span className="panel-indicator">03 FIELDS</span>
          </div>

          <div className="specialty-list">
            {specialties.map((specialty) => {
              const Icon = specialty.icon;

              return (
                <article className="specialty-card" key={specialty.number}>
                  <span className="specialty-number">
                    {specialty.number}
                  </span>

                  <div className="specialty-copy">
                    <h3>{specialty.title}</h3>
                    <p>{specialty.description}</p>
                  </div>

                  <span className="specialty-icon" aria-hidden="true">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="section section-container" id="skills">
      <SectionHeading
        eyebrow="MY TOOLKIT"
        title="Skills & Technologies"
        description="Technologies I'm learning and using to bring ideas to life."
      />

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <article className="skill-card" key={group.number}>
              <div className="skill-card-top">
                <span className="skill-icon">
                  <Icon size={24} />
                </span>
                <span className="skill-number">{group.number}</span>
              </div>

              <h3>{group.title}</h3>
              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <div className="learning-note">
        <span className="learning-note-icon">
          <Sparkles size={20} />
        </span>
        <p>
          <strong>Always learning.</strong> I'm continuously exploring new
          technologies and looking for opportunities to improve my skills.
        </p>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section section-container" id="projects">
      <SectionHeading
        eyebrow="SELECTED WORK"
        title="Featured Projects"
        description="A selection of projects that reflect my interests and learning journey."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className={`project-art project-art-${project.style}`}>
              <div className="project-art-top">
                <span>{project.category}</span>
                <span>{project.number}</span>
              </div>

              <div className="project-art-symbol">{project.symbol}</div>

              <div className="project-art-decoration decoration-a" />
              <div className="project-art-decoration decoration-b" />

              <div className="project-art-bottom">
                <span>PROJECT / {project.number}</span>
                <Code2 size={19} />
              </div>
            </div>

            <div className="project-content">
              <div className="project-title-row">
                <h3>{project.title}</h3>

                {project.link ? (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title}`}
                  >
                    <ArrowUpRight size={19} />
                  </a>
                ) : (
                  <span
                    className="project-link project-link-disabled"
                    aria-label="Project link not added yet"
                  >
                    <ArrowUpRight size={19} />
                  </span>
                )}
              </div>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="projects-note">
        More projects and improvements are coming as I continue learning.
      </p>
    </section>
  );
}

function ContactSection() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");

    const mailtoUrl =
      `mailto:${contactEmail}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section className="section section-container" id="contact">
      <SectionHeading
        eyebrow="LET'S CONNECT"
        title="Have a project in mind?"
        description="Have a question, an idea, or an opportunity? I'd love to hear from you."
      />

      <div className="contact-layout">
        <div className="contact-copy">
          <span className="contact-kicker">GET IN TOUCH</span>

          <h3>
            Let's build
            <span> something great.</span>
          </h3>

          <p>
            Whether you want to discuss a project, share an idea, or connect
            about technology, feel free to reach out.
          </p>

          <a className="contact-email" href={`mailto:${contactEmail}`}>
            <span className="contact-email-icon">
              <Mail size={21} />
            </span>

            <span className="contact-email-text">
              <small>EMAIL ME AT</small>
              <strong>{contactEmail}</strong>
            </span>

            <ArrowUpRight size={19} />
          </a>

          <div className="contact-location">
            <MapPin size={18} />
            <span>Based in Ethiopia</span>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span>01 / SEND A MESSAGE</span>
            <span className="form-status">
              <span className="status-dot" />
              Open to connections
            </span>
          </div>

          <div className="form-row">
            <label>
              Your name
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />
            </label>

            <label>
              Your email
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </label>
          </div>

          <label>
            Subject
            <input
              type="text"
              name="subject"
              placeholder="What would you like to discuss?"
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message here..."
              required
            />
          </label>

          <button className="button button-primary form-submit" type="submit">
            Send Message
            <Send size={17} />
          </button>

          <p className="form-note">
            This form opens your default email application to send the message.
          </p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner section-container">
        <a className="footer-logo" href="#home">
          <span className="logo-mark">S</span>
          <span>Silenat<span className="logo-period">.</span></span>
        </a>

        <p>
          Designed & built with care.
          <span> © {currentYear} Silenat Yalew.</span>
        </p>

        <a className="back-to-top" href="#home">
          Back to top <ArrowUpRight size={16} />
        </a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

export default App;