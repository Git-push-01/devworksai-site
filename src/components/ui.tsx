import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buttonClass, type ButtonVariant } from '../lib/button';
import { cn } from '../lib/cn';

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-[1240px] px-6 md:px-10', className)} {...props} />;
}

// One observer shared by every Reveal; each element is unobserved after it first appears.
const onReveal = new WeakMap<Element, () => void>();
let revealObserver: IntersectionObserver | undefined;

function observeOnce(el: Element, cb: () => void) {
  revealObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        onReveal.get(entry.target)?.();
        onReveal.delete(entry.target);
        revealObserver?.unobserve(entry.target);
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
  );
  onReveal.set(el, cb);
  revealObserver.observe(el);
  return () => {
    onReveal.delete(el);
    revealObserver?.unobserve(el);
  };
}

/** Fades content in once, when it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li';
}) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeOnce(el, () => setVisible(true));
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn('reveal', visible && 'is-visible', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/** "01 / Label" eyebrow used by section heads and indexed lists. */
export function IndexLabel({ index, children, className }: { index: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn('label', className)}>
      <span className="text-accent">{index}</span>
      <span className="mx-2 text-rule">/</span>
      {children}
    </p>
  );
}

export function SectionHead({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:gap-10">
      <IndexLabel index={index} className="md:col-span-3">
        {label}
      </IndexLabel>
      <div className="md:col-span-9">
        <h2 className="display text-[2.5rem] md:text-[3.75rem]">{title}</h2>
        {children && <p className="mt-6 max-w-2xl text-lg text-ink-2">{children}</p>}
      </div>
    </div>
  );
}

/** Row of small uppercase tags. */
export function TagList({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1">
      {tags.map((t) => (
        <li key={t} className="label">
          {t}
        </li>
      ))}
    </ul>
  );
}

type HeroAction = { to: string; label: ReactNode };

/** Page-top hero: eyebrow, display headline, lead paragraph and two calls to action. */
export function PageHero({
  label,
  title,
  lead,
  primary,
  secondary,
  titleClassName = 'text-[3.25rem] sm:text-[4.5rem] md:text-[7rem]',
  className = 'pb-16 md:pb-24',
}: {
  label: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  primary: HeroAction;
  secondary: HeroAction;
  titleClassName?: string;
  className?: string;
}) {
  return (
    <Container className={cn('pt-20 md:pt-32', className)}>
      <Reveal>
        <p className="label">{label}</p>
        <h1 className={cn('display mt-8 max-w-5xl', titleClassName)}>{title}</h1>
      </Reveal>
      <Reveal delay={120} className="mt-10 grid gap-10 md:grid-cols-12">
        <p className="max-w-xl text-xl leading-relaxed text-ink-2 md:col-span-6">{lead}</p>
        <div className="flex flex-wrap items-start gap-4 md:col-span-6 md:justify-end">
          <ButtonLink to={primary.to}>{primary.label}</ButtonLink>
          <ButtonLink to={secondary.to} variant="outline">
            {secondary.label}
          </ButtonLink>
        </div>
      </Reveal>
    </Container>
  );
}

/** Internal link (`to`) or plain anchor (`href`, new tab when external), with the arrow icon. */
function ArrowLink({
  to,
  href,
  className,
  children,
}: {
  to?: string;
  href?: string;
  className: string;
  children: ReactNode;
}) {
  const content = (
    <>
      {children}
      <ArrowUpRight
        size={16}
        aria-hidden
        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </>
  );
  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  }
  const external = href?.startsWith('http');
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {content}
    </a>
  );
}

export function ButtonLink({
  variant = 'solid',
  children,
  className,
  to,
  href,
}: {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  to?: string;
  href?: string;
}) {
  return (
    <ArrowLink to={to} href={href} className={buttonClass(variant, 'md', className)}>
      {children}
    </ArrowLink>
  );
}

export function TextLink({ children, to, href }: { children: ReactNode; to?: string; href?: string }) {
  return (
    <ArrowLink
      to={to}
      href={href}
      className="group inline-flex items-center gap-1.5 border-b border-ink pb-0.5 font-medium transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </ArrowLink>
  );
}
