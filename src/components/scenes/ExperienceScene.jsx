import { useEffect, useRef } from 'react';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { experiences } from '../../data/experience';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function ExperienceScene({ lang }) {
  const word = siteConfig.copy[lang].experience.word;
  const items = experiences[lang];
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-axis-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          duration: 1.2,
          ease: MOTION_TOKENS.easeOutExpo,
          scrollTrigger: {
            trigger: '.exp-timeline',
            start: 'top 78%',
          },
        }
      );

      const rows = gsap.utils.toArray('.exp-row');
      rows.forEach((row) => {
        const lines = row.querySelectorAll('.exp-line');
        gsap.fromTo(
          lines,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: MOTION_TOKENS.easeOutExpo,
            scrollTrigger: {
              trigger: row,
              start: 'top 84%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, lang]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      data-scene="experience"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] py-24"
    >
      {/* Giant Display Word */}
      <div className="relative z-10 mb-14 overflow-hidden pb-2">
        <div
          aria-hidden="true"
          className="exp-word display-lg text-[var(--ink)] md:whitespace-nowrap"
          style={{ fontSize: 'clamp(2.8rem, 12.5vw, 14rem)' }}
        >
          {word}
        </div>
        <h2 className="sr-only">{word}</h2>
      </div>

      {/* Minimal Timeline at Column 3 */}
      <div className="relative z-20 grid grid-cols-12">
        <div className="exp-timeline relative col-span-12 pl-6 lg:col-start-3 lg:col-span-8 lg:pl-10">
          {/* Animated vertical axis line */}
          <div
            aria-hidden="true"
            className="exp-axis-line absolute bottom-0 left-0 top-0 w-px bg-[var(--line-strong)] opacity-35"
          />

          <div className="divide-y divide-[var(--line)]">
            {items.map((item, idx) => (
              <article
                key={idx}
                className="exp-row grid grid-cols-1 gap-4 py-8 first:pt-2 last:pb-2 md:grid-cols-12"
              >
                <div className="overflow-hidden md:col-span-4">
                  <span className="exp-line text-meta-mono inline-block text-[11px] text-[var(--ink-muted)]">
                    {item.period}
                  </span>
                </div>
                <div className="md:col-span-8">
                  <div className="overflow-hidden">
                    <h3 className="exp-line text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {item.role}
                    </h3>
                  </div>
                  <div className="overflow-hidden">
                    <p className="exp-line text-meta-mono mt-1 text-[10px] text-[var(--accent)]">
                      {item.org}
                    </p>
                  </div>
                  <div className="overflow-hidden">
                    <p className="exp-line text-body-editorial mt-3 max-w-[48ch] text-[var(--ink-muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
