import { ArrowDown, ArrowUpRight, Code2, Database, Mail } from 'lucide-react';
import heroMark from './assets/hero.png';
import './Portfolio.css';

const projects = [
  { number: '01', title: 'SchooTry', description: 'AI-powered learning platform', stack: ['PHP', 'Laravel', 'Vue.js', 'MySQL'], repo: 'https://github.com/haleem-cyber/SchooTry-Backend' },
  { number: '02', title: 'Coop-Platform', status: 'In progress', description: 'A multi-tenant management platform designed for cooperative societies to manage members, branches, staff roles, loans, savings, shares, and approvals, with tenant-scoped access and configurable cooperative policies at its core.', stack: ['React', 'Spring Boot', 'MySQL'], repo: 'https://github.com/haleem-cyber/coop-frontend' },
 { number: '03', title: 'BankingSystem', description: 'Backend transaction engine',  stack: ['Core Java', 'JDBC', 'MySQL'], repo: 'https://github.com/haleem-cyber/BankingSystem' },
   { number: '04', title: 'BabyShopHub', description: 'Flutter-based mobile e-commerce application for purchasing essential baby products', stack: ['Java(Spring Boot) , MySQL , flutter' ], repo: 'https://github.com/TobiAdisa/BabyShopHub' },
  { number: '05', title: 'Campus-Coin', description: 'A modern student digital wallet and financial management platform', stack: ['React', 'Spring Boot' , 'MySQL'], repo: 'https://github.com/TobiAdisa/Campus-Coin-Front-End' },
];

const skillGroups = [
  { title: 'Languages', icon: Code2, skills: 'Java, PHP, JavaScript, Dart' },
  { title: 'Frameworks & data', icon: Database, skills: 'Laravel, React, Vue, Spring Boot, MySQL , Flutter' },
];

export default function Portfolio() {
  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Oladejo Haleem, home">OH<span>.</span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="mailto:oladejohaleem@gmail.com">Get in touch <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Software engineer · Full-stack & backend</p>
            <h1 id="hero-title">Oladejo<br /><span>Haleem</span></h1>
            <p className="hero-intro">I build useful digital experiences, from thoughtful interfaces to dependable backend systems.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDown size={16} aria-hidden="true" /></a>
              <a className="text-link" href="mailto:oladejohaleem@gmail.com"><Mail size={16} aria-hidden="true" /> Say hello</a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-grid" />
            <span className="visual-index">PORTFOLIO / 2026</span>
            <img src={heroMark} alt="" />
            <span className="visual-caption">Ideas into<br />working systems.</span>
          </div>
          <div className="hero-footer">
            <span>Based in Nigeria</span>
            <span>Available for opportunities <i /></span>
            <span>Scroll to explore <ArrowDown size={14} aria-hidden="true" /></span>
          </div>
        </section>

        <section className="work-section content-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div><p className="eyebrow">A few things I’ve built</p><h2 id="work-title">Selected work<span>.</span></h2></div>
            <a className="text-link github-link" href="https://github.com/haleem-cyber" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-copy"><h3>{project.title}{project.status && <span className="project-status">{project.status}</span>}</h3><p>{project.description}</p></div>
                <ul className="project-stack" aria-label={`${project.title} technologies`}>
                  {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <a className="project-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><ArrowUpRight size={19} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section content-section" id="about" aria-labelledby="about-title">
          <div className="about-heading"><p className="eyebrow">A little about me</p><h2 id="about-title">Curious by nature.<br /><span>Builder by practice.</span></h2></div>
          <div className="about-content">
            <p className="about-description">I’m a software engineer focused on backend and full-stack development. I enjoy making efficient APIs and intuitive interfaces, and I’m currently open to junior software engineering opportunities.</p>
            <div className="skills-grid">
              {skillGroups.map(({ title, icon: Icon, skills }) => (
                <div className="skill-group" key={title}><h3><Icon size={17} aria-hidden="true" /> {title}</h3><p>{skills}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div><p className="eyebrow">Have a project in mind?</p><h2 id="contact-title">Let’s make it<br />work.</h2></div>
          <a className="contact-email" href="mailto:oladejohaleem@gmail.com">oladejohaleem@gmail.com <ArrowUpRight size={20} aria-hidden="true" /></a>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 Oladejo Haleem</span>
        <span>Designed & built with care</span>
        <div className="footer-socials">
          <a href="https://github.com/haleem-cyber" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/oladejo-haleem-0259a0361" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}