import { useEffect, useState } from 'react';
import {
  APOLOGY_COPY,
  computeTypedState,
  getTotalCharacters,
  getTypingDelayForChar,
} from '../utils/apologyContent';

interface TypedLetterSectionProps {
  active: boolean;
  instantReveal: boolean;
}

const PARAGRAPHS = APOLOGY_COPY.mainMessageParagraphs;
const TOTAL_CHARS = getTotalCharacters(PARAGRAPHS);

export function TypedLetterSection({ active, instantReveal }: TypedLetterSectionProps) {
  const [revealedChars, setRevealedChars] = useState<number>(() =>
    instantReveal ? TOTAL_CHARS : 0
  );
  const [replayEpoch, setReplayEpoch] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }

    if (instantReveal && replayEpoch === 0) {
      setRevealedChars(TOTAL_CHARS);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion && replayEpoch === 0) {
      setRevealedChars(TOTAL_CHARS);
      return;
    }

    if (revealedChars >= TOTAL_CHARS) {
      return;
    }

    const delay =
      revealedChars === 0
        ? 0
        : getTypingDelayForChar(PARAGRAPHS, revealedChars);

    const timer = window.setTimeout(() => {
      setRevealedChars((prev) => Math.min(prev + 1, TOTAL_CHARS));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [active, instantReveal, revealedChars, replayEpoch]);

  const typed = computeTypedState(PARAGRAPHS, revealedChars);

  const handleRevealAll = () => {
    setRevealedChars(TOTAL_CHARS);
  };

  const handleReplay = () => {
    setReplayEpoch((n) => n + 1);
    setRevealedChars(0);
  };

  return (
    <section
      id="main-message"
      aria-labelledby="letter-heading"
      className="relative z-20 mx-auto w-full max-w-4xl px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="animate-fade-up relative overflow-hidden rounded-3xl border border-[#e8c38a]/20 bg-gradient-to-b from-[#170c24]/92 to-[#0f0819]/94 px-6 py-12 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.85)] sm:px-12 sm:py-16 md:px-16 md:py-20">
        {/* Subtle top rose-gold light seam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#f3a6b8]/55 to-transparent"
        />

        <div className="mx-auto max-w-[64ch]">
          <header className="mb-10 flex items-center justify-between gap-4 border-b border-[#e8c38a]/14 pb-6">
            <h2
              id="letter-heading"
              className="font-serif text-2xl font-medium tracking-wide text-[#f4d8ad] sm:text-[1.75rem]"
            >
              From the Heart
            </h2>
            <span className="text-xs font-normal tracking-[0.14em] text-[#cbb9c9]/75">
              An Honest Note
            </span>
          </header>

          {/* Stacked ghost-text + live typed text prevents layout jump while typing */}
          <div className="grid">
            {/* Invisible height-reserving mirror */}
            <div
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 space-y-7 text-[16px] leading-[1.9] font-light sm:text-[18px]"
            >
              {PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={`ghost-${index}`}
                  className={
                    index === 1
                      ? 'font-serif text-[1.45rem] italic sm:text-[1.7rem]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Live animated letter */}
            <div
              data-testid="typed-letter-body"
              data-typing-done={typed.isDone ? 'true' : 'false'}
              aria-live="polite"
              className="col-start-1 row-start-1 space-y-7 text-[16px] leading-[1.9] font-light text-[#f6ecea] sm:text-[18px]"
            >
              {typed.paragraphs.map((p, index) => {
                const isSecond = index === 1;
                const showCaret = !typed.isDone && p.isActive;
                return (
                  <p
                    key={`typed-${index}`}
                    className={
                      isSecond
                        ? 'font-serif text-[1.45rem] font-normal italic text-[#f5c4d1] sm:text-[1.7rem]'
                        : 'text-[#f6ecea]/95'
                    }
                  >
                    {p.text}
                    {showCaret && <span aria-hidden="true" className="typing-caret" />}
                  </p>
                );
              })}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-end border-t border-[#e8c38a]/12 pt-5">
            {!typed.isDone ? (
              <button
                type="button"
                onClick={handleRevealAll}
                className="min-h-[40px] cursor-pointer px-3 py-2 text-xs font-medium tracking-wide text-[#cbb9c9] transition-colors hover:text-[#f5b4c4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1cf95]"
              >
                Read all at once
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReplay}
                className="min-h-[40px] cursor-pointer px-3 py-2 text-xs font-medium tracking-wide text-[#cbb9c9]/80 transition-colors hover:text-[#f1cf95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1cf95]"
              >
                Replay letter
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
