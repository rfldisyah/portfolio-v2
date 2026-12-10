import { useEffect, useRef, useState } from 'react';
import { gsap, MOTION_TOKENS } from '../../lib/gsap';
import { siteConfig } from '../../data/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SESSION_KEY = 'refaldi_intro_played';

export default function IntroScene({ onComplete }) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      const t = setTimeout(() => {
        sessionStorage.setItem(SESSION_KEY, '1');
        onComplete?.();
      }, 250);
      return () => clearTimeout(t);
    }

    const alreadyPlayed = sessionStorage.getItem(SESSION_KEY) === '1';
    const ctx = gsap.context(() => {
      const letters = rootRef.current?.querySelectorAll('.intro-letter');
      const glitchLetters = rootRef.current?.querySelectorAll('.intro-glitch');
      const countObj = { val: 0 };

      // Fast version (<= 0.6s) on repeat visit in the same session
      if (alreadyPlayed) {
        setCounter(100);
        const tl = gsap.timeline({
          onComplete: () => onComplete?.(),
        });
        tl.fromTo(
          letters,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.3,
            stagger: 0.02,
            ease: MOTION_TOKENS.easeOutExpo,
          }
        ).to(rootRef.current, {
          opacity: 0,
          duration: 0.25,
          ease: MOTION_TOKENS.easeInOut,
        });
        return;
      }

      // Full intro (<= 2.4s)
      const tl = gsap.timeline({ paused: true });

      tl.to(
        countObj,
        {
          val: 100,
          duration: 1.1,
          ease: 'power2.out',
          onUpdate: () => setCounter(Math.round(countObj.val)),
        },
        0
      )
        .fromTo(
          letters,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: MOTION_TOKENS.staggerLetter,
            ease: MOTION_TOKENS.easeOutExpo,
          },
          0.15
        )
        // 3-frame clip-path slice glitch on 2 letters
        .to(
          glitchLetters,
          {
            clipPath: 'inset(15% 0 40% 0)',
            x: 3,
            duration: 0.06,
            ease: 'steps(1)',
          },
          0.55
        )
        .to(
          glitchLetters,
          {
            clipPath: 'inset(50% 0 10% 0)',
            x: -3,
            duration: 0.06,
            ease: 'steps(1)',
          },
          0.61
        )
        .to(
          glitchLetters,
          {
            clipPath: 'inset(0% 0 0% 0)',
            x: 0,
            duration: 0.06,
            ease: 'steps(1)',
          },
          0.67
        )
        // Scale wordmark up toward hero scale and fade out overlay
        .to(
          '.intro-wordmark',
          {
            scale: 3.4,
            opacity: 0,
            duration: 0.65,
            ease: MOTION_TOKENS.easeOutExpo,
          },
          1.25
        )
        .to(
          '.intro-counter',
          {
            opacity: 0,
            duration: 0.3,
          },
          1.2
        )
        .to(
          rootRef.current,
          {
            opacity: 0,
            duration: 0.35,
            ease: MOTION_TOKENS.easeInOut,
            onComplete: () => {
              sessionStorage.setItem(SESSION_KEY, '1');
              onComplete?.();
            },
          },
          1.75
        );

      // Wait for fonts + hero images with a 4s hard timeout
      let started = false;
      const start = () => {
        if (started) return;
        started = true;
        tl.play();
      };

      const hardTimeout = setTimeout(start, 4000);
      const fontsReady = document.fonts?.ready || Promise.resolve();
      fontsReady.then(() => {
        clearTimeout(hardTimeout);
        start();
      });

      return () => clearTimeout(hardTimeout);
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete, reducedMotion]);

  const chars = siteConfig.wordmark.split('');

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] px-[var(--grid-gutter)] py-8"
    >
      <div />

      <div className="intro-wordmark flex justify-center overflow-hidden">
        <div
          className="flex font-[family-name:var(--font-display)] font-extrabold lowercase tracking-[-0.065em] text-[var(--ink)] select-none"
          style={{ fontSize: 'clamp(3rem, 7vw, 7rem)', lineHeight: 0.9 }}
        >
          {chars.map((char, i) => {
            const isGlitch = i === 1 || i === 4;
            return (
              <span key={i} className="inline-block overflow-hidden">
                <span
                  className={
                    'intro-letter inline-block ' +
                    (isGlitch ? 'intro-glitch' : '')
                  }
                >
                  {char}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      <div className="intro-counter text-meta-mono text-[11px] text-[var(--ink-muted)]">
        {String(counter).padStart(3, '0')} → 100
      </div>
    </div>
  );
}
