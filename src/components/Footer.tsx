import { Link } from 'react-router-dom';
import { SITE } from '../constants';
import { Wordmark } from './Header';
import { Container } from './ui';

const col = 'flex flex-col gap-3 text-[0.9375rem]';
const link = 'text-ink-2 transition-colors hover:text-accent';

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-paper-2">
      <Container className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-6">
          <Wordmark className="text-5xl md:text-6xl" />
          <p className="mt-5 max-w-sm text-ink-2">{SITE.tagline}</p>
        </div>

        <div className={`${col} md:col-span-2`}>
          <p className="label mb-1">Practice</p>
          <Link to="/web" className={link}>
            Engineering
          </Link>
          <Link to="/pharma" className={link}>
            Pharma
          </Link>
          <Link to="/#approach" className={link}>
            Approach
          </Link>
        </div>

        <div className={`${col} md:col-span-2`}>
          <p className="label mb-1">Elsewhere</p>
          <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            LinkedIn
          </a>
          <a href={SITE.social.github} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub
          </a>
        </div>

        <div className={`${col} md:col-span-2`}>
          <p className="label mb-1">Contact</p>
          <a href={`mailto:${SITE.email}`} className={link}>
            {SITE.email}
          </a>
        </div>
      </Container>

      <div className="border-t border-rule">
        <Container className="flex flex-col gap-2 py-6 text-sm text-ink-2 sm:flex-row sm:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {SITE.name} LLC. All rights reserved.
          </span>
          <span className="font-mono text-xs">{SITE.domain}</span>
        </Container>
      </div>
    </footer>
  );
}
