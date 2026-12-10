import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function IntroScene({ onComplete, lang = 'id' }) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef(null);
  const counterRef = useRef(null);
  const tlRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  const [word, setWord] = useState('repal?');
  const [subText, setSubText] = useState('');

  const subCopy =
    lang === 'en'
      ? { same: '(yes, same person.)', scroll: 'just scroll. ↓' }
      : { same: '(iya, orangnya sama.)', scroll: 'scroll aja. ↓' };

  const subSameRef = useRef(subCopy.same);
  const subScrollRef = useRef(subCopy.scroll);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    subSameRef.current = subCopy.same;
    subScrollRef.current = subCopy.scroll;
  }, [subCopy.same, subCopy.scroll]);

  const handleSkip = useCallback(() => {
    tlRef.current?.kill();
    sessionStorage.setItem('refaldi_intro_played', '1');
    if (!rootRef.current) {
      onCompleteRef.current?.();
      return;
    }
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: MOTION_TOKENS.easeInOut,
      onComplete: () => onCompleteRef.current?.(),
    });
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      const t = setTimeout(() => onCompleteRef.current?.(), 250);
      return () => clearTimeout(t);
    }

    let cancelled = false;

    const ctx = gsap.context(() => {
      const countObj = { val: 0 };
      const tl = gsap.timeline();
      tlRef.current = tl;

      tl.to(
        countObj,
        {
          val: 100,
          duration: 3.1,
          ease: 'power2.out',
          onUpdate: () => {
            if (!cancelled && counterRef.current) {
              counterRef.current.textContent = `${String(Math.round(countObj.val)).padStart(3, '0')} → 100`;
            }
          },
        },
        0
      )
        // Beat 1: Clean entrance of "repal?"
        .fromTo(
          '.intro-wordmark',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: MOTION_TOKENS.easeOutExpo },
          0.05
        )
        // Beat 2: Smooth exit of "repal?" -> entrance of "refaldi."
        .to(
          '.intro-wordmark',
          { y: -14, opacity: 0, duration: 0.22, ease: MOTION_TOKENS.easeInOut },
          0.85
        )
        .call(
          () => {
            if (!cancelled) setWord('refaldi.');
          },
          [],
          1.07
        )
        .fromTo(
          '.intro-wordmark',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: MOTION_TOKENS.easeOutExpo },
          1.09
        )
        // Beat 3: "(iya, orangnya sama.)"
        .call(
          () => {
            if (!cancelled) setSubText(subSameRef.current);
          },
          [],
          1.5
        )
        .fromTo(
          '.intro-subline',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: MOTION_TOKENS.easeOutExpo },
          1.52
        )
        .to(
          '.intro-subline',
          { y: -8, opacity: 0, duration: 0.22, ease: MOTION_TOKENS.easeInOut },
          2.4
        )
        // Beat 4: "scroll aja. ↓"
        .call(
          () => {
            if (!cancelled) setSubText(subScrollRef.current);
          },
          [],
          2.62
        )
        .fromTo(
          '.intro-subline',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: MOTION_TOKENS.easeOutExpo },
          2.64
        )
        // Smooth crossfade into Hero (no blank gap)
        .to(
          '.intro-center-stack',
          {
            scale: 1.45,
            opacity: 0,
            duration: 0.45,
            ease: MOTION_TOKENS.easeOutExpo,
          },
          3.35
        )
        .to('.intro-counter, .intro-skip', { opacity: 0, duration: 0.2 }, 3.3)
        .call(
          () => {
            if (!cancelled) {
              sessionStorage.setItem('refaldi_intro_played', '1');
              onCompleteRef.current?.();
            }
          },
          [],
          3.45
        );
    }, rootRef);

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [reducedMotion]);

  const isScrollPrompt = subText === subCopy.scroll;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] px-[var(--grid-gutter)] py-8"
    >
      {/* Top-right Skip button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSkip}
          className="intro-skip text-meta-mono cursor-pointer text-[11px] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          skip →
        </button>
      </div>

      {/* Center 4-Beat Stack */}
      <div className="intro-center-stack flex w-full flex-col items-center justify-center">
        <div
          className="intro-wordmark flex justify-center font-[family-name:var(--font-display)] font-extrabold lowercase tracking-[-0.06em] text-[var(--ink)] opacity-0 select-none"
          style={{ fontSize: 'clamp(3rem, 7vw, 7rem)', lineHeight: 0.98 }}
        >
          {word.split('').map((char, i) => (
            <span
              key={`${word}-${i}`}
              className={
                'inline-block ' +
                (char === '?' || char === '.' ? 'text-[var(--accent)]' : '')
              }
            >
              {char}
            </span>
          ))}
        </div>

        <div className="mt-4 flex h-7 w-full items-center justify-center">
          <p
            className={
              'intro-subline text-meta-mono text-[12px] lowercase tracking-[0.06em] opacity-0 ' +
              (isScrollPrompt ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]')
            }
          >
            {subText}
          </p>
        </div>
      </div>

      <div
        ref={counterRef}
        className="intro-counter text-meta-mono text-[11px] text-[var(--ink-muted)]"
      >
        000 → 100
      </div>
    </div>
  );
}
