import { useState, type MouseEvent } from 'react';
import { APOLOGY_COPY } from '../utils/apologyContent';
import { RevealOnScroll } from './RevealOnScroll';

interface GiftBoxSectionProps {
  onGiftOpenBurst: (origin: { x: number; y: number }) => void;
}

function RoseBouquetArtwork() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-32 w-40 drop-shadow-[0_12px_24px_rgba(233,141,165,0.28)]"
    >
      {/* Stems & leaves */}
      <path
        d="M90 128 C88 100, 82 78, 72 54"
        stroke="#4f7a5a"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M90 128 C91 98, 92 74, 92 44"
        stroke="#5c8d67"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M90 128 C94 102, 102 80, 112 56"
        stroke="#4b7556"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M84 96 C66 92, 58 80, 62 72 C74 74, 82 84, 84 96 Z"
        fill="#3e664a"
      />
      <path
        d="M96 94 C114 90, 122 78, 118 70 C106 72, 98 82, 96 94 Z"
        fill="#497556"
      />

      {/* Left rose */}
      <g transform="translate(68, 52)">
        <circle r="19" fill="#9f2b4e" />
        <circle cx="-3" cy="-2" r="14" fill="#c73d65" />
        <circle cx="2" cy="1" r="10" fill="#e26286" />
        <path
          d="M-5 -2 C-2 -8, 6 -7, 6 -1 C6 4, -2 6, -5 2"
          stroke="#ffd4df"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Right rose */}
      <g transform="translate(114, 54)">
        <circle r="18" fill="#8f2447" />
        <circle cx="2" cy="-2" r="13.5" fill="#bc375e" />
        <circle cx="-1" cy="1" r="9.5" fill="#de5d82" />
        <path
          d="M-4 -1 C-1 -6, 5 -6, 5 0 C5 4, -1 5, -4 2"
          stroke="#ffd4df"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Center hero rose */}
      <g transform="translate(91, 38)">
        <circle r="22" fill="#a8244b" />
        <circle cx="-2" cy="-2" r="16.5" fill="#d43f6b" />
        <circle cx="2" cy="1" r="12" fill="#ef6d92" />
        <circle cx="0" cy="0" r="6.5" fill="#f9a3bc" />
        <path
          d="M-6 -2 C-3 -9, 7 -8, 7 -1 C7 5, -2 7, -6 3"
          stroke="#ffe5ec"
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Champagne ribbon tie */}
      <path
        d="M78 106 Q90 112 102 106"
        stroke="#f1cf95"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M90 109 C82 117, 74 123, 72 128"
        stroke="#e8c38a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M90 109 C98 117, 106 123, 108 128"
        stroke="#e8c38a"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChocolateBoxArtwork() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-32 w-40 drop-shadow-[0_12px_24px_rgba(232,195,138,0.22)]"
    >
      {/* Velvet truffle tray */}
      <rect
        x="26"
        y="30"
        width="128"
        height="86"
        rx="16"
        fill="#271226"
        stroke="#e8c38a"
        strokeOpacity="0.45"
        strokeWidth="1.6"
      />
      <rect
        x="34"
        y="38"
        width="112"
        height="70"
        rx="11"
        fill="#1a0b1b"
        stroke="#f3a6b8"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* Row 1 truffles */}
      {/* Dark gold-drizzled truffle */}
      <g transform="translate(56, 57)">
        <circle r="13" fill="#4b2618" />
        <circle cx="-3" cy="-3" r="4" fill="#6d3a26" opacity="0.55" />
        <path
          d="M-8 -4 Q0 -8 8 -2 M-9 2 Q0 -1 9 4"
          stroke="#f1cf95"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Heart-shaped rose truffle */}
      <g transform="translate(90, 58)">
        <path
          d="M0 11 C0 11 -13 2 -13 -4.5 C-13 -9 -9.5 -12 -5.5 -12 C-2.5 -12 -0.5 -10 0 -8 C0.5 -10 2.5 -12 5.5 -12 C9.5 -12 13 -9 13 -4.5 C13 2 0 11 0 11 Z"
          fill="#632920"
        />
        <path
          d="M-6 -4 Q0 -7 6 -2"
          stroke="#f5b4c4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Square praline */}
      <g transform="translate(124, 57)">
        <rect x="-12" y="-12" width="24" height="24" rx="6" fill="#5b301d" />
        <rect
          x="-8"
          y="-8"
          width="16"
          height="16"
          rx="4"
          stroke="#e8c38a"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <circle r="2.6" fill="#f1cf95" />
      </g>

      {/* Row 2 truffles */}
      <g transform="translate(56, 89)">
        <rect x="-12" y="-12" width="24" height="24" rx="6" fill="#6a3621" />
        <path
          d="M-8 6 L8 -6"
          stroke="#f5b4c4"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      <g transform="translate(90, 89)">
        <circle r="13" fill="#462215" />
        <circle cx="-3" cy="-3" r="3.5" fill="#703d29" opacity="0.5" />
        <circle cx="2" cy="-1" r="2.2" fill="#f1cf95" />
        <circle cx="-4" cy="3" r="1.6" fill="#f5b4c4" />
        <circle cx="5" cy="4" r="1.4" fill="#f1cf95" />
      </g>

      <g transform="translate(124, 90)">
        <path
          d="M0 10 C0 10 -12 1.5 -12 -4.5 C-12 -8.5 -8.5 -11.5 -5 -11.5 C-2.2 -11.5 -0.4 -9.5 0 -7.5 C0.4 -9.5 2.2 -11.5 5 -11.5 C8.5 -11.5 12 -8.5 12 -4.5 C12 1.5 0 10 0 10 Z"
          fill="#76362b"
        />
        <path
          d="M-5 -3 Q0 -6 5 -1"
          stroke="#f1cf95"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

const EMERGING_BOX_TOKENS = [
  { icon: '🌹', txMid: '-36px', txEnd: '-78px', delay: '60ms' },
  { icon: '🍫', txMid: '36px', txEnd: '78px', delay: '140ms' },
  { icon: '🥺', txMid: '-16px', txEnd: '-38px', delay: '220ms' },
  { icon: '❤️', txMid: '16px', txEnd: '38px', delay: '300ms' },
  { icon: '💐', txMid: '0px', txEnd: '0px', delay: '380ms' },
] as const;

export function GiftBoxSection({ onGiftOpenBurst }: GiftBoxSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleGift = (event: MouseEvent<HTMLButtonElement>) => {
    const nextOpen = !isOpen;
    if (nextOpen) {
      const rect = event.currentTarget.getBoundingClientRect();
      onGiftOpenBurst({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }
    setIsOpen(nextOpen);
  };

  const gift = APOLOGY_COPY.giftBox;

  return (
    <section
      id="gift-box"
      data-testid="gift-box-section"
      data-gift-open={isOpen ? 'true' : 'false'}
      aria-labelledby="gift-box-heading"
      className="relative z-20 mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 md:py-24"
    >
      <RevealOnScroll>
        <div className="relative overflow-visible rounded-3xl border border-[#e8c38a]/22 bg-gradient-to-b from-[#1a0d28]/92 to-[#10071a]/95 px-6 py-12 text-center shadow-[0_30px_90px_-30px_rgba(0,0,0,0.88)] sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-[#f1cf95]/60 to-transparent"
          />

          <h2
            id="gift-box-heading"
            className="gold-rose-glow-text font-serif text-[clamp(1.9rem,4vw,2.85rem)] leading-tight font-medium text-[#fff5f2] [text-wrap:balance]"
          >
            {gift.sectionTitle}
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed font-light text-[#d5c2d3]">
            {isOpen ? gift.jokeNote : gift.closedIntro}
          </p>

          {/* Interactive Luxury Velvet Gift Box */}
          <div className="mt-10 flex flex-col items-center">
            <button
              type="button"
              onClick={handleToggleGift}
              aria-expanded={isOpen}
              aria-label={isOpen ? gift.closeCta : gift.openCta}
              className="group relative flex w-full max-w-sm cursor-pointer flex-col items-center rounded-3xl px-4 pt-12 pb-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f1cf95]"
            >
              {/* Soft rose-gold ambient halo behind the gift box */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 -z-10 rounded-full blur-3xl transition-opacity duration-500"
                style={{
                  opacity: isOpen ? 0.92 : 0.55,
                  background:
                    'radial-gradient(circle, rgba(243, 166, 184, 0.3) 0%, rgba(232, 195, 138, 0.22) 45%, transparent 75%)',
                }}
              />

              {/* Items visibly popping UP & OUT of the open box mouth and growing in size */}
              {isOpen && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-14 left-1/2 z-10 flex -translate-x-1/2 items-center justify-center"
                >
                  {EMERGING_BOX_TOKENS.map((token) => (
                    <span
                      key={token.icon}
                      className="animate-gift-pop-out absolute text-3xl drop-shadow-[0_6px_14px_rgba(243,166,184,0.55)]"
                      style={{
                        animationDelay: token.delay,
                        ['--tx-mid' as string]: token.txMid,
                        ['--tx-end' as string]: token.txEnd,
                      }}
                    >
                      {token.icon}
                    </span>
                  ))}
                </div>
              )}

              {/* Satin Ribbon Bow + Lid (swings open smoothly when clicked) */}
              <div
                className={`relative z-20 flex w-full max-w-[276px] flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? '-translate-y-11 -rotate-12 scale-95 opacity-95'
                    : 'translate-y-0 rotate-0 group-hover:-translate-y-1.5'
                }`}
              >
                {/* Bow Loops */}
                <div aria-hidden="true" className="relative -mb-2 flex items-end justify-center">
                  <span className="h-7 w-10 -rotate-24 rounded-full border-2 border-[#f1cf95] bg-gradient-to-br from-[#f5b4c4]/55 to-[#e8c38a]/35 shadow-[0_0_18px_rgba(241,207,149,0.4)]" />
                  <span className="z-10 -mx-2 mb-0.5 h-5 w-5 rounded-full border border-[#fff2d6] bg-gradient-to-br from-[#f5b4c4] to-[#e8c38a] shadow-[0_0_14px_rgba(243,166,184,0.6)]" />
                  <span className="h-7 w-10 rotate-24 rounded-full border-2 border-[#f1cf95] bg-gradient-to-bl from-[#f5b4c4]/55 to-[#e8c38a]/35 shadow-[0_0_18px_rgba(241,207,149,0.4)]" />
                </div>

                {/* Gift Box Lid */}
                <div className="relative flex h-12 w-full items-center justify-center rounded-2xl border border-[#f1cf95]/45 bg-gradient-to-r from-[#3f163c] via-[#5e1f4d] to-[#3c1539] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-b from-[#f5d8a3] via-[#f3a6b8] to-[#e0b26d] opacity-90"
                  />
                  <span className="relative z-10 rounded-md bg-[#180a22]/88 px-3 py-0.5 text-xs font-medium tracking-wide text-[#fbe5be] shadow-sm">
                    {isOpen ? 'Opened with Love ❤️' : gift.boxLabel}
                  </span>
                </div>
              </div>

              {/* Gift Box Body — completely mystery/spoiler-free while closed */}
              <div className="relative z-10 -mt-1.5 w-full max-w-[254px] overflow-hidden rounded-b-2xl border border-t-0 border-[#e8c38a]/32 bg-gradient-to-b from-[#2f1130] via-[#240d28] to-[#1a091f] px-4 pt-6 pb-6 shadow-[0_24px_50px_-16px_rgba(0,0,0,0.9)]">
                {/* Warm golden light spilling out of the top inside of the box when opened */}
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#f5d8a3]/45 via-[#f3a6b8]/20 to-transparent"
                  />
                )}

                {/* Vertical satin ribbon */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-b from-[#e8c38a]/85 via-[#f3a6b8]/80 to-[#d4a35d]/85"
                />

                {/* Sealed mystery label when closed; heartfelt sorry seal once opened */}
                <div className="relative z-10 mx-auto rounded-xl border border-[#f1cf95]/40 bg-[#13081c]/95 px-4 py-4 shadow-[0_10px_28px_rgba(0,0,0,0.65)]">
                  <p className="font-serif text-lg font-medium tracking-wide text-[#fff4f0]">
                    {isOpen ? "I'm Truly Sorry 🥺" : gift.boxClosedTitle}
                  </p>
                  <p className="mt-1.5 text-xs leading-snug font-normal text-[#e3cedf]">
                    {isOpen
                      ? '7.5/10 was only a joke — all of this is for you'
                      : gift.boxSubnote}
                  </p>
                </div>
              </div>

              <span className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#f1cf95]/40 bg-[#241030]/85 px-6 py-2 text-xs font-medium tracking-[0.12em] text-[#fbe6c6] uppercase transition-colors group-hover:border-[#f5b4c4]/70 group-hover:text-[#ffffff]">
                {isOpen ? gift.closeCta : 'Tap to Open Gift 🎁'}
              </span>
            </button>
          </div>

          {/* Unwrapped Gift Contents: ONLY mounted once opened, emerging out of the box & growing slowly bigger */}
          {isOpen && (
            <div
              data-testid="gift-box-contents"
              className="mt-8 border-t border-[#e8c38a]/18 pt-10 text-left"
            >
              {/* Roses & Chocolates emerging directly out from the box and slowly growing to full size */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div
                  className="animate-gift-emerge flex flex-col items-center rounded-2xl border border-[#f3a6b8]/22 bg-[#150a20]/88 px-6 py-8 text-center shadow-[0_18px_50px_-24px_rgba(243,166,184,0.28)]"
                  style={{ animationDelay: '120ms' }}
                >
                  <RoseBouquetArtwork />
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#f8cad6]">
                    {gift.rosesTitle}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed font-light text-[#dcd0db]">
                    {gift.rosesCaption}
                  </p>
                </div>

                <div
                  className="animate-gift-emerge flex flex-col items-center rounded-2xl border border-[#e8c38a]/24 bg-[#150a20]/88 px-6 py-8 text-center shadow-[0_18px_50px_-24px_rgba(232,195,138,0.24)]"
                  style={{ animationDelay: '340ms' }}
                >
                  <ChocolateBoxArtwork />
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#f3d49d]">
                    {gift.chocolatesTitle}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed font-light text-[#dcd0db]">
                    {gift.chocolatesCaption}
                  </p>
                </div>
              </div>

              {/* Every Sorry Message with Emoji emerging right after the gifts and scaling up smoothly */}
              <div
                className="animate-gift-emerge mt-8 rounded-2xl border border-[#e8c38a]/16 bg-[#12081b]/90 px-5 py-8 sm:px-8 sm:py-10"
                style={{ animationDelay: '580ms' }}
              >
                <div className="mb-6 text-center">
                  <h3 className="font-serif text-2xl font-medium text-[#fff4f0] sm:text-[1.7rem]">
                    Every Kind of Sorry, Just for You 💌
                  </h3>
                  <p className="mt-2 text-sm font-light text-[#cbb9c9]">
                    7.5/10 was only a joke — you are truly 100/100 in my eyes.
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {gift.sorryWithEmojis.map((item, idx) => (
                    <li
                      key={`${item.emoji}-${idx}`}
                      className="animate-sorry-grow flex items-center gap-3.5 border-b border-[#e8c38a]/10 pb-3 text-[15px] font-light text-[#f7ecea]"
                      style={{ animationDelay: `${740 + idx * 55}ms` }}
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center text-lg"
                      >
                        {item.emoji}
                      </span>
                      <span>{item.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </RevealOnScroll>
    </section>
  );
}
