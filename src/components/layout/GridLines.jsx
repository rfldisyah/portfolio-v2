/**
 * Fixed 1px vertical hairline grid overlay (columns 1, 3, and 12 on desktop; 2 lines on mobile).
 */
export default function GridLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 px-[var(--grid-gutter)]"
    >
      <div className="relative mx-auto h-full w-full">
        {/* Column 1 left edge */}
        <div className="absolute inset-y-0 left-0 w-px bg-[var(--line)]" />
        {/* Column 3 left edge (desktop >= 1024px) */}
        <div className="absolute inset-y-0 left-[16.6667%] hidden w-px bg-[var(--line)] lg:block" />
        {/* Column 12 right edge */}
        <div className="absolute inset-y-0 right-0 w-px bg-[var(--line)]" />
      </div>
    </div>
  );
}
