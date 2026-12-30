import { ArrowDown, ArrowUpRight, Code2, Database, Mail } from 'lucide-react';
import heroMark from './assets/hero.png';
import './Portfolio.css';

const projects = [
  {
    number: '01',
    title: 'SchooTry',
    description: 'AI-powered learning platform',
    stack: ['PHP', 'Laravel', 'Vue.js', 'MySQL'],
    repo: 'https://github.com/haleem-cyber/SchooTry-Backend',
    caseStudy: {
      problem: 'Create a focused learning platform that helps users access and manage educational content through an intuitive web experience.',
      role: 'Full-stack intern, contributing across Laravel-backed features and the Vue.js interface.',
      approach: 'Built around PHP and Laravel APIs with a Vue.js frontend and MySQL persistence.',
      features: ['Learning content workflows', 'Backend API integration', 'Responsive web interface'],
      challenge: 'Connecting backend workflows with a clear, maintainable interface while learning the existing application structure.'
    }
  },
  {
    number: '02',
    title: 'Coop-Platform',
    status: 'In progress',
    description: 'A multi-tenant management platform designed for cooperative societies to manage members, branches, staff roles, loans, savings, shares, and approvals, with tenant-scoped access and configurable cooperative policies at its core.',
    stack: ['React', 'Spring Boot', 'MySQL'],
    repo: 'https://github.com/haleem-cyber/coop-frontend',
    caseStudy: {
      problem: 'Give cooperative societies one tenant-scoped system for managing members, branches, staff permissions, savings, shares, loans, and approval workflows.',
      role: 'Full-stack developer responsible for shaping the React interface and supporting application workflows.',
      approach: 'Using React for the user interface, Spring Boot for the backend domain and API layer, and MySQL for structured data.',
      features: ['Tenant-scoped member management', 'Branch and staff access controls', 'Savings, shares, and loan workflows', 'Approval and cooperative policy configuration'],
      challenge: 'Designing consistent role and tenant boundaries so that organization-specific data and configurable policies remain isolated.'
    }
  },
 {
    number: '03',
    title: 'BankingSystem',
    description: 'Backend transaction engine',
    stack: ['Core Java', 'JDBC', 'MySQL'],
    repo: 'https://github.com/haleem-cyber/BankingSystem',
    caseStudy: {
      problem: 'Provide core banking operations through a structured backend transaction system.',
      role: 'Developer responsible for backend logic and data persistence.',
      approach: 'Built transaction-focused Java logic with JDBC database access and MySQL persistence.',
      features: ['Account transactions', 'Database-backed records', 'Java business logic'],
      challenge: 'Keeping financial operations consistent while coordinating application logic with database records.'
    }
  },
   {
    number: '04',
    title: 'BabyShopHub',
    description: 'Flutter-based mobile e-commerce application for purchasing essential baby products',
    stack: ['Java(Spring Boot)', 'MySQL', 'Flutter'],
    repo: 'https://github.com/TobiAdisa/BabyShopHub',
    caseStudy: {
      problem: 'Create a convenient mobile shopping experience for essential baby products.',
      role: 'Developer working across the Flutter client and Spring Boot-backed application.',
      approach: 'Combined a Flutter mobile interface with Spring Boot services and MySQL data storage.',
      features: ['Product catalogue', 'Mobile shopping interface', 'Backend product and transaction services'],
      challenge: 'Aligning the mobile interface with reliable backend services and consistent product data.'
    }
  },
  {
    number: '05',
    title: 'Campus-Coin',
    description: 'A modern student digital wallet and financial management platform',
    stack: ['React', 'Spring Boot', 'MySQL'],
    repo: 'https://github.com/TobiAdisa/Campus-Coin-Front-End',
    caseStudy: {
      problem: 'Help students manage digital wallet activity and everyday campus finances from a clear web interface.',
      role: 'Developer responsible for building the React frontend and integrating it with Spring Boot services.',
      approach: 'Used React for the interface, Spring Boot for application APIs, and MySQL for financial records.',
      features: ['Student wallet interface', 'Financial activity workflows', 'Backend API integration'],
      challenge: 'Presenting financial information clearly while keeping frontend flows consistent with backend transaction behavior.'
    }
  },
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
          <a href="#experience">Experience</a>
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
                {project.caseStudy ? (
                  <details className="project-details">
                    <summary>View case study <ArrowUpRight size={14} aria-hidden="true" /></summary>
                    <div className="case-study-grid">
                      <div><h4>Problem</h4><p>{project.caseStudy.problem}</p></div>
                      <div><h4>My role</h4><p>{project.caseStudy.role}</p></div>
                      <div><h4>Approach</h4><p>{project.caseStudy.approach}</p></div>
                      <div><h4>Key features</h4><ul>{project.caseStudy.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
                      <div className="case-study-challenge"><h4>Challenge</h4><p>{project.caseStudy.challenge}</p></div>
                      <a className="case-study-link" href={project.repo} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={14} aria-hidden="true" /></a>
                    </div>
                  </details>
                ) : (
                  <a className="project-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><ArrowUpRight size={19} aria-hidden="true" /></a>
                )}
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

        <section className="experience-section content-section" id="experience" aria-labelledby="experience-title">
          <div className="experience-heading">
            <p className="eyebrow">Education & experience</p>
            <h2 id="experience-title">The work behind<br /><span>the portfolio.</span></h2>
          </div>

          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-meta"><span>Education</span><span>Two-year program</span></div>
              <h3>Aptech Computer Education, Nigeria</h3>
              <p>Advanced Diploma in Software Engineering track, with hands-on study in software development and practical computing.</p>
              <ul className="credential-list" aria-label="Aptech credentials">
               <li>CPISM</li>
              <li>DISM</li>
                <li>ADSE</li>
              </ul>
            </article>

            <article className="timeline-item">
              <div className="timeline-meta"><span>Internship</span><span>6 months</span></div>
              <h3>Frontend Developer · Tech Maestro</h3>
              <p>Contributed to a fintech application using KonyJS and Visualizer, building application interfaces and collaborating within a development team.</p>
              <ul className="tech-list" aria-label="Tech Maestro technologies"><li>KonyJS</li><li>Visualizer</li><li>Fintech</li></ul>
            </article>

            <article className="timeline-item">
              <div className="timeline-meta"><span>Internship</span><span>3 months</span></div>
              <h3>Full-Stack Developer · SchooTry</h3>
              <p>Worked across frontend and backend features using PHP and Laravel, contributing to a school management system platform.</p>
              <ul className="tech-list" aria-label="SchooTry internship technologies"><li>PHP</li><li>Laravel</li><li>Full-stack</li></ul>
            </article>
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