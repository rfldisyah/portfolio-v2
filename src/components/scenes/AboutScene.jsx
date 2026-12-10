import { useEffect, useRef } from 'react';
import {
  SiDocker,
  SiFigma,
  SiLaravel,
  SiMysql,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const TECH_TILES = [
  {
    id: 'react',
    label: 'React',
    Icon: SiReact,
    pos: 'left-[5%] top-[11%] md:left-[18%] md:top-[16%]',
    depth: 'z-20 opacity-95',
    mobileShow: true,
    floatY: -10,
    dur: 6.2,
    parallaxY: -40,
  },
  {
    id: 'ts',
    label: 'TypeScript',
    Icon: SiTypescript,
    pos: 'right-[5%] top-[11%] md:right-[10%] md:top-[15%]',
    depth: 'z-10 opacity-55 blur-[1.5px] scale-90',
    mobileShow: true,
    floatY: 12,
    dur: 7.4,
    parallaxY: -25,
  },
  {
    id: 'tailwind',
    label: 'Tailwind',
    Icon: SiTailwindcss,
    pos: 'hidden md:flex md:left-[19%] md:top-[44%]',
    depth: 'z-10 opacity-50 blur-[1.5px] scale-90',
    mobileShow: false,
    floatY: -12,
    dur: 7.8,
    parallaxY: -55,
  },
  {
    id: 'node',
    label: 'Node.js',
    Icon: SiNodedotjs,
    pos: 'hidden md:flex md:right-[8%] md:top-[42%]',
    depth: 'z-20 opacity-95',
    mobileShow: false,
    floatY: 10,
    dur: 6.6,
    parallaxY: -45,
  },
  {
    id: 'laravel',
    label: 'Laravel',
    Icon: SiLaravel,
    pos: 'left-[5%] bottom-[17%] md:left-[22%] md:bottom-[22%]',
    depth: 'z-20 opacity-90',
    mobileShow: true,
    floatY: 11,
    dur: 7.0,
    parallaxY: -35,
  },
  {
    id: 'mysql',
    label: 'MySQL',
    Icon: SiMysql,
    pos: 'hidden md:flex md:left-[35%] md:top-[11%]',
    depth: 'z-10 opacity-45 blur-[2px] scale-85',
    mobileShow: false,
    floatY: -9,
    dur: 8.2,
    parallaxY: -20,
  },
  {
    id: 'docker',
    label: 'Docker',
    Icon: SiDocker,
    pos: 'right-[5%] bottom-[17%] md:right-[16%] md:bottom-[20%]',
    depth: 'z-20 opacity-90',
    mobileShow: true,
    floatY: -11,
    dur: 6.8,
    parallaxY: -50,
  },
  {
    id: 'figma',
    label: 'Figma',
    Icon: SiFigma,
    pos: 'hidden md:flex md:right-[28%] md:top-[12%]',
    depth: 'z-20 opacity-85',
    mobileShow: false,
    floatY: 9,
    dur: 7.5,
    parallaxY: -30,
  },
];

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
        { yPercent: 40, opacity: 0.3 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        '.about-copy',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: MOTION_TOKENS.easeOutExpo,
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
          },
        }
      );

      const tiles = gsap.utils.toArray('.about-tech-tile');
      gsap.fromTo(
        tiles,
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: (i, el) => (el.dataset.blurred === 'true' ? 0.55 : 0.95),
          duration: 0.8,
          stagger: 0.06,
          ease: MOTION_TOKENS.easeOutExpo,
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
          },
        }
      );

      tiles.forEach((tile, idx) => {
        const cfg = TECH_TILES[idx];
        if (!cfg) return;

        gsap.to(tile.querySelector('.about-tile-float'), {
          y: cfg.floatY,
          duration: cfg.dur,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: idx * 0.25,
        });

        gsap.to(tile, {
          y: cfg.parallaxY,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-scene="about"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] pt-28 pb-10"
    >
      {/* Perimeter Floating Tech Stack Tiles ("Beyond the work" editorial style) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {TECH_TILES.map(({ id, label, Icon, pos, depth, mobileShow }) => (
          <div
            key={id}
            data-blurred={depth.includes('blur') ? 'true' : 'false'}
            className={`about-tech-tile absolute ${pos} ${depth} ${
              mobileShow ? 'flex' : 'hidden md:flex'
            }`}
          >
            <div className="about-tile-float flex items-center gap-2 rounded-[6px] border border-[var(--line)] bg-[var(--bg-elevated)]/90 px-2.5 py-1.5 shadow-[0_12px_30px_-15px_rgba(0,0,0,0.18)] backdrop-blur-xs md:gap-2.5 md:px-3.5 md:py-2.5">
              <Icon className="h-4 w-4 text-[var(--ink)]" />
              <span className="text-meta-mono text-[10px] text-[var(--ink-muted)]">
                {label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Centered Editorial Copy */}
      <div className="relative z-30 my-auto flex flex-col items-center py-16 text-center">
        <div className="about-copy max-w-[48ch] space-y-5">
          <h2 className="text-meta-mono text-[var(--ink-faint)]">
            02 / {copy.word}
          </h2>
          {copy.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-body-editorial mx-auto max-w-[44ch] text-[var(--ink-muted)]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Giant cropped wordmark at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mt-8 select-none text-center"
      >
        <div className="about-word display-xl whitespace-nowrap text-[var(--ink)]">
          {copy.word}
        </div>
      </div>
    </section>
  );
}
