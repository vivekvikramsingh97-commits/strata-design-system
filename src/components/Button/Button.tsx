import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'ai' | 'destructive' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual strength, from `primary` (strongest) to `link` (quietest). Use `ai` only for AI actions. */
  variant?: ButtonVariant;
  /** Height: `sm` 32px, `md` 36px, `lg` 40px. */
  size?: ButtonSize;
  /** Shows a spinner and blocks clicks while work is in progress. */
  loading?: boolean;
  /** 16px icon before the label. */
  leadingIcon?: ReactNode;
  /** 16px icon after the label. */
  trailingIcon?: ReactNode;
}

const strokeProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const Spinner = () => (
  <svg {...strokeProps} className="strata-button__spinner">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const Sparkles = () => (
  <svg {...strokeProps}>
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    <path d="M19 3v4M21 5h-4M5 18v3M6.5 19.5h-3" />
  </svg>
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'sm',
    loading = false,
    leadingIcon,
    trailingIcon,
    type = 'button',
    className,
    onClick,
    children,
    ...rest
  },
  ref,
) {
  const lead = loading ? <Spinner /> : (leadingIcon ?? (variant === 'ai' ? <Sparkles /> : null));

  // While loading the button stays focusable, so keyboard users keep their place.
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      {...rest}
      ref={ref}
      type={type}
      className={['strata-button', `strata-button--${variant}`, `strata-button--${size}`, className]
        .filter(Boolean)
        .join(' ')}
      aria-busy={loading || undefined}
      aria-disabled={loading || rest['aria-disabled']}
      onClick={handleClick}
    >
      {lead && <span className="strata-button__icon" aria-hidden="true">{lead}</span>}
      {children}
      {trailingIcon && <span className="strata-button__icon" aria-hidden="true">{trailingIcon}</span>}
    </button>
  );
});
