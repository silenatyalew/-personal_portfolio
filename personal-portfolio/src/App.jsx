import { useState } from "react";
import Navbar from "./Component/Navbar.jsx";
import HeroScene from "./Component/HeroScene.jsx";
import ProjectScene from "./Component/ProjectScene.jsx";
import SkillsScene from "./Component/SkillsScene.jsx";
import profilePhoto from "./assets/photo_3.jpg";

import { ArrowUpRight, ExternalLink, FileText, GitBranch, Mail } from "lucide-react";
import "./App.css";
import "./Component/HeroScene.css";

const contactEmail = "silenatyalew@gmail.com";

function gmailComposeUrl(subject = "", body = "") {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: contactEmail, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function GithubIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
}

function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM4 9h4v12H4zm6 0h3.8v1.64h.06A4.17 4.17 0 0 1 17.6 8.5c4.05 0 4.8 2.66 4.8 6.12V21h-4v-5.66c0-1.35-.03-3.09-1.88-3.09-1.88 0-2.17 1.47-2.17 2.99V21h-4zM4 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" /></svg>;
}
const skills = [
  { name: "HTML", logo: "html" },
  { name: "CSS", logo: "css" },
  { name: "JavaScript", logo: "javascript" },
  { name: "React", logo: "react" },
  { name: "Kotlin", logo: "kotlin" },
  { name: "Android Studio", logo: "android" },
  { name: "Electronics", logo: "electronics" },
  { name: "Hardware", logo: "hardware" },
  { name: "Proteus", logo: "proteus" },
  { name: "Git", logo: "git" },
  { name: "GitHub", logo: "github" },
  { name: "VS Code", logo: "vscode" },
];

function SkillLogo({ type }) {
  if (type === "react") return <svg viewBox="0 0 100 100"><g fill="none" stroke="#61dafb" strokeWidth="4"><ellipse cx="50" cy="50" rx="42" ry="16" /><ellipse cx="50" cy="50" rx="42" ry="16" transform="rotate(60 50 50)" /><ellipse cx="50" cy="50" rx="42" ry="16" transform="rotate(120 50 50)" /></g><circle cx="50" cy="50" r="6" fill="#61dafb" /></svg>;
  if (type === "html" || type === "css") return <svg viewBox="0 0 100 100"><path fill={type === "html" ? "#e34f26" : "#1572b6"} d="M16 8h68l-6 74-28 10-28-10z" /><text x="50" y="66" textAnchor="middle" fill="white" fontSize="48" fontWeight="700">{type === "html" ? "5" : "3"}</text></svg>;
  if (type === "javascript") return <span className="brand-js">JS</span>;
  if (type === "kotlin") return <span className="brand-kotlin">K</span>;
  if (type === "android") return <img src="/skill-mobile.svg" alt="" />;
  if (type === "electronics") return <svg viewBox="0 0 100 100"><rect x="29" y="29" width="42" height="42" rx="7" fill="#112240" stroke="#34d399" strokeWidth="5" /><path d="M39 42h22M39 50h22M39 58h14M39 13v16m11-16v16m11-16v16m-22 42v16m11-16v16m11-16v16M13 39h16m-16 11h16m-16 11h16m42-22h16m-16 11h16m-16 11h16" stroke="#34d399" strokeWidth="4" strokeLinecap="round" /></svg>;
  if (type === "hardware") return <svg viewBox="0 0 100 100"><path d="M19 28h62v44H19z" fill="#112240" stroke="#60a5fa" strokeWidth="5" /><path d="M29 40h42M29 50h42M29 60h28M29 15v13m14-13v13m14-13v13m14-13v13M29 72v13m14-13v13m14-13v13m14-13v13" stroke="#c4b5fd" strokeWidth="4" strokeLinecap="round" /></svg>;
  if (type === "proteus") return <span className="brand-proteus">P</span>;
  if (type === "git") return <img src="/skill-tools.svg" alt="" />;
  if (type === "github") return <GithubIcon />;
  return <svg viewBox="0 0 100 100"><path d="m60 15-45 35 45 35 12-13-34-22 34-22zM70 20l-9 8 20 22-20 22 9 8 27-30z" fill="#38a7f2" /></svg>;
}
const projects = [
  {
    number: "01",
    style: "news",
    title: "DailyNews Website",
    description: "A news website designed to help users explore news from Ethiopia and around the world, with categories, search, and authentication features.",
    tags: ["React", "CSS", "API"],
  },
  {
    number: "02",
    style: "mobile",
    title: "Library Management System",
    description: "An Android application project focused on building useful mobile experiences with Kotlin and Android Studio.",
    tags: ["Kotlin", "Android Studio"],
    status: "in-progress",
    progress: 45,
  },
];

function Hero() {
  return (
    <section className="hero section-container" id="home" style={{ position: "relative", overflow: "hidden", isolation: "isolate" }}>
      <div className="hero-canvas-wrap"><HeroScene /></div>
      <div className="hero-copy" style={{ position: "relative", zIndex: 1 }}>
        <p className="hero-kicker">HELLO, WORLD! I'M</p>
        <h1>Silenat<br />Yalew.</h1>
        <h2>Developer &amp;<br />Creative Problem Solver</h2>
        <p className="hero-description">
          I am a developer interested in building useful, modern experiences across the web, mobile, and embedded systems. I enjoy learning new technologies and turning ideas into practical projects.
        </p>
        <div className="hero-actions">
          <a className="outline-button" href="#projects">Check out my work <ArrowUpRight size={20} /></a>
          <a className="social-link" href="https://github.com/" aria-label="GitHub" target="_blank" rel="noreferrer"><GitBranch /></a>
          <a className="social-link" href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span></a>
          <a className="social-link" href={gmailComposeUrl()} aria-label="Email"><Mail /></a>
        </div>
      </div>
      <div className="hero-photo-frame" style={{ position: "relative", zIndex: 1 }}><img src={profilePhoto} alt="Portrait of Silenat Yalew" /></div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-container skills-section" id="skills">
      <div className="hero-canvas-wrap"><SkillsScene /></div>
      <div className="section-heading" style={{ position: "relative", zIndex: 1 }}><h2>My Technical Stack</h2><span className="heading-rule" /></div>
      <div className="skills-grid" style={{ position: "relative", zIndex: 1 }}>
        {skills.map((skill) => <article className="skill-card" key={skill.name}>
          <span className={`skill-mark skill-mark-${skill.logo}`} aria-hidden="true"><SkillLogo type={skill.logo} /></span>
          <h3>{skill.name}</h3>
        </article>)}
      </div>
    </section>
  );
}

function Projects() {
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <section className="section section-container" id="projects">
      <div className="section-heading">
        <p className="section-eyebrow">03 — SELECTED EXPLORATIONS</p>
        <h2>Featured<span className="text-muted"> Projects.</span></h2>
        <span className="heading-rule" />
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article
            className="project-card"
            key={project.title}
            onMouseEnter={() => setHoveredProject(project.number)}
            onMouseLeave={(e) => {
              setHoveredProject(null);
              e.currentTarget.style.transform = '';
            }}
            onMouseMove={(e) => {
              const card = e.currentTarget;
              const rect = card.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const rotY = ((x / rect.width) - 0.5) * 20;
              const rotX = (0.5 - (y / rect.height)) * 20;
              card.style.setProperty('--rotX', `${rotX}deg`);
              card.style.setProperty('--rotY', `${rotY}deg`);
              card.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.04,1.04,1.04)`;
            }}
          >
            <div className="project-art">
              <span className="project-art-number">{project.number}</span>
              <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <ProjectScene style={project.style} isHovered={hoveredProject === project.number} />
              </div>
              <span className="project-art-caption">A STUDY IN MAKING</span>
            </div>
            <div className="project-title-row"><h3>{project.title}</h3><div className="project-links"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label={`Source for ${project.title}`}><GitBranch /></a><a href="#projects" aria-label={`Details for ${project.title}`}><ExternalLink /></a></div></div>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              {project.status === "in-progress" && (
                <span className="tag-in-progress">🚧 In Progress</span>
              )}
            </div>
            {project.status === "in-progress" && (
              <div className="project-progress">
                <div className="project-progress-header">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="project-progress-track" role="progressbar" aria-valuenow={project.progress} aria-valuemin="0" aria-valuemax="100">
                  <div className="project-progress-fill" style={{ width: `${project.progress}%` }} />
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");
    window.location.href = gmailComposeUrl(subject, body);
  };

  return (
    <section className="contact-section" id="contact">
      <h2>Get In Touch</h2>
      <p className="contact-description">Whether you want to discuss a project, share an idea, or connect about technology, feel free to reach out.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Your name<input type="text" name="name" placeholder="Your name" required /></label>
          <label>Your email<input type="email" name="email" placeholder="you@example.com" required /></label>
        </div>
        <label>Subject<input type="text" name="subject" placeholder="What would you like to discuss?" required /></label>
        <label>Message<textarea name="message" rows="5" placeholder="Write your message here..." required /></label>
        <button className="outline-button form-submit" type="submit"><Mail size={19} /> Send Message</button>
        <p className="form-note">This form opens your email app with your message ready to send.</p>
      </form>
      <div className="contact-actions">
        <a className="outline-button" href={gmailComposeUrl()}><Mail size={19} /> Say Hello</a>
        <a className="outline-button" href={`${import.meta.env.BASE_URL}Silenat-Yalew-CV.pdf`} download="Silenat-Yalew-CV.pdf"><FileText size={19} /> Download CV</a>
      </div>
      <div className="contact-socials" aria-label="Social media links">
        <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
      </div>
      <footer className="footer">Designed &amp; Built by Silenat Yalew</footer>
    </section>
  );
}
export default function App() {
  return <><Navbar /><main><Hero /><Skills /><Projects /><Contact /></main></>;
}

