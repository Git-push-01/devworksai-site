import { useId } from 'react';
import { SITE } from '../constants';
import { cn } from '../lib/cn';

/** Brand mark: maple-leaf tree in front of an NYC skyline outline. Colors follow the active theme. */
export default function Logo({ className }: { className?: string }) {
  const clipId = useId();

  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={SITE.name}
      className={cn('shrink-0', className)}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="48" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="100" height="100" style={{ fill: 'var(--logo-sky)' }} />
        <circle cx="60" cy="14" r="4.5" style={{ fill: 'var(--logo-sun)' }} />
        <path
          d="M-2 84 V60 H7 V50 L9 48 V42 L13 28 L17 42 V48 L19 50 V60 H21 V50 H23.5 V42 H25.5 V34 H26.7 V18 H27.3 V34 H28.5 V42 H30.5 V50 H33 V60 H38 V54 H71 V40 L77 12 L83 40 V54 H87 V48 H91 V54 H102"
          fill="none"
          strokeWidth="1.4"
          strokeLinejoin="miter"
          style={{ stroke: 'var(--logo-line)' }}
        />
        <path d="M-2 86 Q25 80 50 85 T102 82 V102 H-2Z" style={{ fill: 'var(--logo-ground)' }} />
        <g transform="translate(50 88) scale(.9) translate(-50 -88)">
          <rect x="48.4" y="62" width="3.2" height="30" style={{ fill: 'var(--logo-trunk)' }} />
          <path
            d="M50 8 C67 20 76 38 71 53 C68 63 58 67 50 67 C42 67 32 63 29 53 C24 38 33 20 50 8 Z"
            style={{ fill: 'var(--logo-crown)' }}
          />
          <path
            d="M50 64 V14 M50 55 L37 45 M50 55 L63 45 M50 45 L36 34 M50 45 L64 34 M50 35 L40 26 M50 35 L60 26 M50 25 L44 19 M50 25 L56 19"
            fill="none"
            strokeWidth="1.3"
            strokeLinecap="round"
            style={{ stroke: 'var(--logo-vein)' }}
          />
        </g>
      </g>
    </svg>
  );
}
