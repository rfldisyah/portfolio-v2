import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { siteConfig } from '../../data/site';
import { projects } from '../../data/projects';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import OutlinedButton from '../ui/OutlinedButton';
import TextLink from '../ui/TextLink';
import MonoTag from '../ui/MonoTag';
import Slab from '../ui/Slab';

export default function HeroScene({ lang, lenisRef, introDone = true }) {
  const copy = siteConfig.copy[lang];
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const handleScrollToWork = (e) => {
    e.preventDefault();
    const el = document.getElementById('work');
    if (!el) return;
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (reducedMotion || !introDone) return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const slabs = gsap.utils.toArray('.hero-slab');

      // Initial entrance after intro completes
      gsap.fromTo(
        slabs,
        { y: -40, opacity: 0, rotateZ: 4 },
        {
          y: 0,
          opacity: 1,
          rotateZ: 0,
          duration: 1.0,
          stagger: MOTION_TOKENS.staggerObject,
          ease: MOTION_TOKENS.easeOutExpo,
        }
      );

      gsap.fromTo(
        ['.hero-copy', '.hero-status'],
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.25,
          ease: MOTION_TOKENS.easeOutExpo,
        }
      );

      // Continuous gentle floating loop (different phase & duration per slab)
      const floatConfigs = [
        { y: -12, r: 2.5, dur: 6.4 },
        { y: 14, r: -2.8, dur: 7.2 },
        { y: -10, r: 2.2, dur: 8.1 },
        { y: 12, r: -2.0, dur: 6.8 },
      ];
      slabs.forEach((slab, idx) => {
        const cfg = floatConfigs[idx % floatConfigs.length];
        gsap.to(slab.querySelector('.slab-float') || slab, {
          y: cfg.y,
          rotateZ: cfg.r,
          duration: cfg.dur,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: idx * 0.4,
        });
      });

      // Pinned Hero -> About exit transition on desktop (>= 768px)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=110%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
          defaults: { ease: MOTION_TOKENS.easeInOut },
        });

        tl.to('.hero-word', { yPercent: -40, opacity: 0 }, 0)
          .to('.hero-copy', { y: -40, opacity: 0 }, 0)
          .to('.hero-status', { opacity: 0 }, 0)
          .to('.slab--portrait', { x: '12vw', scale: 1.2, rotateZ: -6 }, 0)
          .to('.slab--a', { x: '45vw', y: '-30vh', scale: 0.9, opacity: 0.15 }, 0)
          .to('.slab--b', { x: '48vw', y: '32vh', scale: 0.9, opacity: 0.15 }, 0)
          .to('.slab--c', { x: '40vw', y: '42vh', scale: 0.85, opacity: 0 }, 0);
      });
    }, sectionRef);

    // Desktop-only depth-weighted cursor parallax
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    let onMouseMove = null;
    if (isFinePointer && window.innerWidth >= 768) {
      const layers = [
        { el: section.querySelector('.slab--portrait .slab-parallax'), depth: 12 },
        { el: section.querySelector('.slab--a .slab-parallax'), depth: 20 },
        { el: section.querySelector('.slab--b .slab-parallax'), depth: 10 },
        { el: section.querySelector('.slab--c .slab-parallax'), depth: 16 },
      ].filter((item) => item.el);

      const quickFns = layers.map((item) => ({
        depth: item.depth,
        xTo: gsap.quickTo(item.el, 'x', { duration: 0.7, ease: 'power3.out' }),
        yTo: gsap.quickTo(item.el, 'y', { duration: 0.7, ease: 'power3.out' }),
      }));

      onMouseMove = (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * -2;
        const ny = (e.clientY / window.innerHeight - 0.5) * -2;
        quickFns.forEach(({ depth, xTo, yTo }) => {
          xTo(nx * depth);
          yTo(ny * depth);
        });
      };

      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    return () => {
      ctx.revert();
      if (onMouseMove) {
        window.removeEventListener('mousemove', onMouseMove);
      }
    };
  }, [introDone, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="home"
      data-scene="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] pb-10 pt-24"
    >
      {/* Giant Display Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[44%] z-[15] -translate-y-1/2 select-none"
      >
        <div className="hero-word display-xl whitespace-nowrap text-center text-[var(--ink)]">
          {siteConfig.wordmark}
        </div>
      </div>

      {/* Floating Slabs Stack (Center-Right) */}
      <div className="pointer-events-none relative mx-auto my-auto h-[54vh] w-full max-w-6xl md:h-[68vh]">
        {/* Slab 1: Portrait (behind letters) */}
        <div className="hero-slab slab--portrait pointer-events-auto absolute right-[12%] top-[2%] z-10 w-[44vw] max-w-[240px] md:right-[18%] md:top-[4%] md:w-[22vw] md:max-w-[300px]">
          <div className="slab-parallax">
            <div className="slab-float">
              <Slab
                image={siteConfig.avatar}
                alt={copy.name}
                color="var(--slab-graphite)"
                isPortrait
              />
            </div>
          </div>
        </div>

        {/* Slab 2: SIPANGAN (in front of letters) */}
        <div className="hero-slab slab--a pointer-events-auto absolute right-[4%] top-[26%] z-20 w-[50vw] max-w-[270px] md:right-[12%] md:top-[25%] md:w-[25vw] md:max-w-[340px]">
          <div className="slab-parallax">
            <div className="slab-float">
              <Slab
                image={projects[0].cover}
                alt={projects[0].title[lang]}
                color={projects[0].slabColor}
                label={projects[0].shortTitle}
                onClick={() => navigate(`/projects/${projects[0].slug}`)}
              />
            </div>
          </div>
        </div>

        {/* Slab 3: VibeSense AI (behind letters) */}
        <div className="hero-slab slab--b pointer-events-auto absolute right-[14%] top-[52%] z-10 w-[46vw] max-w-[250px] md:right-[20%] md:top-[50%] md:w-[23vw] md:max-w-[310px]">
          <div className="slab-parallax">
            <div className="slab-float">
              <Slab
                image={projects[1].cover}
                alt={projects[1].title[lang]}
                color={projects[1].slabColor}
                label={projects[1].shortTitle}
                onClick={() => navigate(`/projects/${projects[1].slug}`)}
              />
            </div>
          </div>
        </div>

        {/* Slab 4: Task Management (desktop only, bottom) */}
        <div className="hero-slab slab--c pointer-events-auto absolute right-[10%] top-[74%] z-20 hidden w-[21vw] max-w-[280px] md:block">
          <div className="slab-parallax">
            <div className="slab-float">
              <Slab
                image={projects[2].cover}
                alt={projects[2].title[lang]}
                color={projects[2].slabColor}
                label={projects[2].shortTitle}
                onClick={() => navigate(`/projects/${projects[2].slug}`)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Column 3 Editorial Content & Actions */}
      <div className="relative z-30 grid grid-cols-12 items-end gap-y-6">
        <div className="hero-copy col-span-12 md:col-span-5 lg:col-start-3 lg:col-span-4">
          <h1 className="text-meta-mono mb-2 text-[var(--ink)]">
            {copy.name} — {copy.role}
          </h1>
          <p className="text-body-editorial mb-5 max-w-[34ch] text-[var(--ink-muted)]">
            {copy.hero.summary}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <OutlinedButton
              href={copy.cvUrl}
              download={`CV_Refaldi_Julidinsyah_${lang.toUpperCase()}.pdf`}
            >
              {copy.hero.downloadCv}
            </OutlinedButton>
            <TextLink href="#work" onClick={handleScrollToWork}>
              {copy.hero.myProjects}
            </TextLink>
          </div>
        </div>

        {siteConfig.availableToWork && (
          <div className="hero-status col-span-12 flex md:col-span-7 md:justify-end lg:col-span-6">
            <MonoTag label={copy.statusAvailable} />
          </div>
        )}
      </div>
    </section>
  );
}
