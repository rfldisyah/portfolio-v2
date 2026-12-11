import { useEffect, useRef } from 'react';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Giant editorial display wordmark with letter-by-letter staggered rise animation.
 * Re-animates cleanly when `word` changes (e.g., ID/EN language switch).
 */
export default function DisplayWord({
  word,
  className = 'display-lg',
  style,
  align = 'left',
}) {
  const wrapRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const letters = wrapRef.current.querySelectorAll('.display-letter');
      gsap.fromTo(
        letters,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.05,
          ease: MOTION_TOKENS.easeOutExpo,
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 86%',
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [word, reducedMotion]);

  const justifyClass = align === 'center' ? 'justify-center' : 'justify-start';

  return (
    <div ref={wrapRef} className="overflow-hidden pb-3">
      <div
        aria-hidden="true"
        className={`${className} flex ${justifyClass} whitespace-nowrap text-[var(--ink)]`}
        style={style}
      >
        {word.split('').map((ch, i) => (
          <span key={`${word}-${i}`} className="display-letter inline-block">
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}
