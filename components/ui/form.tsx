import type { ReactNode, TextareaHTMLAttributes, InputHTMLAttributes } from 'react';
import { buttonClass } from './button';

// Form primitives (§8.6 ruled input). The SAME components /apply and the §07 preview use —
// presentational + prop-driven. Errors: --ink text with a 2px --error left border on the message
// (no red background, no shake). Interactive callers pass onChange / onSelect; the preview passes
// value + readOnly.

function FieldError({ id, children }: { id?: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 border-l-2 border-error pl-3 text-[13px] text-ink">
      {children}
    </p>
  );
}

export function FieldLabel({ htmlFor, children }: { htmlFor?: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
      {children}
    </label>
  );
}

export function Input({
  label,
  id,
  error,
  className = '',
  ...props
}: { label?: string; id?: string; error?: string; className?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const errId = id && error ? `${id}-error` : undefined;
  return (
    <div className={className}>
      {label ? <FieldLabel htmlFor={id}>{label}</FieldLabel> : null}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={errId}
        className="mt-2 w-full border-b border-mist bg-transparent pb-2 text-[15px] text-ink placeholder:text-slate focus:border-ultramarine focus:outline-none"
        {...props}
      />
      <FieldError id={errId}>{error}</FieldError>
    </div>
  );
}

// Segmented control — single-select radios. Interactive when `onSelect` is passed.
export function Segmented({
  label,
  name,
  options,
  value,
  error,
  onSelect,
  className = '',
  tabIndex,
}: {
  label?: string;
  name?: string;
  options: string[];
  value?: string;
  error?: string;
  onSelect?: (value: string) => void;
  className?: string;
  tabIndex?: number;
}) {
  return (
    <div className={className}>
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      <div role="radiogroup" aria-label={label} className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => {
          const active = o === value;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              name={name}
              aria-checked={active}
              tabIndex={tabIndex}
              onClick={onSelect ? () => onSelect(o) : undefined}
              className={`rounded border px-3 py-1.5 text-[13px] transition-colors duration-150 ease-manifest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                active ? 'border-ultramarine bg-ultramarine-veil text-ink' : 'border-mist text-slate hover:border-strong'
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
      <FieldError>{error}</FieldError>
    </div>
  );
}

export function Textarea({
  label,
  id,
  error,
  className = '',
  ...props
}: { label?: string; id?: string; error?: string; className?: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const errId = id && error ? `${id}-error` : undefined;
  return (
    <div className={className}>
      {label ? <FieldLabel htmlFor={id}>{label}</FieldLabel> : null}
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={errId}
        className="mt-2 w-full resize-none rounded border border-mist bg-transparent p-3 text-[15px] leading-relaxed text-ink placeholder:text-slate focus:border-ultramarine focus:outline-none"
        {...props}
      />
      <FieldError id={errId}>{error}</FieldError>
    </div>
  );
}

export function SubmitButton({
  children,
  disabled,
  tabIndex,
}: {
  children: ReactNode;
  disabled?: boolean;
  tabIndex?: number;
}) {
  return (
    <button type="submit" disabled={disabled} tabIndex={tabIndex} className={buttonClass('primary', { className: 'w-full' })}>
      {children}
    </button>
  );
}
