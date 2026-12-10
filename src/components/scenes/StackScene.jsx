import { useEffect, useRef } from 'react';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { stackGroups, explodedLayers } from '../../data/stack';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function StackScene({ lang }) {
  const copy = siteConfig.copy[lang].stack;
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray('.exploded-layer');

      // Exploded view: layers start compact and separate vertically on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.exploded-stack',
          start: 'top 78%',
          end: 'bottom 35%',
          scrub: 1,
        },
      });

      layers.forEach((layer, idx) => {
        tl.fromTo(
          layer,
          {
            y: -idx * 24,
            rotateX: 16,
            opacity: idx === 0 ? 1 : 0.65,
          },
          {
            y: idx * 14,
            rotateX: 0,
            opacity: 1,
            ease: MOTION_TOKENS.easeInOut,
          },
          0
        );
      });

      gsap.fromTo(
        '.exploded-axis',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: MOTION_TOKENS.easeInOut,
          scrollTrigger: {
            trigger: '.exploded-stack',
            start: 'top 75%',
            end: 'bottom 40%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        '.stack-group',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: MOTION_TOKENS.easeOutExpo,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="stack"
      data-scene="stack"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-[var(--grid-gutter)] py-24"
    >
      <div className="relative z-10 grid grid-cols-12 items-center gap-y-14">
        {/* Left: 3 narrow tech columns with + bullets */}
        <div className="col-span-12 lg:col-start-3 lg:col-span-5">
          <h2 className="text-meta-mono mb-8 text-[var(--ink-faint)]">
            03 / {copy.label}
          </h2>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {stackGroups.map((group) => (
              <div key={group.id} className="stack-group">
                <h3 className="text-meta-mono mb-3 text-[11px] text-[var(--ink)]">
                  {group.label[lang]}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group flex items-center gap-2 text-[11px] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-[11px] text-[var(--ink-faint)] transition-all duration-300 group-hover:rotate-90 group-hover:text-[var(--accent)]"
                      >
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Exploded View of SIPANGAN Architecture */}
        <div className="col-span-12 lg:col-span-5" style={{ perspective: '900px' }}>
          <p className="text-meta-mono mb-6 text-[10px] text-[var(--ink-faint)]">
            {copy.explodedTitle}
          </p>

          <div className="exploded-stack relative flex flex-col gap-5 pl-5 pb-12">
            {/* Vertical dotted connector axis */}
            <div
              aria-hidden="true"
              className="exploded-axis absolute bottom-8 left-1.5 top-4 w-px border-l border-dashed border-[var(--line-strong)] opacity-35"
            />

            {explodedLayers.map((layer, idx) => (
              <div
                key={layer.id}
                className="exploded-layer relative flex items-center justify-between border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-3.5"
              >
                {/* Connector screw dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[19px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-[var(--line-strong)] bg-[var(--bg)]"
                />
                <div>
                  <div className="text-meta-mono text-[10px] text-[var(--ink)]">
                    {layer.label[lang]}
                  </div>
                  <div className="mt-1 text-[12px] text-[var(--ink-muted)]">
                    {layer.detail}
                  </div>
                </div>
                <span className="text-meta-mono text-[10px] text-[var(--ink-faint)]">
                  L0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
