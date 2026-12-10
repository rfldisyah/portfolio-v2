import { useEffect, useRef } from 'react';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import Slab from '../ui/Slab';

export default function AboutScene({ lang }) {
  const copy = siteConfig.copy[lang].about;
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-word',
        { yPercent: 75 },
        {
          yPercent: 24,
          ease: MOTION_TOKENS.easeInOut,
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        '.about-copy',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: MOTION_TOKENS.easeOutExpo,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        '.about-slab',
        { y: 36, rotateZ: 4, opacity: 0 },
        {
          y: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 1.0,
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
      id="about"
      data-scene="about"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] pt-28 pb-0"
    >
      <div className="relative z-20 grid grid-cols-12 items-center gap-y-10">
        {/* Column 3: Two short paragraphs */}
        <div className="about-copy col-span-12 space-y-5 md:col-span-6 lg:col-start-3 lg:col-span-4">
          <h2 className="text-meta-mono text-[var(--ink-faint)]">
            02 / {copy.word}
          </h2>
          {copy.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-body-editorial max-w-[34ch] text-[var(--ink-muted)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Center-Right: Portrait Slab */}
        <div className="about-slab col-span-12 flex justify-center md:col-span-6 md:justify-end lg:col-span-5 lg:col-start-8">
          <div className="w-[70vw] max-w-[340px] md:w-[30vw] md:max-w-[420px]">
            <Slab
              image={siteConfig.avatar}
              alt={siteConfig.copy[lang].name}
              color="var(--slab-graphite)"
              isPortrait
            />
          </div>
        </div>
      </div>

      {/* Giant cropped wordmark at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mt-12 select-none"
      >
        <div className="about-word display-xl whitespace-nowrap text-[var(--ink)]">
          {copy.word}
        </div>
      </div>
    </section>
  );
}
