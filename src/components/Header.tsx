import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE } from '../constants';
import { cn } from '../lib/cn';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';
import { Container } from './ui';

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('display inline-flex items-center gap-[0.4em] text-[1.5rem]', className)}>
      <Logo className="size-[2.1em]" />
      <span className="inline-flex items-baseline gap-1.5">
        DevWorks
        <span className="font-mono text-[0.55em] font-medium tracking-wider text-accent">AI</span>
      </span>
    </span>
  );
}

const links = [
  { to: '/web', label: 'Engineering' },
  { to: '/pharma', label: 'Pharma' },
  { to: '/#approach', label: 'Approach' },
];

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-[0.9375rem] transition-colors hover:text-ink',
      isActive ? 'text-ink' : 'text-ink-2',
    );

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between">
        <Link to="/" aria-label={`${SITE.name} home`}>
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <ThemeToggle />
          <Link
            to={{ pathname, hash: '#contact' }}
            className="border border-ink px-5 py-2.5 text-[0.9375rem] font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 place-items-center"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </Container>

      {open && (
        <nav aria-label="Mobile" className="border-t border-rule bg-paper md:hidden">
          <Container className="flex flex-col py-4">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={close} className="display border-b border-rule py-4 text-3xl">
                {l.label}
              </Link>
            ))}
            <Link to={{ pathname, hash: '#contact' }} onClick={close} className="display py-4 text-3xl text-accent">
              Contact
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
}
