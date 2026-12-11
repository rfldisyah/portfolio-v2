import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Editorial outlined button (36px height, 0px radius, 1px --line-strong border)
 * with clip-path wipe fill from left (0.4s ease-out-expo).
 */
export default function OutlinedButton({
  children,
  href,
  to,
  download,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
}) {
  const baseClass =
    'group relative inline-flex h-9 items-center gap-3 overflow-hidden border border-[var(--line-strong)] bg-transparent px-4 text-[12px] font-medium text-[var(--ink)] transition-colors duration-[400ms] ease-[var(--ease-out-expo)] hover:text-[var(--bg)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent)] disabled:opacity-50 disabled:pointer-events-none ' +
    className;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[var(--ink)] [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-[400ms] ease-[var(--ease-out-expo)] group-hover:[clip-path:inset(0_0%_0_0)]"
      />
      <span className="relative z-10">{children}</span>
      <ArrowRight
        size={13}
        strokeWidth={1.5}
        className="relative z-10 transition-transform duration-[400ms] ease-[var(--ease-out-expo)] group-hover:translate-x-1"
        aria-hidden="true"
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClass} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        download={download}
        onClick={onClick}
        target={download ? undefined : '_blank'}
        rel={download ? undefined : 'noopener noreferrer'}
        className={baseClass}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClass}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
