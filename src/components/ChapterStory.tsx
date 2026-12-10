import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Film,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {storyConfig} from '../config/storyConfig';
import {StoryAmbientPlayer} from '../utils/audioHelper';
import {TypewriterText} from './TypewriterText';

interface ChapterStoryProps {
  onContinue: () => void;
}

const SPROCKET_COUNT = 10;

export function ChapterStory({onContinue}: ChapterStoryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewAll, setViewAll] = useState(false);
  const [ambientOn, setAmbientOn] = useState(false);
  const [photoErrorMap, setPhotoErrorMap] = useState<Record<string, boolean>>({});
  const ambientRef = useRef<StoryAmbientPlayer | null>(null);

  const scenes = storyConfig.story.scenes;
  const activeScene = scenes[activeIndex];
  const isLastScene = activeIndex === scenes.length - 1;

  useEffect(() => {
    ambientRef.current = new StoryAmbientPlayer();
    return () => {
      ambientRef.current?.stop();
      ambientRef.current = null;
    };
  }, []);

  const toggleAmbient = () => {
    if (!ambientRef.current) return;
    if (ambientOn) {
      ambientRef.current.stop();
      setAmbientOn(false);
    } else {
      ambientRef.current.start();
      setAmbientOn(true);
    }
  };

  const handleContinue = () => {
    ambientRef.current?.stop();
    setAmbientOn(false);
    onContinue();
  };

  return (
    <motion.section
      initial={{opacity: 0, y: 14}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: -14}}
      transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      className="relative w-full"
    >
      {/* Subtle ambient film-light glow behind the story stage */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#F8E6E9]/45 via-transparent to-[#F6DFD8]/45 blur-2xl -z-10"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-stretch">
        {/* Left Column (Compact Film Header on Smartphones, Full Poster on Desktop) */}
        <div className="lg:col-span-5 flex">
          <div className="relative w-full rounded-[20px] sm:rounded-[24px] bg-burgundy text-[#FDFBF7] px-5 py-5 sm:px-9 sm:py-9 lg:px-11 lg:py-12 flex flex-col justify-between shadow-[0_20px_44px_-20px_rgba(70,23,40,0.48)] overflow-hidden lg:min-h-[500px]">
            {/* Film grain subtle texture */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.28) 0.75px, transparent 0)',
                backgroundSize: '18px 18px',
              }}
              aria-hidden="true"
            />

            {/* Inner Hairline Frame */}
            <div
              className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-[14px] sm:rounded-[16px] border border-[#6E2F44]"
              aria-hidden="true"
            />

            {/* Left & Right Film Sprocket Holes (Desktop Vertical Poster) */}
            <div
              className="hidden lg:flex pointer-events-none absolute left-2.5 top-8 bottom-8 flex-col justify-between"
              aria-hidden="true"
            >
              {Array.from({length: SPROCKET_COUNT}).map((_, i) => (
                <span
                  key={i}
                  className="w-2 h-3 rounded-[3px] bg-[#8A4D61]/65"
                />
              ))}
            </div>
            <div
              className="hidden lg:flex pointer-events-none absolute right-2.5 top-8 bottom-8 flex-col justify-between"
              aria-hidden="true"
            >
              {Array.from({length: SPROCKET_COUNT}).map((_, i) => (
                <span
                  key={i}
                  className="w-2 h-3 rounded-[3px] bg-[#8A4D61]/65"
                />
              ))}
            </div>

            <div className="relative z-10 px-1 sm:px-2 lg:pt-3">
              <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#E7B7C4] mb-2 sm:mb-4">
                {storyConfig.story.filmCardLabel}
              </p>

              <div className="flex flex-col sm:block">
                <h2 className="font-serif text-2xl sm:text-4xl lg:text-[46px] leading-[1.06] tracking-tight text-[#FDFBF7] mb-1.5 sm:mb-4 [text-wrap:balance]">
                  {storyConfig.story.filmCardTitle}
                </h2>

                <p className="font-serif italic text-base sm:text-xl lg:text-[22px] leading-snug text-[#ECA2B5]">
                  {storyConfig.story.filmCardSubtitle}
                </p>
              </div>
            </div>

            {/* Active Scene Memory Frame / Film Slate Preview */}
            <div className="relative z-10 px-1 sm:px-2 mt-4 lg:my-6">
              {activeScene.photoUrl && !photoErrorMap[activeScene.id] ? (
                <div className="rounded-xl overflow-hidden border border-[#743449] bg-[#36101E]">
                  <img
                    src={activeScene.photoUrl}
                    alt={activeScene.photoCaption || activeScene.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setPhotoErrorMap((prev) => ({
                        ...prev,
                        [activeScene.id]: true,
                      }))
                    }
                    className="w-full h-32 sm:h-36 object-cover"
                  />
                  {activeScene.photoCaption && (
                    <p className="px-3 py-1.5 text-[11px] text-[#E7B7C4]">
                      {activeScene.photoCaption}
                    </p>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-[#6E2F44] bg-[#3A1120]/70 px-3.5 py-2.5 sm:px-4 sm:py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.18em] uppercase text-[#DDA0B1] truncate">
                      {activeScene.number} · {activeScene.label}
                    </p>
                    <p className="font-serif italic text-xs sm:text-sm text-[#FDFBF7]/90 mt-0.5 truncate">
                      {activeScene.photoCaption || activeScene.title}
                    </p>
                  </div>
                  <Film className="w-4 h-4 text-[#ECA2B5] shrink-0" aria-hidden="true" />
                </div>
              )}
            </div>

            <div className="hidden lg:flex relative z-10 px-2 pb-1 items-center justify-center gap-3 text-[10px] tracking-[0.24em] uppercase text-[#E7B7C4]">
              <Sparkles className="w-3 h-3 text-[#ECA2B5]" aria-hidden="true" />
              <span>{storyConfig.story.filmCardFooter}</span>
              <Sparkles className="w-3 h-3 text-[#ECA2B5]" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Right Column: Cinematic Storytelling Viewport */}
        <div className="lg:col-span-7 flex flex-col justify-between py-1 sm:py-4">
          <div>
            {/* Top Controls Row */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4 sm:mb-6">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-crimson">
                {storyConfig.story.kicker}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleAmbient}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-rose-border bg-white/85 hover:bg-blush text-xs font-medium text-ink transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson/30"
                >
                  {ambientOn ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-crimson" />
                      <span>Ambient on</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-ink-muted" />
                      <span>Ambient</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setViewAll((v) => !v)}
                  className="min-h-[40px] px-3 py-1.5 rounded-full border border-rose-border bg-white/85 hover:bg-blush text-xs font-medium text-ink transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson/30"
                >
                  {viewAll ? 'Scene view' : 'All scenes'}
                </button>
              </div>
            </div>

            {!viewAll ? (
              /* Focused Scene-by-Scene Movie Mode */
              <div className="rounded-2xl bg-[#FFFDFB] border border-[#EFE2E5] film-grain p-4 sm:p-8 shadow-sm min-h-[260px] sm:min-h-[310px] flex flex-col justify-between">
                <div>
                  {/* Scene Selector Strip */}
                  <div className="grid grid-cols-4 sm:flex items-center gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                    {scenes.map((scene, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`min-h-[38px] px-2 sm:px-3 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson/30 ${
                            active
                              ? 'bg-crimson text-white'
                              : 'bg-blush/65 text-ink-muted hover:text-ink hover:bg-blush'
                          }`}
                        >
                          <span className="sm:hidden">0{idx + 1}</span>
                          <span className="hidden sm:inline">{scene.number}</span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScene.id}
                      initial={{opacity: 0, y: 10}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -10}}
                      transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                    >
                      <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-crimson mb-1.5 sm:mb-2">
                        {activeScene.number} — {activeScene.label}
                      </p>

                      <h3 className="font-serif text-xl sm:text-3xl text-ink mb-2.5 sm:mb-4">
                        {activeScene.title}
                      </h3>

                      <p className="font-serif italic text-base sm:text-[21px] leading-snug text-crimson mb-3 sm:mb-4">
                        <TypewriterText text={activeScene.typewriterLine} />
                      </p>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-xl">
                        {activeScene.body}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Scene Step Controls */}
                <div className="mt-6 sm:mt-8 pt-4 border-t border-[#EFE2E5] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                    disabled={activeIndex === 0}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default px-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  {!isLastScene ? (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((i) => Math.min(scenes.length - 1, i + 1))
                      }
                      className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-blush hover:bg-blush-deep text-crimson px-5 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson/30"
                    >
                      <span>Next scene</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-xs font-serif italic text-crimson">
                      Final scene complete
                    </span>
                  )}
                </div>
              </div>
            ) : (
              /* Full Manuscript Scene Overview */
              <div className="space-y-5 pr-1">
                {scenes.map((scene, idx) => (
                  <motion.div
                    key={scene.id}
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.3, delay: idx * 0.06}}
                    onClick={() => {
                      setActiveIndex(idx);
                      setViewAll(false);
                    }}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 pb-4 border-b border-[#EFE2E5] last:border-b-0 cursor-pointer group"
                  >
                    <div className="sm:col-span-3 pt-0.5">
                      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-crimson">
                        {scene.number}
                      </span>
                      <p className="text-xs text-ink-muted mt-0.5">{scene.label}</p>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-serif text-lg sm:text-2xl text-ink group-hover:text-crimson transition-colors mb-1">
                        {scene.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {scene.typewriterLine} {scene.body}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Closing Transition Message & CTA */}
          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-serif italic text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-md">
              “{storyConfig.story.closingMessage}”
            </p>

            <button
              type="button"
              onClick={handleContinue}
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-white px-7 py-3 text-sm font-medium shadow-[0_10px_24px_-8px_rgba(161,27,63,0.55)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-crimson/30"
            >
              <span>{storyConfig.story.ctaNext}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
