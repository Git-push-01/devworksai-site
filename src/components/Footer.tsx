import { Link } from 'react-router-dom';
import { NAV_LINKS, SITE } from '../constants';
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
          <p className="mt-4 max-w-md text-sm text-ink-2">
            The pharma assistant is a demo only. Do not enter patient data, personal data, or confidential
            information. Verify its output with QA or Regulatory; it is not legal or regulatory advice.
          </p>
        </div>

        <div className={`${col} md:col-span-2`}>
          <p className="label mb-1">Practice</p>
          {NAV_LINKS.map((l) => (
            <Link key={l.to} to={l.to} className={link}>
              {l.label}
            </Link>
          ))}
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
