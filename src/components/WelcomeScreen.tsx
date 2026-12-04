import type { MouseEvent } from 'react';
import { APOLOGY_COPY } from '../utils/apologyContent';

interface WelcomeScreenProps {
  isOpen: boolean;
  onOpenHeart: (origin: { x: number; y: number }) => void;
}

export function WelcomeScreen({ isOpen, onOpenHeart }: WelcomeScreenProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    onOpenHeart({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <section
      id="welcome"
      aria-labelledby="welcome-heading"
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-6 py-24 text-center"
    >
      {/* Soft radial candlelight aura in deep purple, rose, and champagne gold */}
      <div
        aria-hidden="true"
        className="ambient-aura pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[32rem] w-[32rem] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(233, 141, 165, 0.22) 0%, rgba(124, 52, 138, 0.2) 45%, rgba(232, 195, 138, 0.08) 70%, transparent 100%)',
        }}
      />

      <div className="animate-fade-up mx-auto flex max-w-3xl flex-col items-center">
        {/* Minimal fine-line heart ornament */}
        <div
          aria-hidden="true"
          className="mb-10 flex items-center gap-4 text-[#e8c38a]/80"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#e8c38a]/50" />
          <svg
            width="22"
            height="20"
            viewBox="0 0 24 22"
            fill="none"
            className="drop-shadow-[0_0_12px_rgba(243,166,184,0.65)]"
          >
            <path
              d="M12 20.2C12 20.2 2.2 13.8 2.2 7.2C2.2 4.1 4.6 1.8 7.5 1.8C9.4 1.8 11.1 2.9 12 4.5C12.9 2.9 14.6 1.8 16.5 1.8C19.4 1.8 21.8 4.1 21.8 7.2C21.8 13.8 12 20.2 12 20.2Z"
              stroke="url(#crestGradient)"
              strokeWidth="1.4"
              fill="rgba(243, 166, 184, 0.16)"
            />
            <defs>
              <linearGradient id="crestGradient" x1="2" y1="2" x2="22" y2="20">
                <stop stopColor="#f5b4c4" />
                <stop offset="1" stopColor="#f1cf95" />
              </linearGradient>
            </defs>
          </svg>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#e8c38a]/50" />
        </div>

        <h1
          id="welcome-heading"
          className="gold-rose-glow-text font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.12] font-medium tracking-[-0.01em] text-[#fff6f4] [text-wrap:balance]"
        >
          {APOLOGY_COPY.welcome.headline}
        </h1>

        <p className="mt-6 max-w-lg text-[15px] leading-relaxed font-light text-[#cbb9c9] sm:text-base">
          {APOLOGY_COPY.welcome.subnote}
        </p>

        <div className="mt-12">
          <button
            type="button"
            onClick={handleClick}
            className="btn-heart-glow inline-flex min-h-[54px] cursor-pointer items-center justify-center rounded-full px-9 py-3.5 text-[15px] font-medium tracking-wide text-[#fff8f5] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f1cf95]"
          >
            {APOLOGY_COPY.welcome.cta}
          </button>
        </div>

        {isOpen && (
          <a
            href="#main-message"
            className="animate-fade-up mt-12 inline-flex flex-col items-center gap-2 text-xs tracking-[0.2em] text-[#cbb9c9]/75 uppercase transition-colors hover:text-[#f5b4c4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f1cf95]"
          >
            <span>Scroll gently</span>
            <span
              aria-hidden="true"
              className="block h-8 w-px bg-gradient-to-b from-[#e8c38a]/65 to-transparent"
            />
          </a>
        )}
      </div>
    </section>
  );
}
