import { siteConfig } from '../../data/site';
import TextLink from '../ui/TextLink';

export default function OutroScene({ lang, lenisRef }) {
  const copy = siteConfig.copy[lang].outro;

  const handleBackToTop = () => {
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="outro"
      data-scene="outro"
      className="relative flex min-h-[60svh] flex-col justify-between border-t border-[var(--line)] px-[var(--grid-gutter)] py-12"
    >
      <div className="my-auto flex justify-center">
        <div className="outro-word font-[family-name:var(--font-display)] text-[clamp(2.5rem,7vw,6rem)] font-extrabold lowercase tracking-[-0.06em] text-[var(--ink)] select-none">
          {siteConfig.wordmark}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
        <span className="text-meta-mono text-[10px] text-[var(--ink-muted)]">
          © {new Date().getFullYear()} {copy.rights}
        </span>

        <TextLink onClick={handleBackToTop} className="text-meta-mono text-[10px]">
          {copy.backToTop} ↑
        </TextLink>
      </div>
    </footer>
  );
}
