import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Desktop-only custom cursor (12px dot, expands to 56px with contextual label).
 */
export default function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const cursorRef = useRef(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const isFinePointer =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(pointer: fine)').matches);
  const enabled = isFinePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' });

    const onMove = (e) => {
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target?.closest?.('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') || '' : '');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const expanded = Boolean(label);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={
        'pointer-events-none fixed left-0 top-0 z-[60] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--bg)] transition-[width,height,opacity] duration-200 ease-[var(--ease-out-expo)] hidden md:flex ' +
        (visible ? 'opacity-100 ' : 'opacity-0 ') +
        (expanded ? 'h-14 w-14' : 'h-3 w-3')
      }
    >
      {expanded && (
        <span className="text-meta-mono text-[9px] font-medium tracking-[0.14em]">
          {label}
        </span>
      )}
    </div>
  );
}
