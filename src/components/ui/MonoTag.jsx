/**
 * Mono status tag (e.g., "Available to work") with pulsing accent dot.
 * Supports optional onClick for subtle interactive status cycling.
 */
export default function MonoTag({ label, onClick, title, className = '' }) {
  const baseClass =
    'inline-flex items-center gap-2.5 border border-[var(--line)] px-2.5 py-1.5 text-meta-mono text-[var(--ink-muted)] transition-colors ' +
    (onClick
      ? 'cursor-pointer hover:border-[var(--line-strong)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] '
      : '') +
    className;

  const inner = (
    <>
      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
      </span>
      <span>{label}</span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} title={title} className={baseClass}>
        {inner}
      </button>
    );
  }

  return <div className={baseClass}>{inner}</div>;
}
