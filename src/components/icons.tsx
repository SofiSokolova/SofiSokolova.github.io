import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
} as const;

export function MailIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5" {...stroke} {...props}>
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <path d="M2.5 4.5 8 8.5l5.5-4" />
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" strokeWidth="1.6" {...stroke} {...props}>
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.4" {...stroke} {...props}>
      <path d="M8 14.5s4.5-4.2 4.5-8a4.5 4.5 0 0 0-9 0c0 3.8 4.5 8 4.5 8z" />
      <circle cx="8" cy="6.5" r="1.6" />
    </svg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.6" {...stroke} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </svg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.6" {...stroke} {...props}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
    </svg>
  );
}

export function ChevronsIcon(props: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2" {...stroke} {...props}>
      <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
    </svg>
  );
}
