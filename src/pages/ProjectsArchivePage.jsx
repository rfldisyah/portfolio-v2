import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, MOTION_TOKENS } from '../lib/gsap';
import { projects } from '../data/projects';
import { siteConfig } from '../data/site';
import { useReducedMotion } from '../hooks/useReducedMotion';
import TextLink from '../components/ui/TextLink';

export default function ProjectsArchivePage({ lang, lenisRef }) {
  const copy = siteConfig.copy[lang].work;
  const reducedMotion = useReducedMotion();
  const mainRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('ALL');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ['ALL', ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'ALL') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useLayoutEffect(() => {
    const lenis = lenisRef?.current;
    if (lenis) {
      lenis.stop();
      window.scrollTo(0, 0);
      lenis.resize();
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.start();
    } else {
      window.scrollTo(0, 0);
    }
  }, [lenisRef]);

  useLayoutEffect(() => {
    if (reducedMotion || !mainRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.archive-reveal',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: MOTION_TOKENS.easeOutExpo,
        }
      );
    }, mainRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <main
      ref={mainRef}
      id="main-content"
      className="relative z-10 min-h-[100svh] px-[var(--grid-gutter)] pb-24 pt-28"
    >
      <div className="grid grid-cols-12 gap-y-10">
        {/* Back link */}
        <div className="archive-reveal col-span-12 lg:col-start-3 lg:col-span-8">
          <TextLink to="/" className="text-meta-mono text-[11px]">
            ← {copy.backToWork}
          </TextLink>
        </div>

        {/* Giant Title */}
        <div className="archive-reveal col-span-12 lg:col-start-3 lg:col-span-10">
          <h1 className="display-lg text-[var(--ink)]">{copy.archiveTitle}</h1>
        </div>

        {/* Category Filter Strip */}
        <div className="archive-reveal col-span-12 flex flex-wrap items-center gap-6 border-y border-[var(--line)] py-4 lg:col-start-3 lg:col-span-8">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            const label = cat === 'ALL' ? copy.allFilter : cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={
                  'text-meta-mono inline-flex cursor-pointer items-center gap-2 text-[11px] transition-colors ' +
                  (isSelected
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]')
                }
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  />
                )}
                <span>{label}</span>
              </button>
            );
          })}
          <span className="text-meta-mono ml-auto text-[10px] text-[var(--ink-faint)]">
            {filtered.length} {lang === 'id' ? 'proyek' : 'projects'}
          </span>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="archive-reveal col-span-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:col-start-3 lg:col-span-8">
          {filtered.map((project) => (
            <article key={project.slug}>
              <Link
                to={`/projects/${project.slug}`}
                data-cursor="view"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--bg-elevated)]">
                  <img
                    src={project.cover}
                    alt={project.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-meta-mono text-[11px] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {project.index} — {project.shortTitle}
                  </span>
                  <span className="text-meta-mono text-[10px] text-[var(--ink-muted)]">
                    {project.year} — {project.stack.slice(0, 3).join(', ')}
                  </span>
                </div>
                <p className="text-body-editorial mt-2 line-clamp-2 max-w-[44ch] text-[var(--ink-muted)]">
                  {project.summary[lang]}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
