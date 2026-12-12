import { useEffect, useLayoutEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { gsap, MOTION_TOKENS } from '../lib/gsap';
import { projects } from '../data/projects';
import { siteConfig } from '../data/site';
import { useReducedMotion } from '../hooks/useReducedMotion';
import OutlinedButton from '../components/ui/OutlinedButton';
import TextLink from '../components/ui/TextLink';

export default function ProjectDetailPage({ lang, lenisRef }) {
  const { slug } = useParams();
  const copy = siteConfig.copy[lang].work;
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? projects[idx] : null;
  const mainRef = useRef(null);
  const reducedMotion = useReducedMotion();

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
  }, [slug, lenisRef]);

  useEffect(() => {
    if (reducedMotion || !project) return;
    const el = mainRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.detail-reveal',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: MOTION_TOKENS.easeOutExpo,
        }
      );

      gsap.fromTo(
        '.detail-cover',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.0,
          delay: 0.15,
          ease: MOTION_TOKENS.easeOutExpo,
        }
      );
    }, mainRef);

    return () => ctx.revert();
  }, [slug, reducedMotion, project]);

  if (!project) {
    return (
      <main id="main-content" className="flex min-h-[100svh] flex-col items-center justify-center px-[var(--grid-gutter)]">
        <div className="display-xl text-[var(--ink)]">404</div>
        <TextLink to="/projects" className="mt-8">
          ← {copy.backToAllProjects}
        </TextLink>
      </main>
    );
  }

  const nextProject = projects[(idx + 1) % projects.length];
  const narrative = project.narrative?.[lang];

  const hideBeforeAnim = !reducedMotion ? 'opacity-0 ' : '';

  return (
    <main
      ref={mainRef}
      id="main-content"
      className="relative z-10 min-h-[100svh] px-[var(--grid-gutter)] pb-24 pt-28"
    >
      <div className="grid grid-cols-12 gap-y-12">
        {/* Back link */}
        <div className={`detail-reveal ${hideBeforeAnim}col-span-12 lg:col-start-3 lg:col-span-8`}>
          <TextLink to="/projects" className="text-meta-mono text-[11px]">
            ← {copy.backToAllProjects}
          </TextLink>
        </div>

        {/* Giant title */}
        <div className={`detail-reveal ${hideBeforeAnim}col-span-12`}>
          <h1
            className="font-[family-name:var(--font-display)] font-extrabold lowercase leading-[0.86] tracking-[-0.055em] text-[var(--ink)]"
            style={{ fontSize: 'clamp(3rem, 11vw, 10rem)' }}
          >
            {project.shortTitle}
          </h1>
        </div>

        {/* Meta strip */}
        <div className={`detail-reveal ${hideBeforeAnim}col-span-12 grid grid-cols-2 gap-6 border-y border-[var(--line)] py-6 md:grid-cols-4 lg:col-start-3 lg:col-span-8`}>
          <div>
            <span className="text-meta-mono block text-[10px] text-[var(--ink-faint)]">
              Year
            </span>
            <span className="mt-1 block text-[13px] font-medium text-[var(--ink)]">
              {project.year}
            </span>
          </div>
          <div>
            <span className="text-meta-mono block text-[10px] text-[var(--ink-faint)]">
              Role
            </span>
            <span className="mt-1 block text-[13px] font-medium text-[var(--ink)]">
              {project.role[lang]}
            </span>
          </div>
          <div className="col-span-2">
            <span className="text-meta-mono block text-[10px] text-[var(--ink-faint)]">
              Stack
            </span>
            <span className="mt-1 block text-[13px] text-[var(--ink-muted)]">
              {project.stack.join(' · ')}
            </span>
          </div>
        </div>

        {/* Summary & External Links */}
        <div className={`detail-reveal ${hideBeforeAnim}col-span-12 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:col-start-3 lg:col-span-8`}>
          <p className="text-body-editorial max-w-[46ch] text-[var(--ink-muted)]">
            {project.summary[lang]}
          </p>

          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <OutlinedButton href={project.liveUrl}>
                {copy.liveDemo}
              </OutlinedButton>
            )}
            {project.repoUrl && (
              <OutlinedButton href={project.repoUrl}>
                {copy.repository}
              </OutlinedButton>
            )}
          </div>
        </div>

        {/* Cover Image */}
        <div className="col-span-12 lg:col-start-3 lg:col-span-8">
          <div
            className={
              'detail-cover overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--bg-elevated)] ' +
              (!reducedMotion ? '[clip-path:inset(100%_0%_0%_0%)]' : '')
            }
          >
            <img
              src={project.cover}
              alt={project.title[lang]}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        {/* Narrative: Problem / Solution / Result */}
        {narrative && (
          <div className={`detail-reveal ${hideBeforeAnim}col-span-12 grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-10 md:grid-cols-3 lg:col-start-3 lg:col-span-8`}>
            <div>
              <h2 className="text-meta-mono mb-2 text-[10px] text-[var(--ink-faint)]">
                01 / Problem
              </h2>
              <p className="text-body-editorial text-[var(--ink-muted)]">
                {narrative.problem}
              </p>
            </div>
            <div>
              <h2 className="text-meta-mono mb-2 text-[10px] text-[var(--ink-faint)]">
                02 / Solution
              </h2>
              <p className="text-body-editorial text-[var(--ink-muted)]">
                {narrative.solution}
              </p>
            </div>
            <div>
              <h2 className="text-meta-mono mb-2 text-[10px] text-[var(--ink-faint)]">
                03 / Result
              </h2>
              <p className="text-body-editorial text-[var(--ink-muted)]">
                {narrative.result}
              </p>
            </div>
          </div>
        )}

        {/* Optional Team / Collaborators */}
        {project.team?.length > 0 && (
          <div className={`detail-reveal ${hideBeforeAnim}col-span-12 border-t border-[var(--line)] pt-10 lg:col-start-3 lg:col-span-8`}>
            <h2 className="text-meta-mono mb-6 text-[10px] text-[var(--ink-faint)]">
              {lang === 'id'
                ? `04 / Tim (${project.team.length} Anggota)`
                : `04 / Team (${project.team.length} Members)`}
            </h2>
            <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 md:grid-cols-3">
              {project.team.map((member) => (
                <div key={member.name} className="space-y-0.5">
                  <p className="text-[13px] font-medium text-[var(--ink)]">
                    {member.name}
                  </p>
                  <p className="text-meta-mono text-[10px] text-[var(--accent)]">
                    {member.role}
                  </p>
                  {member.org && (
                    <p className="text-[11px] text-[var(--ink-faint)]">
                      {member.org}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next Project */}
        <div className={`detail-reveal ${hideBeforeAnim}col-span-12 flex items-center justify-between border-t border-[var(--line)] pt-10 lg:col-start-3 lg:col-span-8`}>
          <span className="text-meta-mono text-[10px] text-[var(--ink-faint)]">
            {copy.nextProject}
          </span>
          <OutlinedButton to={`/projects/${nextProject.slug}`}>
            {nextProject.shortTitle}
          </OutlinedButton>
        </div>
      </div>
    </main>
  );
}
