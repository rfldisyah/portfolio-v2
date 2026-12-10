import { siteConfig } from '../../data/site';
import Slab from '../ui/Slab';

export default function AboutScene({ lang }) {
  const copy = siteConfig.copy[lang].about;

  return (
    <section
      id="about"
      data-scene="about"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] pt-28 pb-0"
    >
      <div className="relative z-20 grid grid-cols-12 items-center gap-y-10">
        {/* Column 3: Two short paragraphs */}
        <div className="col-span-12 space-y-5 md:col-span-6 lg:col-start-3 lg:col-span-4">
          <h2 className="text-meta-mono text-[var(--ink-faint)]">
            02 / {copy.word}
          </h2>
          {copy.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-body-editorial max-w-[34ch] text-[var(--ink-muted)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Center-Right: Portrait Slab */}
        <div className="col-span-12 flex justify-center md:col-span-6 md:justify-end lg:col-span-5 lg:col-start-8">
          <div className="w-[70vw] max-w-[340px] md:w-[30vw] md:max-w-[420px]">
            <Slab
              image={siteConfig.avatar}
              alt={siteConfig.copy[lang].name}
              color="var(--slab-graphite)"
              isPortrait
            />
          </div>
        </div>
      </div>

      {/* Giant cropped wordmark at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mt-12 translate-y-[24%] select-none"
      >
        <div className="about-word display-xl whitespace-nowrap text-[var(--ink)]">
          {copy.word}
        </div>
      </div>
    </section>
  );
}
