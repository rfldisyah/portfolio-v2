import { useNavigate } from 'react-router-dom';
import { siteConfig } from '../../data/site';
import { projects } from '../../data/projects';
import OutlinedButton from '../ui/OutlinedButton';
import TextLink from '../ui/TextLink';
import MonoTag from '../ui/MonoTag';
import Slab from '../ui/Slab';

export default function HeroScene({ lang, lenisRef }) {
  const copy = siteConfig.copy[lang];
  const navigate = useNavigate();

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

  return (
    <section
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
        <div className="slab--portrait pointer-events-auto absolute right-[12%] top-[2%] z-10 w-[44vw] max-w-[240px] md:right-[18%] md:top-[4%] md:w-[22vw] md:max-w-[300px]">
          <Slab
            image={siteConfig.avatar}
            alt={copy.name}
            color="var(--slab-graphite)"
            isPortrait
          />
        </div>

        {/* Slab 2: SIPANGAN (in front of letters) */}
        <div className="slab--a pointer-events-auto absolute right-[4%] top-[26%] z-20 w-[50vw] max-w-[270px] md:right-[12%] md:top-[25%] md:w-[25vw] md:max-w-[340px]">
          <Slab
            image={projects[0].cover}
            alt={projects[0].title[lang]}
            color={projects[0].slabColor}
            label={projects[0].shortTitle}
            onClick={() => navigate(`/projects/${projects[0].slug}`)}
          />
        </div>

        {/* Slab 3: VibeSense AI (behind letters) */}
        <div className="slab--b pointer-events-auto absolute right-[14%] top-[52%] z-10 w-[46vw] max-w-[250px] md:right-[20%] md:top-[50%] md:w-[23vw] md:max-w-[310px]">
          <Slab
            image={projects[1].cover}
            alt={projects[1].title[lang]}
            color={projects[1].slabColor}
            label={projects[1].shortTitle}
            onClick={() => navigate(`/projects/${projects[1].slug}`)}
          />
        </div>

        {/* Slab 4: Task Management (desktop only, bottom) */}
        <div className="slab--c pointer-events-auto absolute right-[10%] top-[74%] z-20 hidden w-[21vw] max-w-[280px] md:block">
          <Slab
            image={projects[2].cover}
            alt={projects[2].title[lang]}
            color={projects[2].slabColor}
            label={projects[2].shortTitle}
            onClick={() => navigate(`/projects/${projects[2].slug}`)}
          />
        </div>
      </div>

      {/* Column 3 Editorial Content & Actions */}
      <div className="relative z-30 grid grid-cols-12 items-end gap-y-6">
        <div className="col-span-12 md:col-span-5 lg:col-start-3 lg:col-span-4">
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
          <div className="col-span-12 flex md:col-span-7 md:justify-end lg:col-span-6">
            <MonoTag label={copy.statusAvailable} />
          </div>
        )}
      </div>
    </section>
  );
}
