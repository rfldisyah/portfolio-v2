import { useEffect, useRef } from 'react';

/**
 * 1px vertical scroll progress indicator on the far right edge.
 * Updates DOM transform directly via ref for zero React re-renders during scroll.
 */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!barRef.current) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight <= 0 ? 0 : Math.min(1, Math.max(0, scrollTop / docHeight));
      barRef.current.style.transform = `scaleY(${progress})`;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-0 top-0 z-40 h-full w-px bg-[var(--line)]"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-top bg-[var(--ink)] will-change-transform"
        style={{ transform: 'scaleY(0)' }}
      />
    </div>
  );
}
