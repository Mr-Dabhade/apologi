import { useEffect, useRef, useState } from 'react';
import { AmbientCanvas, type AmbientCanvasHandle } from './components/AmbientCanvas';
import { GiftBoxSection } from './components/GiftBoxSection';
import {
  ClosingSection,
  FarewellScreen,
  FinalApologySection,
  SpecialHighlightSection,
} from './components/RomanticSections';
import { TypedLetterSection } from './components/TypedLetterSection';
import { WelcomeScreen } from './components/WelcomeScreen';
import {
  computeScrollProgress,
  getInitialStageFromSearch,
  transitionStage,
  type ExperienceStage,
} from './utils/apologyContent';

export default function App() {
  const initialConfig = getInitialStageFromSearch(
    typeof window !== 'undefined' ? window.location.search : ''
  );

  const [stage, setStage] = useState<ExperienceStage>(initialConfig.stage);
  const [instantReveal, setInstantReveal] = useState<boolean>(initialConfig.instantReveal);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const canvasRef = useRef<AmbientCanvasHandle | null>(null);
  const mainMessageAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (stage !== 'reading') {
      setScrollProgress(0);
      return;
    }

    const handleScroll = () => {
      const progress = computeScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [stage]);

  const pendingScrollRef = useRef(false);

  useEffect(() => {
    if (stage === 'reading' && pendingScrollRef.current) {
      pendingScrollRef.current = false;
      mainMessageAnchorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [stage]);

  const handleOpenHeart = (origin: { x: number; y: number }) => {
    canvasRef.current?.triggerHeartBurst(origin.x, origin.y, 44);

    if (stage === 'reading') {
      mainMessageAnchorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      return;
    }

    pendingScrollRef.current = true;
    setStage((current) => transitionStage(current, 'OPEN_HEART'));
  };

  const handleGiftOpenBurst = (origin: { x: number; y: number }) => {
    canvasRef.current?.triggerHeartBurst(origin.x, origin.y, 42);
  };

  const handleCloseWithSmile = (origin: { x: number; y: number }) => {
    canvasRef.current?.triggerHeartBurst(origin.x, origin.y, 36);
    setStage((current) => transitionStage(current, 'CLOSE_WITH_SMILE'));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReadAgain = () => {
    setInstantReveal(false);
    setStage((current) => transitionStage(current, 'READ_AGAIN'));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div
      data-testid="apology-root"
      data-stage={stage}
      className="relative min-h-screen w-full overflow-x-hidden text-[#f9f2f0]"
    >
      {/* Persistent glowing hearts & floating particles layer */}
      <AmbientCanvas ref={canvasRef} />

      {/* Ultra-thin reading depth hairline (only when letter is open) */}
      {stage === 'reading' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[2px] bg-[#2a1738]/40"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#a65db8] via-[#f3a6b8] to-[#f1cf95] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      )}

      <main className="relative z-20">
        {stage === 'closed' ? (
          <FarewellScreen onReadAgain={handleReadAgain} />
        ) : (
          <div>
            <WelcomeScreen
              isOpen={stage === 'reading'}
              onOpenHeart={handleOpenHeart}
            />

            {stage === 'reading' && (
              <div ref={mainMessageAnchorRef} className="scroll-mt-4">
                <TypedLetterSection
                  active={stage === 'reading'}
                  instantReveal={instantReveal}
                />
                <SpecialHighlightSection />
                <GiftBoxSection onGiftOpenBurst={handleGiftOpenBurst} />
                <FinalApologySection />
                <ClosingSection onCloseWithSmile={handleCloseWithSmile} />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
