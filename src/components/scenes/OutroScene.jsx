import { useEffect, useRef } from 'react';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import TextLink from '../ui/TextLink';

export default function OutroScene({ lang, lenisRef }) {
  const copy = siteConfig.copy[lang].outro;
  const footerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      const letters = footer.querySelectorAll('.outro-letter');
      const glitch = footer.querySelectorAll('.outro-glitch');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footer,
          start: 'top 80%',
        },
      });

      tl.fromTo(
        letters,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: MOTION_TOKENS.staggerLetter,
          ease: MOTION_TOKENS.easeOutExpo,
        }
      )
        .to(glitch, { clipPath: 'inset(15% 0 40% 0)', x: 2, duration: 0.06, ease: 'steps(1)' }, 0.35)
        .to(glitch, { clipPath: 'inset(50% 0 10% 0)', x: -2, duration: 0.06, ease: 'steps(1)' }, 0.41)
        .to(glitch, { clipPath: 'inset(0% 0 0% 0)', x: 0, duration: 0.06, ease: 'steps(1)' }, 0.47);
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleBackToTop = () => {
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      id="outro"
      data-scene="outro"
      className="relative flex min-h-[60svh] flex-col justify-between border-t border-[var(--line)] px-[var(--grid-gutter)] py-12"
    >
      <div className="my-auto flex justify-center overflow-hidden">
        <div className="outro-word flex font-[family-name:var(--font-display)] text-[clamp(2.5rem,7vw,6rem)] font-extrabold lowercase tracking-[-0.06em] text-[var(--ink)] select-none">
          {siteConfig.wordmark.split('').map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <span
                className={
                  'outro-letter inline-block ' +
                  (i === 1 || i === 4 ? 'outro-glitch' : '')
                }
              >
                {ch}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
        <span className="text-meta-mono text-[10px] text-[var(--ink-muted)]">
          © {new Date().getFullYear()} {copy.rights}
        </span>

        <TextLink onClick={handleBackToTop} className="text-meta-mono text-[10px]">
          {copy.backToTop} ↑
        </TextLink>
      </div>
    </footer>
  );
}
