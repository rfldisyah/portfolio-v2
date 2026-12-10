import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from '../lib/gsap';

function getInitialLang() {
  if (typeof window === 'undefined') return 'en';
  const saved = localStorage.getItem('lang');
  if (saved === 'id' || saved === 'en') return saved;
  return 'en';
}

/**
 * Manages ID/EN language state, `<html lang>`, localStorage persistence,
 * and ScrollTrigger refresh after text length changes.
 */
export function useLang() {
  const [lang, setLangState] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('lang', lang);
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next === 'id' ? 'id' : 'en');
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'id' : 'en'));
  }, []);

  return { lang, setLang, toggleLang };
}
