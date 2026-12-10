import { experiences } from '../../data/experience';
import { siteConfig } from '../../data/site';

export default function ExperienceScene({ lang }) {
  const word = siteConfig.copy[lang].experience.word;
  const items = experiences[lang];

  return (
    <section
      id="experience"
      data-scene="experience"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] py-24"
    >
      {/* Giant Display Word */}
      <div className="relative z-10 mb-14">
        <div
          aria-hidden="true"
          className="exp-word display-lg text-[var(--ink)] md:whitespace-nowrap"
          style={{ fontSize: 'clamp(3.6rem, 15vw, 17rem)' }}
        >
          {word}
        </div>
        <h2 className="sr-only">{word}</h2>
      </div>

      {/* Minimal Timeline at Column 3 */}
      <div className="relative z-20 grid grid-cols-12">
        <div className="exp-axis relative col-span-12 border-l border-[var(--line)] pl-6 lg:col-start-3 lg:col-span-8 lg:pl-10">
          <div className="divide-y divide-[var(--line)]">
            {items.map((item, idx) => (
              <article
                key={idx}
                className="exp-row grid grid-cols-1 gap-4 py-8 first:pt-2 last:pb-2 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <span className="text-meta-mono text-[11px] text-[var(--ink-muted)]">
                    {item.period}
                  </span>
                </div>
                <div className="md:col-span-8">
                  <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                    {item.role}
                  </h3>
                  <p className="text-meta-mono mt-1 text-[10px] text-[var(--accent)]">
                    {item.org}
                  </p>
                  <p className="text-body-editorial mt-3 max-w-[48ch] text-[var(--ink-muted)]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
