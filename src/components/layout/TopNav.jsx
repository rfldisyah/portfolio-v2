import { useState } from 'react';
import { Mail, Moon, Sun, X } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import { siteConfig } from '../../data/site';

/**
 * Fixed minimal top navigation:
 * - No pill, no border, no background
 * - Links aligned to column 3 on desktop
 * - Mobile (<768px) collapses to a Menu button opening a full-screen overlay
 */
export default function TopNav({
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
  activeId = 'home',
  lenisRef,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = siteConfig.copy[lang];
  const { socials } = siteConfig;
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (id) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef?.current) {
      lenisRef.current.scrollTo(target, { duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navActiveId =
    activeId === 'stack' ? 'about' : activeId === 'outro' ? 'contact' : activeId;

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-40 bg-[var(--bg)]/95 px-[var(--grid-gutter)] py-5 md:bg-[var(--bg)]/80 md:backdrop-blur-md">
        <div className="grid grid-cols-12 items-center">
          {/* Left column (mobile mark / desktop spacer) */}
          <div className="col-span-6 flex items-center gap-3 md:col-span-2">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="text-meta-mono text-[11px] text-[var(--ink)] md:hidden"
            >
              {siteConfig.wordmark}
            </a>
          </div>

          {/* Column 3: Desktop Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden md:col-span-6 md:flex md:items-center md:gap-7"
          >
            {copy.nav.map((item) => {
              const isActive = navActiveId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={
                    'group relative inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ' +
                    (isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]')
                  }
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative inline-block overflow-hidden leading-[1.3]">
                    <span className="block transition-transform duration-[400ms] ease-[var(--ease-out-expo)] group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-full block transition-transform duration-[400ms] ease-[var(--ease-out-expo)] group-hover:-translate-y-full"
                    >
                      {item.label}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Far Right: ID/EN, Theme Toggle, Socials, Mobile Menu */}
          <div className="col-span-6 flex items-center justify-end gap-4 md:col-span-4">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Toggle language"
              className="text-meta-mono min-h-[32px] px-1 text-[11px] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span className={lang === 'id' ? 'text-[var(--ink)] font-semibold' : ''}>
                ID
              </span>
              <span className="mx-1 text-[var(--ink-faint)]">/</span>
              <span className={lang === 'en' ? 'text-[var(--ink)] font-semibold' : ''}>
                EN
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-8 w-8 items-center justify-center text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {isDark ? <Sun size={14} strokeWidth={1.5} /> : <Moon size={14} strokeWidth={1.5} />}
            </button>

            {/* Social icons (desktop) */}
            <div className="hidden items-center gap-3 border-l border-[var(--line)] pl-3 sm:flex">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                <FaGithub size={14} />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                <FaLinkedinIn size={14} />
              </a>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href={`mailto:${socials.email}`}
                aria-label="Email"
                className="text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                <Mail size={14} strokeWidth={1.5} />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="text-meta-mono min-h-[44px] px-2 text-[11px] text-[var(--ink)] md:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-screen Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] px-[var(--grid-gutter)] py-6 md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-meta-mono text-[11px] text-[var(--ink-muted)]">
              {siteConfig.wordmark}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center text-[var(--ink)]"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-col gap-3">
            {copy.nav.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="flex items-baseline gap-4 font-[family-name:var(--font-display)] text-[12vw] font-extrabold lowercase leading-[0.9] tracking-[-0.05em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="text-meta-mono text-[11px] text-[var(--ink-faint)]">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between border-t border-[var(--line)] pt-4">
            <div className="flex items-center gap-5">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <FaGithub size={16} />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <FaLinkedinIn size={16} />
              </a>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href={`mailto:${socials.email}`}
                aria-label="Email"
                className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <Mail size={16} strokeWidth={1.5} />
              </a>
            </div>
            <span className="text-meta-mono text-[10px] text-[var(--ink-faint)]">
              {copy.role}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
