import { useEffect, useRef, useState } from 'react';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import OutlinedButton from '../ui/OutlinedButton';
import TextLink from '../ui/TextLink';
import MonoTag from '../ui/MonoTag';

const STATUS_CYCLE = {
  id: ['Siap bekerja', 'Tapi ngopi dulu', 'Serius, kirim email aja'],
  en: ['Available to work', 'Coffee first though', 'Seriously, just email me'],
};

export default function HeroScene({ lang, lenisRef, introDone = true }) {
  const copy = siteConfig.copy[lang];
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [statusIdx, setStatusIdx] = useState(0);
  const [cvDownloaded, setCvDownloaded] = useState(false);
  const cvTimerRef = useRef(null);

  const handleCvClick = () => {
    setCvDownloaded(true);
    if (cvTimerRef.current) clearTimeout(cvTimerRef.current);
    cvTimerRef.current = setTimeout(() => setCvDownloaded(false), 2600);
  };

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
      const enterTl = gsap.timeline({
        defaults: { ease: MOTION_TOKENS.easeOutExpo },
      });

      enterTl
        .fromTo(
          '.hero-gazu-word',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85 },
          0
        )
        .fromTo(
          '.hero-cutout-wrap',
          { y: 28, scale: 0.97, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.9 },
          0.06
        )
        .fromTo(
          ['.hero-meta-top', '.hero-copy', '.hero-status'],
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.05 },
          0.14
        );

      // Continuous non-blocking scroll scrub into About
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        defaults: { ease: 'none' },
      });

      exitTl
        .to('.hero-gazu-word', { yPercent: -28, opacity: 0 }, 0)
        .to('.hero-cutout-wrap', { y: -50, scale: 1.04, opacity: 0 }, 0)
        .to('.hero-copy', { y: -32, opacity: 0 }, 0)
        .to('.hero-status', { y: -20, opacity: 0 }, 0);
    }, sectionRef);

    // Subtle desktop cursor parallax
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    let onMouseMove = null;
    if (isFinePointer && window.innerWidth >= 768) {
      const cutoutEl = section.querySelector('.hero-cutout-parallax');
      const wordEl = section.querySelector('.hero-word-parallax');

      if (cutoutEl && wordEl) {
        const cxTo = gsap.quickTo(cutoutEl, 'x', { duration: 0.7, ease: 'power3.out' });
        const cyTo = gsap.quickTo(cutoutEl, 'y', { duration: 0.7, ease: 'power3.out' });
        const wxTo = gsap.quickTo(wordEl, 'x', { duration: 0.85, ease: 'power3.out' });
        const wyTo = gsap.quickTo(wordEl, 'y', { duration: 0.85, ease: 'power3.out' });

        onMouseMove = (e) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          cxTo(nx * -12);
          cyTo(ny * -8);
          wxTo(nx * 10);
          wyTo(ny * 6);
        };

        window.addEventListener('mousemove', onMouseMove, { passive: true });
      }
    }

    return () => {
      ctx.revert();
      if (onMouseMove) {
        window.removeEventListener('mousemove', onMouseMove);
      }
    };
  }, [introDone, reducedMotion]);

  const hiddenUntilReady = !reducedMotion ? 'opacity-0 ' : '';

  return (
    <section
      ref={sectionRef}
      id="home"
      data-scene="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] pb-6 pt-20"
    >
      {/* Top-Left Editorial Tagline (GAZU style) */}
      <div className={`hero-meta-top ${hiddenUntilReady}relative z-30 grid grid-cols-12 pt-2`}>
        <div className="col-span-12 md:col-span-4 lg:col-start-3 lg:col-span-3">
          <p className="text-meta-mono max-w-[18ch] leading-[1.6] text-[var(--ink-muted)]">
            {copy.hero.editorialTagline}
          </p>
          <div className="mt-3 h-px w-8 bg-[var(--line-strong)] opacity-40" />
        </div>
      </div>

      {/* Center Stage: Giant REFALDI behind full-color cutout portrait */}
      <div className="relative my-auto flex h-[38vh] w-full items-center justify-center md:h-[52vh]">
        {/* Back Layer (z-10): Giant REFALDI */}
        <div
          aria-hidden="true"
          className={`hero-gazu-word ${hiddenUntilReady}pointer-events-none absolute inset-0 z-10 flex items-center justify-center`}
        >
          <div className="hero-word-parallax">
            <div className="hero-gazu-type whitespace-nowrap text-center">
              REFALDI
            </div>
          </div>
        </div>

        {/* Front Layer (z-20): Transparent Cutout Portrait */}
        <div className={`hero-cutout-wrap ${hiddenUntilReady}pointer-events-none relative z-20 flex h-full items-end justify-center`}>
          <div className="hero-cutout-parallax h-[36vh] md:h-[54vh]">
            <img
              src={siteConfig.avatarCutout}
              alt={copy.name}
              className="h-full w-auto object-contain object-bottom drop-shadow-[0_24px_36px_rgba(0,0,0,0.18)]"
            />
          </div>
        </div>
      </div>

      {/* Bottom Editorial Content & Actions */}
      <div className="relative z-30 grid grid-cols-12 items-end gap-y-6">
        <div className={`hero-copy ${hiddenUntilReady}col-span-12 md:col-span-6 lg:col-start-3 lg:col-span-4`}>
          <h1 className="text-meta-mono mb-2 text-[var(--ink)]">
            {copy.name} — {copy.role}
          </h1>
          <p className="text-body-editorial mb-3.5 max-w-[34ch] text-[var(--ink-muted)]">
            {copy.hero.summary}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <OutlinedButton
              href={copy.cvUrl}
              download={`CV_Refaldi_Julidinsyah_${lang.toUpperCase()}.pdf`}
              onClick={handleCvClick}
            >
              {copy.hero.downloadCv}
            </OutlinedButton>
            <TextLink href="#work" onClick={handleScrollToWork}>
              {copy.hero.myProjects}
            </TextLink>
            {cvDownloaded && (
              <span className="text-meta-mono text-[10px] lowercase text-[var(--accent)]">
                {lang === 'id' ? 'makasih udah unduh!' : 'thanks for downloading!'}
              </span>
            )}
          </div>
        </div>

        {siteConfig.availableToWork && (
          <div className={`hero-status ${hiddenUntilReady}col-span-12 flex md:col-span-6 md:justify-end`}>
            <MonoTag
              label={STATUS_CYCLE[lang][statusIdx % STATUS_CYCLE[lang].length]}
              onClick={() => setStatusIdx((prev) => prev + 1)}
              title={lang === 'id' ? 'Klik untuk ganti status' : 'Click to cycle status'}
            />
          </div>
        )}
      </div>
    </section>
  );
}
