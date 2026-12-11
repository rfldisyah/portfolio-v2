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
  const [secretToast, setSecretToast] = useState(false);

  // Secret keyboard Easter egg: typing "repal" outside inputs
  useEffect(() => {
    let buffer = '';
    let hideTimer = null;

    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) {
        return;
      }
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-5);
      if (buffer === 'repal') {
        setSecretToast(true);
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(() => setSecretToast(false), 3200);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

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

      {secretToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-[var(--grid-gutter)] z-50 flex items-center gap-2.5 border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 py-2 text-meta-mono text-[11px] lowercase text-[var(--ink)] shadow-lg"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>
            {lang === 'id'
              ? 'ketauan ya manggil repal. hai!'
              : 'caught you typing repal. hi!'}
          </span>
        </div>
      )}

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
