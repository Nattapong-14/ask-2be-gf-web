import {useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Heart, RotateCcw, Sparkles} from 'lucide-react';
import {storyConfig} from '../config/storyConfig';
import {CatMemeCard, PeekingCatBadge} from './CatMemeCard';
import {ConfettiCanvas} from './ConfettiCanvas';

interface ChapterQuestionProps {
  onRevisitStory: () => void;
}

export function ChapterQuestion({onRevisitStory}: ChapterQuestionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);
  const noAnchorRef = useRef<HTMLSpanElement | null>(null);

  const [accepted, setAccepted] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [noOffset, setNoOffset] = useState<{x: number; y: number}>({x: 0, y: 0});
  const [showNotReady, setShowNotReady] = useState(false);

  const dodgeNoButton = () => {
    const container = containerRef.current;
    const anchor = noAnchorRef.current;
    if (!container || !anchor) {
      setDodgeCount((c) => c + 1);
      return;
    }

    const cRect = container.getBoundingClientRect();
    const aRect = anchor.getBoundingClientRect();
    const yRect = yesBtnRef.current?.getBoundingClientRect();

    // Anchor is untransformed, so aRect.left/top is always the exact origin of noOffset
    const padding = cRect.width < 460 ? 14 : 24;
    const minDx = cRect.left + padding - aRect.left;
    const maxDx = Math.max(minDx, cRect.right - padding - aRect.width - aRect.left);
    const minDy = cRect.top + padding - aRect.top;
    const maxDy = Math.max(minDy, cRect.bottom - padding - aRect.height - aRect.top);

    const minMoved = cRect.width < 460 ? 52 : 75;
    const minYesGap = cRect.width < 460 ? 82 : 120;

    let chosen = {x: noOffset.x, y: noOffset.y};
    for (let attempt = 0; attempt < 26; attempt++) {
      const candidateX = minDx + Math.random() * Math.max(12, maxDx - minDx);
      const candidateY = minDy + Math.random() * Math.max(12, maxDy - minDy);

      const movedEnough =
        Math.hypot(candidateX - noOffset.x, candidateY - noOffset.y) > minMoved;

      let overlapsYes = false;
      if (yRect) {
        const nextCenterX = aRect.left + candidateX + aRect.width / 2;
        const nextCenterY = aRect.top + candidateY + aRect.height / 2;
        const yesCenterX = yRect.left + yRect.width / 2;
        const yesCenterY = yRect.top + yRect.height / 2;
        overlapsYes =
          Math.hypot(nextCenterX - yesCenterX, nextCenterY - yesCenterY) <
          minYesGap;
      }

      if (movedEnough && !overlapsYes) {
        chosen = {x: candidateX, y: candidateY};
        break;
      }
      chosen = {x: candidateX, y: candidateY};
    }

    setNoOffset(chosen);
    setDodgeCount((c) => c + 1);
    setShowNotReady(false);
  };

  const handleSayYes = () => {
    setAccepted(true);
    setBurstKey((k) => k + 1);
  };

  const handleReplayCelebration = () => {
    setBurstKey((k) => k + 1);
  };

  const dodgeMessage =
    dodgeCount > 0
      ? storyConfig.question.noMessages[
          (dodgeCount - 1) % storyConfig.question.noMessages.length
        ]
      : null;

  const yesScale = Math.min(1.22, 1 + dodgeCount * 0.045);

  return (
    <>
      <ConfettiCanvas burstKey={burstKey} />

      <motion.section
        initial={{opacity: 0, y: 14}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: -14}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
        className="w-full rounded-[24px] sm:rounded-[28px] bg-blush p-2.5 sm:p-5 shadow-[0_20px_50px_-24px_rgba(70,23,40,0.14)]"
      >
        <div
          ref={containerRef}
          className="relative w-full rounded-[18px] sm:rounded-[20px] border border-[#E7C2CB] px-4 py-8 sm:px-12 sm:py-16 overflow-hidden min-h-[380px] sm:min-h-[450px] flex flex-col items-center justify-center text-center"
        >
          <AnimatePresence mode="wait">
            {!accepted ? (
              <motion.div
                key="question-stage"
                initial={{opacity: 0, scale: 0.98}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.97}}
                transition={{duration: 0.35}}
                className="relative z-10 flex flex-col items-center max-w-xl w-full"
              >
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-crimson mb-3 sm:mb-4">
                  {storyConfig.question.kicker}
                </p>

                <div className="flex flex-col items-center mb-2.5 sm:mb-3">
                  <PeekingCatBadge />
                  <Heart
                    className="w-4 h-4 sm:w-5 sm:h-5 text-crimson fill-crimson -mt-1"
                    aria-hidden="true"
                  />
                </div>

                <p className="text-xs sm:text-sm font-medium text-ink-muted mb-2 sm:mb-3">
                  {storyConfig.question.preTitle}
                </p>

                <div className="relative flex items-center justify-center w-full mb-3 sm:mb-4">
                  <svg
                    className="hidden sm:block absolute left-2 md:left-4 w-5 h-5 text-crimson/85"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
                  </svg>

                  <h1 className="font-serif text-[36px] sm:text-6xl lg:text-[64px] leading-[1.04] tracking-tight text-ink [text-wrap:balance]">
                    {storyConfig.question.titlePrefix}
                    <br />
                    <span className="italic font-medium text-crimson">
                      {storyConfig.question.titleHighlight}
                    </span>
                  </h1>

                  <svg
                    className="hidden sm:block absolute right-2 md:right-4 w-5 h-5 text-crimson/70"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
                  </svg>
                </div>

                <p className="text-sm sm:text-[15px] text-ink-muted max-w-md mb-7 sm:mb-9">
                  {storyConfig.question.subtitle}
                </p>

                {/* Interactive YES & Dodging NO Buttons */}
                <div className="flex items-center justify-center gap-3.5 sm:gap-4 min-h-[52px]">
                  <motion.button
                    ref={yesBtnRef}
                    type="button"
                    onClick={handleSayYes}
                    animate={{scale: yesScale}}
                    transition={{type: 'spring', stiffness: 320, damping: 20}}
                    className="min-h-[46px] inline-flex items-center gap-2 rounded-full bg-crimson hover:bg-crimson-hover text-white px-7 sm:px-8 py-3 text-sm font-semibold shadow-[0_12px_26px_-8px_rgba(161,27,63,0.6)] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-4 focus-visible:ring-crimson/35"
                  >
                    <span>{storyConfig.question.yesLabel}</span>
                    <Heart className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                  </motion.button>

                  <span ref={noAnchorRef} className="inline-flex">
                    <motion.button
                      type="button"
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') {
                          dodgeNoButton();
                        }
                      }}
                      onClick={dodgeNoButton}
                      animate={{x: noOffset.x, y: noOffset.y}}
                      transition={{type: 'spring', stiffness: 420, damping: 25}}
                      className="relative z-20 min-h-[46px] inline-flex items-center justify-center rounded-full bg-cream border border-rose-border hover:border-crimson/40 text-crimson px-6 sm:px-7 py-3 text-sm font-medium shadow-sm cursor-pointer whitespace-nowrap select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson/30"
                    >
                      {storyConfig.question.noLabel}
                    </motion.button>
                  </span>
                </div>

                {/* Playful Dodge Persuasion Message */}
                <div className="min-h-[28px] mt-4 sm:mt-5">
                  <AnimatePresence mode="wait">
                    {dodgeMessage && (
                      <motion.p
                        key={dodgeCount}
                        initial={{opacity: 0, y: 4}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -4}}
                        className="font-serif italic text-sm sm:text-base text-crimson"
                      >
                        {dodgeMessage}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Gentle "I'm not ready" option */}
                <div className="mt-2 sm:mt-4">
                  <button
                    type="button"
                    onClick={() => setShowNotReady((v) => !v)}
                    className="min-h-[40px] px-3 text-xs text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer transition-colors"
                  >
                    {storyConfig.question.notReadyLabel}
                  </button>

                  <AnimatePresence>
                    {showNotReady && (
                      <motion.div
                        initial={{opacity: 0, y: 6}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -6}}
                        className="mt-3 rounded-xl bg-cream/90 border border-rose-border px-4 py-3 max-w-md mx-auto"
                      >
                        <p className="text-xs leading-relaxed text-ink-muted mb-2">
                          {storyConfig.question.notReadyNote}
                        </p>
                        <button
                          type="button"
                          onClick={onRevisitStory}
                          className="text-xs font-semibold text-crimson hover:underline cursor-pointer"
                        >
                          Revisit our story →
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : (
              /* YES Celebration & Cute Cat Memes */
              <motion.div
                key="celebration-stage"
                initial={{opacity: 0, scale: 0.96}}
                animate={{opacity: 1, scale: 1}}
                transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
                className="relative z-10 flex flex-col items-center w-full max-w-4xl"
              >
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-crimson mb-2.5 sm:mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{storyConfig.celebration.kicker}</span>
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                </p>

                <h1 className="font-serif text-[28px] sm:text-5xl leading-[1.12] tracking-tight text-ink mb-2.5 sm:mb-3 [text-wrap:balance]">
                  {storyConfig.celebration.headline}
                </h1>

                <p className="text-xs sm:text-base font-semibold tracking-wide text-crimson mb-2 max-w-2xl">
                  {storyConfig.celebration.subheadline}
                </p>

                <p className="text-xs sm:text-sm text-ink-muted max-w-lg mb-6 sm:mb-8">
                  {storyConfig.celebration.personalNote}
                </p>

                {/* Cute Cat Meme Gallery */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5 w-full mb-6 sm:mb-8 text-left">
                  {storyConfig.celebration.catMemes.map((meme, idx) => (
                    <motion.div
                      key={meme.id}
                      initial={{opacity: 0, y: 16}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.4, delay: 0.1 + idx * 0.1}}
                    >
                      <CatMemeCard item={meme} />
                    </motion.div>
                  ))}
                </div>

                {/* Celebration Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleReplayCelebration}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-crimson hover:bg-crimson-hover text-white px-6 py-3 text-sm font-medium shadow-md transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-4 focus-visible:ring-crimson/30"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{storyConfig.celebration.replayLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onRevisitStory}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-cream border border-rose-border hover:bg-white text-ink px-6 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson/30"
                  >
                    <RotateCcw className="w-4 h-4 text-crimson" />
                    <span>{storyConfig.celebration.revisitStoryLabel}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </>
  );
}
