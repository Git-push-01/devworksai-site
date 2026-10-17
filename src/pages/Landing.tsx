import { Link } from 'react-router-dom';
import { SITE } from '../constants';
import './pages.css';

const paths = [
  {
    to: '/web',
    icon: '🛒',
    title: 'E-commerce & Web Development',
    desc: 'Fast, modern websites and storefronts, built and integrated with the tools your team already uses.',
  },
  {
    to: '/pharma',
    icon: '💊',
    title: 'AI Development for Pharma',
    desc: 'AI workflows for regulated teams, starting with pharmacovigilance and drug safety operations.',
  },
];

export default function Landing() {
  return (
    <main className="landing">
      <div className="landing-inner">
        <Link to="/" className="logo">
          <div className="logo-icon" />
          {SITE.name}
        </Link>
        <h1>
          What are you <span>looking for?</span>
        </h1>
        <p className="landing-sub">Choose the path that fits your needs.</p>

        <div className="landing-cards">
          {paths.map((p) => (
            <Link key={p.to} to={p.to} className="landing-card">
              <div className="landing-card-icon">{p.icon}</div>
              <h2>{p.title}</h2>
              <p>{p.desc}</p>
              <span className="landing-card-cta">
                Explore <span className="btn-arrow">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
