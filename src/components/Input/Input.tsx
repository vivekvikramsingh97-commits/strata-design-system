import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import './Input.css';

export type InputSize = 'sm' | 'md';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Height: `sm` 32px for toolbars and inline edits, `md` 36px for forms. */
  size?: InputSize;
  /** Shows the error style. Pair it with a message linked by `aria-describedby`. */
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'sm', invalid = false, type = 'text', className, ...rest },
  ref,
) {
  return (
    <input
      {...rest}
      ref={ref}
      type={type}
      aria-invalid={invalid || rest['aria-invalid']}
      className={['strata-input', `strata-input--${size}`, className].filter(Boolean).join(' ')}
    />
  );
});
