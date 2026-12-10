import { Link } from 'react-router-dom';

/**
 * Minimal text link with an animated left-to-right --accent underline on hover.
 */
export default function TextLink({
  children,
  href,
  to,
  onClick,
  className = '',
  external = false,
}) {
  const baseClass =
    'group relative inline-block text-[12px] font-medium text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent)] ' +
    className;

  const underline = (
    <span
      aria-hidden="true"
      className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-[400ms] ease-[var(--ease-out-expo)] group-hover:scale-x-100"
    />
  );

  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {children}
        {underline}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={baseClass}
      >
        {children}
        {underline}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {children}
      {underline}
    </button>
  );
}
