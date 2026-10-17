import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/cn';

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-[1240px] px-6 md:px-10', className)} {...props} />;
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
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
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
      <p className="label md:col-span-3">
        <span className="text-accent">{index}</span>
        <span className="mx-2 text-rule">/</span>
        {label}
      </p>
      <div className="md:col-span-9">
        <h2 className="display text-[2.5rem] md:text-[3.75rem]">{title}</h2>
        {children && <p className="mt-6 max-w-2xl text-lg text-ink-2">{children}</p>}
      </div>
    </div>
  );
}

type ButtonProps = {
  variant?: 'solid' | 'outline';
  children: ReactNode;
  className?: string;
  to?: string;
  href?: string;
};

const buttonBase =
  'group inline-flex items-center gap-2 border px-6 py-3.5 text-[0.9375rem] font-medium transition-colors duration-200 focus-visible:outline-offset-4';

const buttonVariants = {
  solid: 'border-ink bg-ink text-paper hover:border-accent hover:bg-accent hover:text-accent-ink',
  outline: 'border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper',
};

export function ButtonLink({ variant = 'solid', children, className, to, href }: ButtonProps) {
  const classes = cn(buttonBase, buttonVariants[variant], className);
  const icon = (
    <ArrowUpRight
      size={16}
      aria-hidden
      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  );
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
        {icon}
      </Link>
    );
  }
  const external = href?.startsWith('http');
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {icon}
    </a>
  );
}

export function TextLink({ children, to, href }: { children: ReactNode; to?: string; href?: string }) {
  const classes =
    'group inline-flex items-center gap-1.5 border-b border-ink pb-0.5 font-medium transition-colors hover:border-accent hover:text-accent';
  const icon = (
    <ArrowUpRight
      size={16}
      aria-hidden
      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  );
  return to ? (
    <Link to={to} className={classes}>
      {children}
      {icon}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {children}
      {icon}
    </a>
  );
}
