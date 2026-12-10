/**
 * Fixed left rail (column 1): small monogram mark + current section mono label.
 */
export default function LeftRail({ activeSection = '01 / HOME' }) {
  return (
    <aside
      aria-label="Section indicator"
      className="pointer-events-none fixed left-[var(--grid-gutter)] top-1/2 z-30 hidden -translate-y-1/2 flex-col items-start gap-4 md:flex"
    >
      {/* Minimal monogram glyph */}
      <a
        href="#home"
        aria-label="Back to top"
        className="pointer-events-auto inline-flex h-7 w-7 items-center justify-center text-[var(--ink)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 13L9 7L15 13"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
          <path
            d="M3 8L9 2L15 8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
        </svg>
      </a>

      <span className="text-meta-mono origin-left text-[10px] text-[var(--ink-muted)]">
        {activeSection}
      </span>
    </aside>
  );
}
