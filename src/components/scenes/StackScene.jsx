import { stackGroups, explodedLayers } from '../../data/stack';
import { siteConfig } from '../../data/site';

export default function StackScene({ lang }) {
  const copy = siteConfig.copy[lang].stack;

  return (
    <section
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
              <div key={group.id}>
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
        <div className="col-span-12 lg:col-span-5">
          <p className="text-meta-mono mb-6 text-[10px] text-[var(--ink-faint)]">
            {copy.explodedTitle}
          </p>

          <div className="exploded-stack relative flex flex-col gap-5 pl-5">
            {/* Vertical dotted connector axis */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-1.5 top-4 w-px border-l border-dashed border-[var(--line-strong)] opacity-30"
            />

            {explodedLayers.map((layer, idx) => (
              <div
                key={layer.id}
                className="exploded-layer relative flex items-center justify-between border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-3.5 transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5"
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
