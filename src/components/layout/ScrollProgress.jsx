import { useEffect, useState } from 'react';

/**
 * 1px vertical scroll progress indicator on the far right edge.
 */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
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
        className="w-full origin-top bg-[var(--ink)] transition-transform duration-75"
        style={{
          height: '100%',
          transform: `scaleY(${progress})`,
        }}
      />
    </div>
  );
}
