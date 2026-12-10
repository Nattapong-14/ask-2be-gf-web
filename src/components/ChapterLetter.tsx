import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Heart} from 'lucide-react';
import {storyConfig} from '../config/storyConfig';

interface ChapterLetterProps {
  onContinue: () => void;
}

export function ChapterLetter({onContinue}: ChapterLetterProps) {
  const [letterUnfolded, setLetterUnfolded] = useState(false);

  return (
    <motion.section
      initial={{opacity: 0, y: 14}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: -14}}
      transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      className="w-full rounded-[24px] sm:rounded-[28px] bg-blush px-5 py-6 sm:px-12 sm:py-14 lg:px-16 lg:py-16 shadow-[0_20px_50px_-24px_rgba(70,23,40,0.14)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-8 items-center">
        {/* Left Column: Editorial Headline & Letter Reveal */}
        <div className="lg:col-span-5 flex flex-col items-start order-2 lg:order-1">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-crimson mb-2.5 sm:mb-4">
            {storyConfig.letter.kicker}
          </p>

          <h1 className="font-serif text-[34px] sm:text-5xl lg:text-[56px] leading-[1.04] tracking-tight text-ink mb-3 sm:mb-5 [text-wrap:balance]">
            {storyConfig.letter.headlinePrefix}
            <br />
            <span className="italic font-medium text-crimson">
              {storyConfig.letter.headlineHighlight}
            </span>
          </h1>

          <AnimatePresence mode="wait">
            {!letterUnfolded ? (
              <motion.div
                key="teaser"
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.3}}
                className="w-full"
              >
                <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-sm mb-5 sm:mb-8">
                  {storyConfig.letter.subtext}
                </p>

                <button
                  type="button"
                  onClick={() => setLetterUnfolded(true)}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white px-7 py-3 text-sm font-medium shadow-[0_10px_24px_-8px_rgba(161,27,63,0.55)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-4 focus-visible:ring-crimson/30"
                >
                  <span>{storyConfig.letter.ctaOpen}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="unfolded"
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                className="w-full"
              >
                <div className="rounded-2xl bg-cream/95 border border-rose-border p-4 sm:p-6 shadow-sm mb-5 sm:mb-6 max-w-md">
                  <div className="space-y-2.5 sm:space-y-3 font-serif text-[15px] sm:text-[17px] leading-relaxed text-ink">
                    {storyConfig.letter.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                  <p className="mt-3 sm:mt-4 font-serif italic text-sm text-crimson">
                    {storyConfig.letter.signOff} {storyConfig.myName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onContinue}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white px-7 py-3 text-sm font-medium shadow-[0_10px_24px_-8px_rgba(161,27,63,0.55)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-4 focus-visible:ring-crimson/30"
                >
                  <span>{storyConfig.letter.ctaBegin}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column (Top on Mobile): Tactile Opened Love Mail Illustration */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center order-1 lg:order-2">
          <div className="relative w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[440px]">
            {/* Four-point decorative sparkles */}
            <svg
              className="hidden sm:block absolute -top-6 right-1 w-6 h-6 text-crimson"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
            <svg
              className="hidden sm:block absolute bottom-4 -left-7 w-5 h-5 text-crimson/70"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>

            <button
              type="button"
              onClick={() => {
                if (!letterUnfolded) {
                  setLetterUnfolded(true);
                } else {
                  onContinue();
                }
              }}
              aria-label={letterUnfolded ? 'Continue to Our Story' : 'Open letter'}
              className="group relative w-full pt-12 sm:pt-20 pb-1 text-left cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-crimson/25 rounded-2xl"
            >
              {/* Envelope Inner Back Shadow */}
              <div className="relative mx-auto w-full h-[156px] sm:h-[236px] lg:h-[246px] rounded-2xl bg-[#D77E96] shadow-[0_20px_38px_-16px_rgba(92,34,55,0.28)]">
                {/* Peeking Letter Card */}
                <motion.div
                  animate={
                    letterUnfolded
                      ? {y: -48, rotate: -2}
                      : {y: -36, rotate: -4}
                  }
                  transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
                  className="absolute left-4 right-5 sm:left-6 sm:right-8 top-0 h-[146px] sm:h-[222px] rounded-xl bg-[#FFFDFB] border border-[#F1E2E5] shadow-md px-4 sm:px-7 py-3.5 sm:py-5 flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[9px] sm:text-[10px] font-medium tracking-[0.22em] uppercase text-crimson flex items-center gap-1.5 mb-1 sm:mb-2">
                        <span>{storyConfig.letter.envelopeTo}</span>
                        <Heart className="w-2.5 h-2.5" aria-hidden="true" />
                      </p>
                      <p className="font-serif italic text-2xl sm:text-[34px] text-ink leading-none">
                        {storyConfig.letter.envelopeGreeting}
                      </p>
                    </div>

                    {/* Perforated Postage Stamp */}
                    <div className="w-9 h-11 sm:w-12 sm:h-14 rounded-md border border-dashed border-[#DF9AA9] bg-[#FAF0F2] flex items-center justify-center shrink-0">
                      <Heart
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-crimson fill-crimson"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <p className="text-[11px] sm:text-xs text-ink-muted/85 font-serif italic pb-4 sm:pb-8">
                    {letterUnfolded
                      ? 'Turn the page when you are ready...'
                      : 'Tap to read the note inside'}
                  </p>
                </motion.div>

                {/* Envelope Pocket Front Triangles */}
                <svg
                  viewBox="0 0 440 246"
                  className="absolute inset-0 w-full h-full rounded-2xl pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <polygon points="0,0 220,136 0,246" fill="#E997AD" />
                  <polygon points="440,0 220,136 440,246" fill="#E38CA3" />
                  <polygon points="0,246 220,124 440,246" fill="#F0AAB9" />
                  <line
                    x1="0"
                    y1="246"
                    x2="220"
                    y2="124"
                    stroke="#DC7F97"
                    strokeWidth="1"
                  />
                  <line
                    x1="440"
                    y1="246"
                    x2="220"
                    y2="124"
                    stroke="#DC7F97"
                    strokeWidth="1"
                  />
                </svg>

                {/* Crimson Wax Seal */}
                <motion.div
                  whileHover={{scale: 1.08}}
                  className="absolute left-1/2 top-[84px] sm:top-[128px] -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-crimson shadow-[0_8px_18px_rgba(70,23,40,0.35)] border-2 border-[#B92A50] flex items-center justify-center text-white z-10"
                >
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white" aria-hidden="true" />
                </motion.div>
              </div>
            </button>

            <p className="mt-3 sm:mt-5 text-center text-[9px] sm:text-[10px] font-medium tracking-[0.22em] uppercase text-ink-muted">
              {storyConfig.letter.postmarkText}
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
