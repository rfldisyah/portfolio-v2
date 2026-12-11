import { useEffect, useMemo, useRef, useState } from 'react';
import {
  SiDocker,
  SiFigma,
  SiGit,
  SiLaravel,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import {
  constellationEdges,
  constellationNodes,
  stackGroups,
} from '../../data/stack';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const ICON_MAP = {
  react: SiReact,
  ts: SiTypescript,
  tailwind: SiTailwindcss,
  figma: SiFigma,
  node: SiNodedotjs,
  laravel: SiLaravel,
  mysql: SiMysql,
  postgres: SiPostgresql,
  docker: SiDocker,
  git: SiGit,
};

export default function StackScene({ lang }) {
  const copy = siteConfig.copy[lang].stack;
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState(null);

  const nodeMap = useMemo(() => {
    const map = {};
    constellationNodes.forEach((n) => {
      map[n.id] = n;
    });
    return map;
  }, []);

  const connectedIds = useMemo(() => {
    if (!hoveredId) return new Set();
    const set = new Set([hoveredId]);
    constellationEdges.forEach(([a, b]) => {
      if (a === hoveredId) set.add(b);
      if (b === hoveredId) set.add(a);
    });
    return set;
  }, [hoveredId]);

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stack-group',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: MOTION_TOKENS.easeOutExpo,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        '.constellation-node',
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.05,
          ease: MOTION_TOKENS.easeOutExpo,
          scrollTrigger: {
            trigger: '.constellation-stage',
            start: 'top 78%',
          },
        }
      );

      const lines = section.querySelectorAll('.constellation-line');
      lines.forEach((line) => {
        if (typeof line.getTotalLength !== 'function') return;
        const len = line.getTotalLength();
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: MOTION_TOKENS.easeInOut,
          scrollTrigger: {
            trigger: '.constellation-stage',
            start: 'top 78%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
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
              <div key={group.id} className="stack-group">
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

        {/* Right: Interactive Tech Constellation */}
        <div className="col-span-12 lg:col-span-5">
          <div className="constellation-stage relative h-[360px] w-full md:h-[420px]">
            {/* Connecting Lines SVG */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {constellationEdges.map(([fromId, toId]) => {
                const a = nodeMap[fromId];
                const b = nodeMap[toId];
                if (!a || !b) return null;
                const isLit =
                  hoveredId && (fromId === hoveredId || toId === hoveredId);
                const isDimmed = hoveredId && !isLit;

                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    vectorEffect="non-scaling-stroke"
                    stroke={isLit ? 'var(--accent)' : 'var(--line-strong)'}
                    strokeWidth={isLit ? 1.5 : 1}
                    strokeOpacity={isLit ? 0.85 : isDimmed ? 0.05 : 0.16}
                    className="constellation-line transition-all duration-300"
                  />
                );
              })}
            </svg>

            {/* Interactive Tech Nodes */}
            {constellationNodes.map((node) => {
              const Icon = ICON_MAP[node.id];
              const isHovered = hoveredId === node.id;
              const isConnected = connectedIds.has(node.id);
              const isDimmed = hoveredId && !isConnected;

              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId(null)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={
                    'constellation-node group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none ' +
                    (isDimmed ? 'opacity-30 ' : 'opacity-100 ') +
                    'transition-opacity duration-300'
                  }
                  aria-label={node.label}
                >
                  <div
                    className={
                      'flex h-11 w-11 items-center justify-center rounded-full border bg-[var(--bg-elevated)] transition-all duration-300 ease-[var(--ease-out-expo)] md:h-12 md:w-12 ' +
                      (isHovered
                        ? 'scale-115 border-[var(--accent)] text-[var(--accent)] shadow-[0_10px_24px_-10px_rgba(224,112,43,0.45)]'
                        : isConnected
                        ? 'scale-105 border-[var(--accent)]/60 text-[var(--ink)]'
                        : 'border-[var(--line)] text-[var(--ink-muted)] hover:border-[var(--line-strong)]')
                    }
                  >
                    {Icon && <Icon size={18} />}
                  </div>
                  <span
                    className={
                      'text-meta-mono pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap text-[9px] transition-colors duration-200 ' +
                      (isHovered || isConnected
                        ? 'text-[var(--ink)]'
                        : 'text-[var(--ink-faint)]')
                    }
                  >
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
