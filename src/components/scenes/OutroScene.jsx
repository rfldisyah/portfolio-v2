import { useEffect, useRef } from 'react';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import TextLink from '../ui/TextLink';

export default function OutroScene({ lang, lenisRef, onReplayIntro }) {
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
        .to(glitch, { clipPath: 'inset(0% 0 0% 0)', x: 0, duration: 0.06, ease: 'steps(1)' }, 0.47)
        .fromTo(
          '.outro-note',
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: MOTION_TOKENS.easeOutExpo,
          },
          0.35
        );
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (!el) return;
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(el, { duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBackToTop = () => {
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const word = `${siteConfig.wordmark}.`;

  return (
    <footer
      ref={footerRef}
      id="outro"
      data-scene="outro"
      className="relative flex min-h-[65svh] flex-col justify-between border-t border-[var(--line)] px-[var(--grid-gutter)] py-12"
    >
      <div className="my-auto flex flex-col items-center text-center">
        <div className="flex justify-center overflow-hidden">
          <div className="outro-word flex font-[family-name:var(--font-display)] text-[clamp(2.5rem,7vw,6rem)] font-extrabold lowercase tracking-[-0.06em] text-[var(--ink)] select-none">
            {word.split('').map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden">
                <span
                  className={
                    'outro-letter inline-block ' +
                    (i === 1 || i === 4 ? 'outro-glitch ' : '') +
                    (ch === '.' ? 'text-[var(--accent)]' : '')
                  }
                >
                  {ch}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="outro-note mt-5 max-w-[44ch] space-y-1.5">
          <p className="text-meta-mono text-[11px] lowercase tracking-[0.06em] text-[var(--ink)]">
            {copy.line1}
          </p>
          <p className="text-body-editorial text-[var(--ink-muted)]">
            {copy.line2}
          </p>
          <div className="pt-3">
            <TextLink
              onClick={handleScrollToContact}
              className="text-meta-mono text-[11px] lowercase text-[var(--accent)]"
            >
              {copy.toContact}
            </TextLink>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
        <span className="text-meta-mono text-[10px] text-[var(--ink-muted)]">
          © {new Date().getFullYear()} {copy.rights}
        </span>

        <div className="flex items-center gap-6">
          {onReplayIntro && (
            <TextLink onClick={onReplayIntro} className="text-meta-mono text-[10px] lowercase">
              {copy.replayIntro}
            </TextLink>
          )}
          <TextLink onClick={handleBackToTop} className="text-meta-mono text-[10px]">
            {copy.backToTop} ↑
          </TextLink>
        </div>
      </div>
    </footer>
  );
}
