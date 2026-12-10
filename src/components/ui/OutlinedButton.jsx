import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Editorial outlined button (36px height, 0px radius, 1px --line-strong border).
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
    'group relative inline-flex h-9 items-center gap-3 border border-[var(--line-strong)] bg-transparent px-4 text-[12px] font-medium text-[var(--ink)] transition-colors duration-[400ms] ease-[var(--ease-out-expo)] hover:bg-[var(--ink)] hover:text-[var(--bg)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent)] disabled:opacity-50 disabled:pointer-events-none ' +
    className;

  const content = (
    <>
      <span>{children}</span>
      <ArrowRight
        size={13}
        strokeWidth={1.5}
        className="transition-transform duration-[400ms] ease-[var(--ease-out-expo)] group-hover:translate-x-1"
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
