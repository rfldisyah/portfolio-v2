import { memo, useEffect, useLayoutEffect } from 'react';
import HeroScene from '../components/scenes/HeroScene';
import AboutScene from '../components/scenes/AboutScene';
import StackScene from '../components/scenes/StackScene';
import WorkScene from '../components/scenes/WorkScene';
import ExperienceScene from '../components/scenes/ExperienceScene';
import ContactScene from '../components/scenes/ContactScene';
import OutroScene from '../components/scenes/OutroScene';

const SECTION_LABELS = {
  home: '01 / HOME',
  about: '02 / ABOUT',
  stack: '03 / STACK',
  work: '04 / WORK',
  experience: '05 / EXP',
  contact: '06 / CONTACT',
  outro: '07 / OUTRO',
};

function HomePage({ lang, lenisRef, onActiveSectionChange, introDone = true, onReplayIntro }) {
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

  useEffect(() => {
    const sections = document.querySelectorAll('[data-scene]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-scene');
            if (id && onActiveSectionChange) {
              onActiveSectionChange(id, SECTION_LABELS[id] || '01 / HOME');
            }
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [onActiveSectionChange]);

  return (
    <main id="main-content" className="relative z-10">
      <HeroScene lang={lang} lenisRef={lenisRef} introDone={introDone} />
      <AboutScene lang={lang} />
      <StackScene lang={lang} />
      <WorkScene lang={lang} />
      <ExperienceScene lang={lang} />
      <ContactScene lang={lang} />
      <OutroScene lang={lang} lenisRef={lenisRef} onReplayIntro={onReplayIntro} />
    </main>
  );
}

export default memo(HomePage);
