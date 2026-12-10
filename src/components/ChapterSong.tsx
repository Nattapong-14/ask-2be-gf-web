import {ChangeEvent, useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  ArrowRight,
  Heart,
  Pause,
  Play,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {storyConfig} from '../config/storyConfig';
import {createGentleWaltzWavUrl, formatAudioTime} from '../utils/audioHelper';

interface ChapterSongProps {
  onContinue: () => void;
}

const WAVEFORM_BARS = [
  0.34, 0.56, 0.42, 0.78, 0.64, 0.48, 0.88, 0.52, 0.68, 0.4, 0.82, 0.62, 0.44,
  0.92, 0.74, 0.5, 0.84, 0.58, 0.42, 0.76, 0.66, 0.46, 0.9, 0.6, 0.72, 0.44,
  0.8, 0.54, 0.68, 0.38, 0.74, 0.56, 0.44, 0.62, 0.48, 0.36,
];

export function ChapterSong({onContinue}: ChapterSongProps) {
  const prefersReducedMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);

  const fallbackAudioUrl = useMemo(() => createGentleWaltzWavUrl(), []);
  const [uploadedAudio, setUploadedAudio] = useState<{
    url: string;
    name: string;
  } | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isEndingTransition, setIsEndingTransition] = useState(false);
  const [audioLoadError, setAudioLoadError] = useState(false);
  const [coverLoadError, setCoverLoadError] = useState(false);

  const activeSourceUrl =
    uploadedAudio?.url ||
    (!audioLoadError && storyConfig.song.mp3Url
      ? storyConfig.song.mp3Url
      : fallbackAudioUrl);

  const activeTrackTitle = uploadedAudio
    ? uploadedAudio.name.replace(/\.[^/.]+$/, '')
    : storyConfig.song.songTitle;

  const isCustomMp3 = Boolean(
    uploadedAudio?.url || (!audioLoadError && storyConfig.song.mp3Url),
  );

  useEffect(() => {
    return () => {
      URL.revokeObjectURL(fallbackAudioUrl);
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, [fallbackAudioUrl]);

  useEffect(() => {
    return () => {
      if (uploadedAudio?.url) {
        URL.revokeObjectURL(uploadedAudio.url);
      }
    };
  }, [uploadedAudio]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.load();
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [activeSourceUrl]);

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (nextTime: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(nextTime)) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setUploadedAudio({url: objectUrl, name: file.name});
    setAudioLoadError(false);
  };

  const handleNaturalEnded = () => {
    setIsPlaying(false);
    setIsEndingTransition(true);
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      onContinue();
    }, 1300);
  };

  const handleContinue = () => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    audioRef.current?.pause();
    setIsPlaying(false);
    onContinue();
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;
  const showPreEndMessage =
    isEndingTransition || (duration > 0 && progressRatio >= 0.65);

  return (
    <motion.section
      initial={{opacity: 0, y: 14}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: -14}}
      transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      className="w-full"
    >
      <audio
        ref={audioRef}
        src={activeSourceUrl}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration)) {
            setDuration(el.duration);
          }
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleNaturalEnded}
        onError={() => {
          if (storyConfig.song.mp3Url && !uploadedAudio) {
            setAudioLoadError(true);
          }
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
        {/* Left Column: Burgundy Vinyl Sleeve & Rotating Record */}
        <div className="lg:col-span-5">
          <div className="relative rounded-[20px] sm:rounded-[24px] bg-burgundy text-[#FDFBF7] p-4 sm:p-7 lg:p-9 lg:aspect-[4/4.3] flex flex-col justify-between shadow-[0_20px_44px_-20px_rgba(70,23,40,0.48)] overflow-hidden">
            <div
              className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-[14px] sm:rounded-[16px] border border-[#6E2F44]"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-center justify-between px-1">
              <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.2em] uppercase text-[#E7B7C4]">
                {storyConfig.song.vinylSideLabel}
              </span>
              <Sparkles
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ECA2B5]"
                aria-hidden="true"
              />
            </div>

            <div className="relative z-10 flex items-center justify-center my-2 sm:my-4">
              {storyConfig.song.coverImageUrl && !coverLoadError ? (
                <div className="relative w-32 h-32 sm:w-52 sm:h-52 lg:w-60 lg:h-60 rounded-full overflow-hidden border-4 border-[#6E2F44] shadow-2xl">
                  <img
                    src={storyConfig.song.coverImageUrl}
                    alt={activeTrackTitle}
                    referrerPolicy="no-referrer"
                    onError={() => setCoverLoadError(true)}
                    className={`w-full h-full object-cover ${
                      isPlaying ? 'animate-vinyl-spin' : 'animate-vinyl-paused'
                    }`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-burgundy border-2 border-[#ECA2B5]" />
                  </div>
                </div>
              ) : (
                <div
                  className={`relative w-32 h-32 sm:w-52 sm:h-52 lg:w-64 lg:h-64 rounded-full bg-[#3A1120] border border-[#8E4C61]/70 flex items-center justify-center shadow-2xl ${
                    isPlaying ? 'animate-vinyl-spin' : 'animate-vinyl-paused'
                  }`}
                >
                  {[88, 76, 64, 52].map((pct) => (
                    <div
                      key={pct}
                      style={{width: `${pct}%`, height: `${pct}%`}}
                      className="absolute rounded-full border border-[#7C3B51]/60"
                    />
                  ))}

                  <div className="relative z-10 w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-[#ECA2B5] border-2 border-[#F7D7DF] flex flex-col items-center justify-center text-burgundy shadow-inner">
                    <Heart
                      className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-crimson fill-crimson mb-0.5"
                      aria-hidden="true"
                    />
                    <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-burgundy mb-0.5 sm:mb-1" />
                    <span className="text-[7px] sm:text-[9px] font-semibold tracking-[0.18em] uppercase">
                      {storyConfig.song.vinylCenterLabel}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="relative z-10 flex items-center justify-between px-1">
              <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.2em] uppercase text-[#E7B7C4]">
                {storyConfig.song.vinylFooterLabel}
              </span>
              <Sparkles
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ECA2B5]/75"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Music Player & Dedication */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-crimson mb-2 sm:mb-3">
            {storyConfig.song.kicker}
          </p>

          <h2 className="font-serif italic text-3xl sm:text-5xl lg:text-[54px] text-ink leading-[1.06] mb-2 sm:mb-3">
            {storyConfig.song.title}
          </h2>

          <p className="text-sm sm:text-[15px] text-ink-muted mb-1 sm:mb-2">
            {storyConfig.song.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-ink-muted/85 max-w-lg mb-4 sm:mb-7">
            {storyConfig.song.dedication}
          </p>

          {/* Player Surface */}
          <div className="w-full rounded-2xl bg-[#FFFDFB] border border-[#EADAE0] p-4 sm:p-6 shadow-sm mb-4 sm:mb-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-5">
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  aria-label={isPlaying ? 'Pause song' : 'Play song'}
                  className="w-12 h-12 rounded-full bg-blush hover:bg-blush-deep text-crimson flex items-center justify-center transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-crimson/25"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-crimson" />
                  ) : (
                    <Play className="w-5 h-5 fill-crimson ml-0.5" />
                  )}
                </button>

                <div className="min-w-0">
                  <p className="font-serif text-lg sm:text-xl text-ink truncate">
                    {activeTrackTitle}
                  </p>
                  <p className="text-xs text-ink-muted truncate">
                    {isCustomMp3
                      ? `${storyConfig.song.artist} · MP3 ready`
                      : `${storyConfig.song.artist} · Built-in gentle melody`}
                  </p>
                </div>
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/mpeg,audio/mp3,audio/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-blush/80 hover:bg-blush text-crimson px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson/30"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadedAudio ? 'Change MP3' : 'Upload MP3'}</span>
                </button>
              </div>
            </div>

            {/* Interactive Waveform Visualizer */}
            <div
              className="flex items-center justify-between gap-[2px] sm:gap-1 h-9 sm:h-11 mb-2.5 sm:mb-3 cursor-pointer select-none"
              onClick={(e) => {
                if (!duration) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(
                  0,
                  Math.min(1, (e.clientX - rect.left) / rect.width),
                );
                handleSeek(ratio * duration);
              }}
              role="presentation"
            >
              {WAVEFORM_BARS.map((heightFactor, idx) => {
                const barRatio = idx / WAVEFORM_BARS.length;
                const played = barRatio <= progressRatio;
                return (
                  <motion.div
                    key={idx}
                    animate={
                      isPlaying && !prefersReducedMotion
                        ? {
                            scaleY: [
                              heightFactor,
                              Math.min(1, heightFactor + 0.28),
                              Math.max(0.25, heightFactor - 0.18),
                              heightFactor,
                            ],
                          }
                        : {scaleY: heightFactor}
                    }
                    transition={
                      isPlaying
                        ? {
                            duration: 0.7 + (idx % 5) * 0.12,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                        : {duration: 0.25}
                    }
                    style={{height: '100%', originY: 0.5}}
                    className={`flex-1 rounded-full transition-colors ${
                      played ? 'bg-crimson' : 'bg-[#E5B8C4]'
                    }`}
                  />
                );
              })}
            </div>

            {/* Touch-Friendly Progress Scrubber */}
            <div className="py-1 mb-2">
              <input
                type="range"
                aria-label="Seek song progress"
                min={0}
                max={duration || 1}
                step={0.1}
                value={currentTime}
                onChange={(e) => handleSeek(Number(e.target.value))}
                className="w-full accent-crimson h-2 bg-blush rounded-lg cursor-pointer"
              />
            </div>

            {/* Time Display & Volume Control */}
            <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
              <div className="flex items-center gap-1.5 font-mono tabular-nums">
                <span className="text-ink font-medium">
                  {formatAudioTime(currentTime)}
                </span>
                <span aria-hidden="true">/</span>
                <span>{duration > 0 ? formatAudioTime(duration) : '--:--'}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute volume' : 'Mute volume'}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center text-ink-muted hover:text-crimson transition-colors cursor-pointer"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  aria-label="Volume control"
                  min={0}
                  max={1}
                  step={0.01}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setVolume(next);
                    if (next > 0 && isMuted) setIsMuted(false);
                  }}
                  className="w-20 sm:w-24 accent-crimson h-2 bg-blush rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>

          <AnimatePresence>
            {showPreEndMessage && (
              <motion.p
                initial={{opacity: 0, y: 6}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0}}
                className="font-serif italic text-sm sm:text-base text-crimson mb-3 sm:mb-4"
              >
                {isEndingTransition
                  ? 'Taking you to the final chapter...'
                  : storyConfig.song.preEndMessage}
              </motion.p>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={handleContinue}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-full border border-[#DFC0C8] bg-white hover:bg-blush text-crimson px-6 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-4 focus-visible:ring-crimson/20"
          >
            <span>{storyConfig.song.fallbackCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
