import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import GridLines from './components/layout/GridLines';
import TopNav from './components/layout/TopNav';
import LeftRail from './components/layout/LeftRail';
import ScrollProgress from './components/layout/ScrollProgress';
import CustomCursor from './components/layout/CustomCursor';
import GrainOverlay from './components/layout/GrainOverlay';
import IntroScene from './components/scenes/IntroScene';
import HomePage from './pages/HomePage';
import ProjectsArchivePage from './pages/ProjectsArchivePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import { useTheme } from './hooks/useTheme';
import { useLang } from './hooks/useLang';
import { useLenis } from './hooks/useLenis';

function AppShell() {
  const { isDark, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLang();
  const lenisRef = useLenis(true);

  useEffect(() => {
    const defaultTitle = 'Refaldi Julidinsyah — Fullstack Developer';
    const awayTitle =
      lang === 'id' ? 'eh, jangan pergi :(' : "hey, don't leave :(";

    const onVisibilityChange = () => {
      document.title = document.hidden ? awayTitle : defaultTitle;
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      document.title = defaultTitle;
    };
  }, [lang]);

  const location = useLocation();
  const [introDone, setIntroDone] = useState(
    () =>
      location.pathname !== '/' ||
      sessionStorage.getItem('refaldi_intro_played') === '1'
  );
  const [activeId, setActiveId] = useState('home');
  const [activeLabel, setActiveLabel] = useState('01 / HOME');

  const handleReplayIntro = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
    setIntroDone(false);
  }, [lenisRef]);

  const handleActiveSectionChange = useCallback((id, label) => {
    setActiveId(id);
    setActiveLabel(label);
  }, []);

  const isProjectsRoute = location.pathname.startsWith('/projects');
  const effectiveActiveId = isProjectsRoute ? 'work' : activeId;
  const effectiveActiveLabel = isProjectsRoute ? '04 / WORK' : activeLabel;

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[var(--line-strong)] focus:bg-[var(--bg)] focus:px-3 focus:py-2 focus:text-[12px] focus:text-[var(--ink)]"
      >
        Skip to content
      </a>

      {!introDone && <IntroScene lang={lang} onComplete={() => setIntroDone(true)} />}

      <GridLines />
      <TopNav
        lang={lang}
        onToggleLang={toggleLang}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        activeId={effectiveActiveId}
        lenisRef={lenisRef}
      />
      <LeftRail activeSection={effectiveActiveLabel} />
      <ScrollProgress />
      <CustomCursor />
      <GrainOverlay />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              lang={lang}
              lenisRef={lenisRef}
              introDone={introDone}
              onActiveSectionChange={handleActiveSectionChange}
              onReplayIntro={handleReplayIntro}
            />
          }
        />
        <Route path="/projects" element={<ProjectsArchivePage lang={lang} lenisRef={lenisRef} />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage lang={lang} lenisRef={lenisRef} />} />
        <Route path="*" element={<NotFoundPage lang={lang} />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
