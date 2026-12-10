import type { HTMLAttributes } from 'react';
import './Badge.css';

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info' | 'ai';
export type BadgeVariant = 'subtle' | 'solid' | 'outline';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** What the badge means. Always back it up with clear text. */
  tone?: BadgeTone;
  /** `subtle` for tables, `solid` for counts and plan tiers, `outline` for quiet labels. */
  variant?: BadgeVariant;
  /** Shows a small coloured dot, useful in dense lists. */
  dot?: boolean;
}

export function Badge({ tone = 'neutral', variant = 'subtle', dot = false, className, children, ...rest }: BadgeProps) {
  return (
    <span
      {...rest}
      className={['strata-badge', `strata-badge--${tone}`, `strata-badge--${variant}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {dot && <span className="strata-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
