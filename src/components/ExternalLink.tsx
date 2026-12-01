import type { ReactNode } from 'react';
import { ArrowIcon } from './icons';

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
      <ArrowIcon />
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}
