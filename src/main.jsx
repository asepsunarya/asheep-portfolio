import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ExternalLink, Mail, MapPin, Sparkles } from 'lucide-react';
import './styles.css';

const projects = [
  {
    title: 'Tepira',
    description: 'Personal finance tracker for expenses, goals, salaries, bonuses, and monthly balance planning.',
    tags: ['Finance', 'Dashboard', 'Automation'],
  },
  {
    title: 'Daily Progress Lab',
    description: 'A focused workspace for tracking progress, experiments, and achievement loops over time.',
    tags: ['Productivity', 'Tracking', 'UX'],
  },
  {
    title: 'Jeoparty',
    description: 'Interactive quiz-party experience designed for fast play, clear scoring, and lively sessions.',
    tags: ['Game', 'React', 'Realtime'],
  },
];

const skills = ['Frontend Engineering', 'Product Thinking', 'Automation', 'UI Design', 'Finance Tools', 'Rapid Prototyping'];

function App() {
  return (
    <main>
      <section className="hero section">
        <nav className="nav">
          <a className="brand" href="#top" aria-label="Asep Sunarya home">
            <span>AS</span>
          </a>
          <div className="navLinks">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="heroGrid" id="top">
          <div className="heroCopy">
            <div className="eyebrow"><Sparkles size={16} /> Portfolio 2026</div>
            <h1>Building thoughtful digital products with clean execution.</h1>
            <p>
              Hi, I’m <strong>Asep Sunarya</strong> — I create practical, polished web experiences that turn ideas into useful tools.
            </p>
            <div className="actions">
              <a className="button primary" href="#work">See projects <ArrowUpRight size={18} /></a>
              <a className="button secondary" href="mailto:hello@example.com">Contact me</a>
            </div>
          </div>

          <aside className="profileCard" aria-label="Profile summary">
            <div className="avatar">A</div>
            <h2>Asep Sunarya</h2>
            <p>Product-minded builder</p>
            <div className="meta"><MapPin size={16} /> Indonesia</div>
          </aside>
        </div>
      </section>

      <section className="section stats" aria-label="Highlights">
        <div><strong>3+</strong><span>Featured projects</span></div>
        <div><strong>Fast</strong><span>Idea to prototype</span></div>
        <div><strong>Clean</strong><span>Responsive design</span></div>
      </section>

      <section className="section" id="work">
        <div className="sectionHeader">
          <p className="eyebrow">Selected work</p>
          <h2>Projects with purpose.</h2>
        </div>
        <div className="projects">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              <div className="projectTop">
                <h3>{project.title}</h3>
                <ArrowUpRight size={20} />
              </div>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section about" id="about">
        <div>
          <p className="eyebrow">About</p>
          <h2>Small details, big polish.</h2>
        </div>
        <p>
          I like products that feel simple, useful, and quietly beautiful. This portfolio is set up to evolve: swap in real case studies, links, testimonials, and screenshots whenever ready.
        </p>
      </section>

      <section className="section skills" aria-label="Skills">
        {skills.map((skill) => <span key={skill}>{skill}</span>)}
      </section>

      <footer className="section footer" id="contact">
        <div>
          <p className="eyebrow">Let’s connect</p>
          <h2>Have an idea worth building?</h2>
        </div>
        <div className="footerLinks">
          <a href="mailto:hello@example.com"><Mail size={18} /> Email</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer"><ExternalLink size={18} /> GitHub</a>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
