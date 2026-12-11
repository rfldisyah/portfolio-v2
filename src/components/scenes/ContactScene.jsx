import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import OutlinedButton from '../ui/OutlinedButton';
import DisplayWord from '../ui/DisplayWord';

export default function ContactScene({ lang }) {
  const copy = siteConfig.copy[lang].contact;
  const email = siteConfig.socials.email;
  const sectionRef = useRef(null);
  const emailRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [copiedCount, setCopiedCount] = useState(0);
  const [showCopied, setShowCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const [formOpen, setFormOpen] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null,
  });
  const formRef = useRef(null);
  const statusTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const scheduleStatusReset = () => {
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = setTimeout(() => {
      setStatus((prev) => ({ ...prev, success: false }));
    }, 8000);
  };

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Blueprint SVG stroke draw
      const paths = section.querySelectorAll('.blueprint path, .blueprint rect');
      paths.forEach((p) => {
        if (typeof p.getTotalLength !== 'function') return;
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(p, {
          strokeDashoffset: 0,
          duration: MOTION_TOKENS.durScene,
          ease: MOTION_TOKENS.easeBlueprint,
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
          },
        });
      });
    }, sectionRef);

    // Magnetic hover on email link (desktop fine pointer only)
    const emailEl = emailRef.current;
    const isFine = window.matchMedia?.('(pointer: fine)').matches;
    let onMove = null;
    let onLeave = null;

    if (emailEl && isFine) {
      const xTo = gsap.quickTo(emailEl, 'x', { duration: 0.4, ease: 'power3.out' });
      const yTo = gsap.quickTo(emailEl, 'y', { duration: 0.4, ease: 'power3.out' });

      onMove = (e) => {
        const rect = emailEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const maxPull = 14;
        xTo(Math.max(-maxPull, Math.min(maxPull, dx * 0.12)));
        yTo(Math.max(-maxPull, Math.min(maxPull, dy * 0.25)));
      };

      onLeave = () => {
        xTo(0);
        yTo(0);
      };

      emailEl.addEventListener('mousemove', onMove);
      emailEl.addEventListener('mouseleave', onLeave);
    }

    return () => {
      ctx.revert();
      if (emailEl && onMove && onLeave) {
        emailEl.removeEventListener('mousemove', onMove);
        emailEl.removeEventListener('mouseleave', onLeave);
      }
    };
  }, [reducedMotion, lang]);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopiedCount((prev) => prev + 1);
    setShowCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setShowCopied(false), 2200);
  };

  const copiedMessage =
    copiedCount <= 1
      ? copy.copied
      : copiedCount === 2
      ? lang === 'id'
        ? 'iya, udah kesalin kok'
        : "yes, it's already copied"
      : lang === 'id'
      ? 'tinggal Ctrl+V ya :)'
      : 'just hit Ctrl+V :)';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot) return;

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ submitting: false, success: false, error: copy.form.errorRequired });
      return;
    }

    setStatus({ submitting: true, success: false, error: null });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setTimeout(() => {
        setStatus({ submitting: false, success: true, error: null });
        setFormData({ name: '', email: '', message: '' });
        scheduleStatusReset();
      }, 600);
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setStatus({ submitting: false, success: true, error: null });
      setFormData({ name: '', email: '', message: '' });
      scheduleStatusReset();
    } catch (err) {
      setStatus({
        submitting: false,
        success: false,
        error: err?.text || 'Failed to send message.',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-scene="contact"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-[var(--grid-gutter)] py-24"
    >
      {/* Top-right Blueprint SVG (Slab Wireframe) */}
      <svg
        aria-hidden="true"
        className="blueprint pointer-events-none absolute right-[6%] top-20 hidden h-28 w-44 text-[var(--ink-faint)] md:block"
        viewBox="0 0 180 110"
        fill="none"
      >
        <path
          d="M28 45 C28 32, 42 22, 60 20 L132 14 C150 12, 162 22, 160 36 L148 76 C146 88, 132 96, 114 98 L42 102 C24 103, 14 92, 18 78 Z"
          stroke="currentColor"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M20 74 L148 68"
          stroke="currentColor"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Top Row: Headline, Email, Send message button */}
      <div className="relative z-20 grid grid-cols-12 pt-8">
        <div className="col-span-12 lg:col-start-3 lg:col-span-7">
          <p className="text-body-editorial mb-4 text-[var(--ink-muted)]">
            {copy.headline}
          </p>

          <div className="mb-8 flex flex-wrap items-baseline gap-4">
            <a
              ref={emailRef}
              href={`mailto:${email}`}
              onClick={handleCopyEmail}
              className="contact-email group relative inline-block font-[family-name:var(--font-display)] text-[clamp(1.4rem,3.6vw,3rem)] font-bold tracking-[-0.03em] text-[var(--ink)] underline decoration-[var(--line-strong)] decoration-1 underline-offset-8 transition-colors hover:decoration-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {email}
            </a>
            {showCopied && (
              <span className="text-meta-mono text-[10px] lowercase text-[var(--accent)]">
                {copiedMessage}
              </span>
            )}
          </div>

          <OutlinedButton onClick={() => setFormOpen((prev) => !prev)}>
            {copy.sendMessage}
          </OutlinedButton>

          {/* Minimal Inline Editorial Form */}
          {formOpen && (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-8 max-w-lg space-y-4 border-t border-[var(--line)] pt-6"
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <input
                type="hidden"
                name="title"
                value="Portfolio Contact"
              />
              <input
                type="hidden"
                name="time"
                value={new Date().toLocaleString('id-ID')}
              />

              <div>
                <label htmlFor="contact-name" className="text-meta-mono mb-1.5 block text-[10px] text-[var(--ink-faint)]">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={copy.form.namePlaceholder}
                  className="w-full border border-[var(--line)] bg-transparent px-3 py-2.5 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--line-strong)] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="text-meta-mono mb-1.5 block text-[10px] text-[var(--ink-faint)]">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={copy.form.emailPlaceholder}
                  className="w-full border border-[var(--line)] bg-transparent px-3 py-2.5 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--line-strong)] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-meta-mono mb-1.5 block text-[10px] text-[var(--ink-faint)]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={copy.form.messagePlaceholder}
                  className="w-full resize-none border border-[var(--line)] bg-transparent px-3 py-2.5 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--line-strong)] focus:outline-none"
                />
              </div>

              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <OutlinedButton
                  type="submit"
                  disabled={status.submitting}
                  className="shrink-0"
                >
                  {status.submitting ? copy.form.sending : copy.form.submit}
                </OutlinedButton>

                <div aria-live="polite" className="text-[12px]">
                  {status.error && (
                    <span className="text-red-500">{status.error}</span>
                  )}
                  {status.success && (
                    <div className="text-meta-mono space-y-0.5 text-[10px] lowercase leading-[1.55]">
                      <p className="text-[var(--accent)]">{copy.form.successLine1}</p>
                      <p className="text-[var(--ink-muted)]">{copy.form.successLine2}</p>
                    </div>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Giant Display Word */}
      <div className="relative z-10 my-10">
        <DisplayWord word={copy.word} className="display-lg" />
        <h2 className="sr-only">{copy.word}</h2>
      </div>

      {/* Bottom Blueprint SVG (Laptop Wireframe) */}
      <div className="relative z-20 flex justify-center md:justify-end">
        <svg
          aria-hidden="true"
          className="blueprint h-24 w-48 text-[var(--ink-faint)]"
          viewBox="0 0 200 100"
          fill="none"
        >
          <rect
            x="38"
            y="14"
            width="124"
            height="62"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M22 76 L178 76 L190 88 L10 88 Z"
            stroke="currentColor"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </section>
  );
}
