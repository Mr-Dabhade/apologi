import type { MouseEvent } from 'react';
import { APOLOGY_COPY } from '../utils/apologyContent';
import { RevealOnScroll } from './RevealOnScroll';

export function SpecialHighlightSection() {
  return (
    <section
      id="special-highlight"
      aria-labelledby="highlight-heading"
      className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-24 text-center md:py-36"
    >
      {/* Luminous atmospheric backdrop behind the centerpiece statement */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[22rem] w-[42rem] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse, rgba(243, 166, 184, 0.2) 0%, rgba(232, 195, 138, 0.14) 42%, rgba(92, 34, 118, 0.16) 72%, transparent 100%)',
        }}
      />

      <RevealOnScroll className="flex w-full flex-col items-center">
        <div
          aria-hidden="true"
          className="mb-12 h-px w-32 bg-gradient-to-r from-transparent via-[#e8c38a]/55 to-transparent"
        />

        <h2
          id="highlight-heading"
          className="max-w-4xl font-serif text-[clamp(2.2rem,5.2vw,4.35rem)] leading-[1.15] font-medium tracking-[-0.01em] [text-wrap:balance]"
        >
          <span className="block text-[#d9c7d8]/85 sm:inline">
            {APOLOGY_COPY.highlight.mistakePart}{' '}
          </span>
          <span className="romantic-highlight-text mt-2 block sm:mt-0 sm:inline">
            {APOLOGY_COPY.highlight.truthPart}
          </span>
        </h2>

        <p className="mt-8 max-w-xl text-[16px] leading-relaxed font-light tracking-wide text-[#e8d5de] sm:text-lg">
          {APOLOGY_COPY.highlight.subtext}
        </p>

        <div
          aria-hidden="true"
          className="mt-12 h-px w-32 bg-gradient-to-r from-transparent via-[#f3a6b8]/50 to-transparent"
        />
      </RevealOnScroll>
    </section>
  );
}

export function FinalApologySection() {
  return (
    <section
      id="final-apology"
      aria-labelledby="final-apology-heading"
      className="relative z-20 mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 md:py-24"
    >
      <RevealOnScroll>
        <div className="rounded-3xl border border-[#f3a6b8]/18 bg-gradient-to-b from-[#170c24]/90 to-[#10081a]/94 px-7 py-12 text-center shadow-[0_24px_70px_-28px_rgba(0,0,0,0.8)] sm:px-14 sm:py-16">
          <h2
            id="final-apology-heading"
            className="font-serif text-xl font-medium tracking-wide text-[#e8c38a] sm:text-2xl"
          >
            With Respect &amp; Without Pressure
          </h2>

          <p className="mx-auto mt-6 max-w-[58ch] text-[16px] leading-[1.9] font-light text-[#f7eeec] sm:text-[18px]">
            {APOLOGY_COPY.finalApology}
          </p>
        </div>
      </RevealOnScroll>
    </section>
  );
}

interface ClosingSectionProps {
  onCloseWithSmile: (origin: { x: number; y: number }) => void;
}

export function ClosingSection({ onCloseWithSmile }: ClosingSectionProps) {
  const handleClose = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    onCloseWithSmile({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <section
      id="closing-screen"
      aria-labelledby="closing-heading"
      className="relative z-20 mx-auto flex min-h-[72vh] w-full max-w-4xl flex-col items-center justify-center px-6 pt-20 pb-28 text-center"
    >
      <RevealOnScroll className="flex flex-col items-center">
        <p
          id="closing-heading"
          className="gold-rose-glow-text max-w-3xl font-serif text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.2] font-medium italic text-[#fff4f2] [text-wrap:balance]"
        >
          {APOLOGY_COPY.closing.statement}
        </p>

        <div className="mt-12">
          <button
            type="button"
            onClick={handleClose}
            className="btn-smile-outline inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full px-9 py-3.5 text-[15px] font-medium tracking-wide text-[#f9ece7] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f1cf95]"
          >
            {APOLOGY_COPY.closing.cta}
          </button>
        </div>
      </RevealOnScroll>
    </section>
  );
}

interface FarewellScreenProps {
  onReadAgain: () => void;
}

export function FarewellScreen({ onReadAgain }: FarewellScreenProps) {
  return (
    <section
      aria-labelledby="farewell-heading"
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-6 py-24 text-center"
    >
      <div
        aria-hidden="true"
        className="ambient-aura pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[28rem] w-[28rem] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(232, 195, 138, 0.18) 0%, rgba(243, 166, 184, 0.16) 45%, rgba(86, 30, 108, 0.12) 72%, transparent 100%)',
        }}
      />

      <div className="animate-fade-up mx-auto flex max-w-xl flex-col items-center">
        <div
          aria-hidden="true"
          className="mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-[#e8c38a]/30 bg-[#1a0f26]/70 shadow-[0_0_32px_rgba(243,166,184,0.25)]"
        >
          <span className="text-xl" role="img" aria-label="heart">
            ❤️
          </span>
        </div>

        <h1
          id="farewell-heading"
          className="gold-rose-glow-text font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight font-medium text-[#fff5f2] [text-wrap:balance]"
        >
          {APOLOGY_COPY.farewell.headline}
        </h1>

        <p className="mt-5 max-w-md text-[15px] leading-relaxed font-light text-[#d5c2d3] sm:text-base">
          {APOLOGY_COPY.farewell.subtext}
        </p>

        <p className="mt-8 font-serif text-xl italic text-[#f1cf95]/90">
          {APOLOGY_COPY.closing.statement}
        </p>

        <button
          type="button"
          onClick={onReadAgain}
          className="mt-12 min-h-[44px] cursor-pointer rounded-full border border-[#e8c38a]/25 px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#cbb9c9] uppercase transition-colors hover:border-[#f3a6b8]/50 hover:text-[#fff5f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f1cf95]"
        >
          {APOLOGY_COPY.farewell.replayCta}
        </button>
      </div>
    </section>
  );
}
