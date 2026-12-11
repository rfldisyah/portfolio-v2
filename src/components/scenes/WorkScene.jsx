import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { projects } from '../../data/projects';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import OutlinedButton from '../ui/OutlinedButton';

const CLIP_ORIGINS = [
  'inset(100% 0% 0% 0%)',
  'inset(0% 0% 0% 100%)',
  'inset(0% 100% 0% 0%)',
  'inset(100% 0% 0% 0%)',
];

export default function WorkScene({ lang }) {
  const copy = siteConfig.copy[lang].work;
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  // Keep Home collage focused on at most 4 projects (featured first)
  const featured = projects.filter((p) => p.featured);
  const visibleProjects = (featured.length >= 4 ? featured : projects).slice(0, 4);

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.work-word',
        { yPercent: 45, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          ease: MOTION_TOKENS.easeOutExpo,
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
          },
        }
      );

      const panels = gsap.utils.toArray('.work-panel');
      panels.forEach((panel, idx) => {
        const frame = panel.querySelector('.work-frame');
        const img = panel.querySelector('.work-img');
        const originClip = CLIP_ORIGINS[idx % CLIP_ORIGINS.length];

        if (frame) {
          gsap.fromTo(
            frame,
            { clipPath: originClip },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.1,
              ease: MOTION_TOKENS.easeOutExpo,
              scrollTrigger: {
                trigger: panel,
                start: 'top 82%',
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1,
              duration: 1.2,
              ease: MOTION_TOKENS.easeOutExpo,
              scrollTrigger: {
                trigger: panel,
                start: 'top 82%',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="work"
      data-scene="work"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] py-24"
    >
      {/* Giant display word */}
      <div className="relative z-10 mb-12 overflow-hidden pb-2">
        <div
          aria-hidden="true"
          className="work-word display-lg whitespace-nowrap text-[var(--ink)]"
        >
          {copy.word}
        </div>
        <h2 className="sr-only">{copy.word}</h2>
      </div>

      {/* Asymmetric Collage Grid (max 4 featured projects) */}
      <div className="relative z-20 grid grid-cols-12 gap-x-6 gap-y-12">
        {visibleProjects.map((project, idx) => {
          const layoutClasses = [
            'work-panel col-span-12 md:col-span-6 lg:col-start-3 lg:col-span-5',
            'work-panel col-span-12 md:col-span-6 lg:col-span-5 lg:mt-14',
            'work-panel col-span-12 md:col-span-6 lg:col-start-3 lg:col-span-4',
            'work-panel col-span-12 md:col-span-6 lg:col-span-6 lg:-mt-4',
          ][idx % 4];

          return (
            <article key={project.slug} className={layoutClasses}>
              <Link
                to={`/projects/${project.slug}`}
                data-cursor="view"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <div className="work-frame relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--bg-elevated)]">
                  <img
                    src={project.cover}
                    alt={project.title[lang]}
                    loading="lazy"
                    className="work-img h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-meta-mono text-[11px] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {project.index} — {project.shortTitle}
                  </span>
                  <span className="text-meta-mono text-[10px] text-[var(--ink-muted)]">
                    {project.year} — {project.stack.slice(0, 2).join(', ')}
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      {/* View All Projects CTA */}
      <div className="relative z-20 mt-14 grid grid-cols-12">
        <div className="col-span-12 flex items-center justify-between border-t border-[var(--line)] pt-8 lg:col-start-3 lg:col-span-8">
          <span className="text-meta-mono text-[10px] text-[var(--ink-faint)]">
            {String(visibleProjects.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <OutlinedButton to="/projects">
            {copy.viewAll} ({projects.length})
          </OutlinedButton>
        </div>
      </div>
    </section>
  );
}
