import { Link } from 'react-router-dom';
import PharmaChat from '../components/PharmaChat';
import { SITE } from '../constants';
import './pages.css';

// PLACEHOLDER COPY — to be replaced in the messaging pass.
const steps = [
  {
    title: 'Case intake',
    desc: 'PLACEHOLDER: Extract and structure adverse event reports from emails, PDFs, and forms.',
  },
  {
    title: 'Triage & coding',
    desc: 'PLACEHOLDER: Suggest seriousness, causality, and MedDRA terms for human review.',
  },
  {
    title: 'Narratives & reporting',
    desc: 'PLACEHOLDER: Draft case narratives and regulatory submissions with a full audit trail.',
  },
];

export default function Pharma() {
  return (
    <>
      <nav className="scrolled">
        <div className="nav-inner">
          <Link to="/" className="logo">
            <div className="logo-icon" />
            {SITE.name}
          </Link>
          <ul className="nav-links">
            <li>
              <Link to="/web">Web Development</Link>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="nav-cta-btn">
                👋 Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-badge">AI for Pharma</div>
            <h1>
              AI workflows for <span>pharmacovigilance</span>
            </h1>
            <p className="hero-sub">
              PLACEHOLDER: Faster, more consistent drug safety operations with
              AI that keeps people in the loop.
            </p>
            <div className="hero-actions">
              <a href={`mailto:${SITE.email}`} className="btn btn-primary">
                Get in touch <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="pharma-steps">
          <div className="container">
            <div className="section-header-centered">
              <div className="section-eyebrow">Workflow</div>
              <h2 className="section-heading">Where AI fits in</h2>
            </div>
            <div className="pharma-grid">
              {steps.map((s, i) => (
                <div key={s.title} className="pharma-card">
                  <div className="pharma-num">{i + 1}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pharma-demo">
          <div className="container">
            <div className="section-header-centered">
              <div className="section-eyebrow">Live demo</div>
              <h2 className="section-heading">Inspection readiness assistant</h2>
              <p className="hero-sub">
                Ask whether a process is required by FDA or ICH pharmacovigilance rules. Answers cite the source and
                include a suggested response for the inspector.
              </p>
            </div>
            <PharmaChat />
          </div>
        </section>
      </main>

      <footer className="pharma-footer">
        <div className="footer-inner">
          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} {SITE.name} LLC. All rights
              reserved.
            </span>
            <div className="footer-social">
              <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={SITE.social.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
