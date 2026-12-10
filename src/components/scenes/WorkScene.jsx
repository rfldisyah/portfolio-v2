import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { siteConfig } from '../../data/site';

export default function WorkScene({ lang }) {
  const copy = siteConfig.copy[lang].work;

  return (
    <section
      id="work"
      data-scene="work"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] py-24"
    >
      {/* Giant display word */}
      <div className="relative z-10 mb-12">
        <div
          aria-hidden="true"
          className="work-word display-lg whitespace-nowrap text-[var(--ink)]"
        >
          {copy.word}
        </div>
        <h2 className="sr-only">{copy.word}</h2>
      </div>

      {/* Asymmetric Collage Grid */}
      <div className="relative z-20 grid grid-cols-12 gap-x-6 gap-y-12">
        {projects.map((project, idx) => {
          const layoutClasses = [
            'col-span-12 md:col-span-6 lg:col-start-3 lg:col-span-5',
            'col-span-12 md:col-span-6 lg:col-span-5 lg:mt-14',
            'col-span-12 md:col-span-6 lg:col-start-3 lg:col-span-4',
            'col-span-12 md:col-span-6 lg:col-span-6 lg:-mt-4',
          ][idx % 4];

          return (
            <article key={project.slug} className={layoutClasses}>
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
                    {project.year} — {project.stack.slice(0, 2).join(', ')}
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
