import {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {storyConfig} from '../config/storyConfig';
import {FloatingAmbience} from './FloatingAmbience';

interface IntroEnvelopeProps {
  onOpen: () => void;
}

export function IntroEnvelope({onOpen}: IntroEnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleTapEnvelope = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, prefersReducedMotion ? 150 : 850);
  };

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-8 overflow-hidden bg-gradient-to-br from-[#FFFDFB] via-[#FDF2F1] to-[#F6DFDB]">
      <FloatingAmbience />

      <motion.div
        initial={{opacity: 0, y: 18}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
        className="relative z-10 flex flex-col items-center text-center max-w-md w-full"
      >
        <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#BA5A70] mb-4">
          {storyConfig.intro.kicker}
        </p>

        <h1 className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-ink flex items-center justify-center gap-3 mb-4">
          <span>{storyConfig.intro.title}</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : {scale: [1, 1.1, 1]}}
            transition={{duration: 2.4, repeat: Infinity, ease: 'easeInOut'}}
            className="inline-flex text-[#DA7C8D]"
            aria-hidden="true"
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </motion.span>
        </h1>

        <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-[300px] mb-10">
          {storyConfig.intro.subtitle}
        </p>

        {/* Interactive Closed Envelope */}
        <motion.button
          type="button"
          onClick={handleTapEnvelope}
          aria-label="Open special love letter"
          whileHover={prefersReducedMotion ? undefined : {y: -4, scale: 1.02}}
          whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
          animate={
            prefersReducedMotion || isOpening
              ? undefined
              : {y: [0, -6, 0]}
          }
          transition={{
            y: {duration: 3.2, repeat: Infinity, ease: 'easeInOut'},
          }}
          style={{perspective: 900}}
          className="group relative cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-crimson/25 rounded-2xl"
        >
          {/* Soft ambient shadow under envelope */}
          <div className="absolute -inset-4 rounded-3xl bg-[#DF8FA0]/18 blur-2xl group-hover:bg-[#DF8FA0]/28 transition-colors" />

          <div className="relative w-52 sm:w-56 h-36 sm:h-40 rounded-xl shadow-[0_18px_40px_-14px_rgba(116,44,62,0.28)] overflow-visible">
            {/* Envelope Back */}
            <div className="absolute inset-0 rounded-xl bg-[#DE8A98] z-0" />

            {/* White Inner Letter Sheet (slides out above opened flap, behind front pocket) */}
            <motion.div
              animate={
                isOpening
                  ? {y: -44, scale: 1.02}
                  : {y: 0, scale: 1}
              }
              transition={{duration: 0.52, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className={`absolute inset-x-3.5 top-2.5 bottom-3 rounded-lg bg-[#FFFDFB] shadow-sm flex flex-col items-center justify-center px-3 ${
                isOpening ? 'z-20' : 'z-10'
              }`}
            >
              <span className="font-serif italic text-sm text-crimson/85">
                For {storyConfig.herName}...
              </span>
            </motion.div>

            {/* Envelope Bottom & Side Flaps (Front Pocket) */}
            <svg
              viewBox="0 0 220 148"
              className="absolute inset-0 w-full h-full rounded-xl pointer-events-none z-30"
              preserveAspectRatio="none"
            >
              <polygon points="0,0 110,82 0,148" fill="#E397A4" />
              <polygon points="220,0 110,82 220,148" fill="#DF8F9D" />
              <polygon points="0,148 110,74 220,148" fill="#ECAEB8" />
            </svg>

            {/* Animated Top Flap */}
            <motion.div
              animate={isOpening ? {rotateX: 170, opacity: 0.9} : {rotateX: 0, opacity: 1}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              style={{transformOrigin: 'top center'}}
              className={`absolute inset-x-0 top-0 h-[58%] pointer-events-none ${
                isOpening ? 'z-10' : 'z-40'
              }`}
            >
              <svg
                viewBox="0 0 220 86"
                className="w-full h-full drop-shadow-sm"
                preserveAspectRatio="none"
              >
                <polygon points="0,0 220,0 110,84" fill="#F1B7C0" />
              </svg>

              {/* Cute Heart Seal */}
              <motion.div
                animate={isOpening ? {scale: 0, opacity: 0} : {scale: 1, opacity: 1}}
                transition={{duration: 0.22}}
                className="absolute left-1/2 bottom-1 -translate-x-1/2 translate-y-1/2 w-8 h-8 rounded-full bg-crimson shadow-md flex items-center justify-center text-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </motion.button>

        <motion.p
          animate={prefersReducedMotion ? undefined : {opacity: [0.65, 1, 0.65]}}
          transition={{duration: 2.5, repeat: Infinity, ease: 'easeInOut'}}
          className="mt-7 text-xs tracking-wide text-ink-muted"
        >
          {isOpening ? 'Opening your letter...' : storyConfig.intro.tapPrompt}
        </motion.p>
      </motion.div>
    </div>
  );
}
