import {ReactNode} from 'react';
import {ChevronLeft, ChevronRight, Heart} from 'lucide-react';
import {storyConfig} from '../config/storyConfig';

export type ChapterId = 1 | 2 | 3 | 4;

interface EditorialShellProps {
  currentChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  children: ReactNode;
}

const CHAPTERS: Array<{
  id: ChapterId;
  code: string;
  label: string;
  shortLabel: string;
}> = [
  {id: 1, code: '01', label: 'THE LETTER', shortLabel: 'LETTER'},
  {id: 2, code: '02', label: 'THE STORY', shortLabel: 'STORY'},
  {id: 3, code: '03', label: 'THE SONG', shortLabel: 'SONG'},
  {id: 4, code: '04', label: 'THE QUESTION', shortLabel: 'ASK'},
];

export function EditorialShell({
  currentChapter,
  onSelectChapter,
  children,
}: EditorialShellProps) {
  const handlePrev = () => {
    if (currentChapter > 1) {
      onSelectChapter((currentChapter - 1) as ChapterId);
    }
  };

  const handleNext = () => {
    if (currentChapter < 4) {
      onSelectChapter((currentChapter + 1) as ChapterId);
    }
  };

  return (
    <div className="relative min-h-[100dvh] flex flex-col bg-cream text-ink selection:bg-blush-deep pb-[env(safe-area-inset-bottom)]">
      {/* Persistent Top Editorial Bar */}
      <header className="relative z-20 w-full max-w-[1200px] mx-auto px-4 sm:px-8 pt-2.5 sm:pt-5">
        <div className="flex items-center justify-between gap-3 pb-2.5 sm:pb-3.5 border-b border-[#EADFE2]">
          <button
            type="button"
            onClick={() => onSelectChapter(1)}
            className="flex items-center gap-2 text-left group min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson/40 rounded-md"
          >
            <Heart
              className="w-3.5 h-3.5 text-crimson fill-crimson transition-transform duration-200 group-hover:scale-110 shrink-0"
              aria-hidden="true"
            />
            <span className="font-serif text-base sm:text-[19px] tracking-tight text-ink whitespace-nowrap">
              {storyConfig.siteTitle}
            </span>
          </button>

          <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] sm:tracking-[0.22em] uppercase text-ink-muted whitespace-nowrap">
            {storyConfig.siteSubtitle}
          </span>
        </div>
      </header>

      {/* Main Centered Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-3 sm:py-8">
        <div className="w-full">{children}</div>
      </main>

      {/* Bottom Chapter Progress Bar & Quick Navigation */}
      <footer className="relative z-20 w-full max-w-[1200px] mx-auto px-4 sm:px-8 pb-3 sm:pb-6">
        <div className="pt-2.5 sm:pt-4 border-t border-[#EADFE2] grid grid-cols-4 sm:flex sm:items-center sm:justify-between gap-1 sm:gap-4">
          {CHAPTERS.map((ch) => {
            const isActive = ch.id === currentChapter;
            const isPast = ch.id < currentChapter;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.id)}
                className={`min-h-[44px] flex items-center justify-center sm:justify-start text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.2em] uppercase transition-colors duration-200 whitespace-nowrap px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson/40 rounded ${
                  isActive
                    ? 'text-crimson font-semibold'
                    : isPast
                      ? 'text-ink/75 hover:text-crimson'
                      : 'text-ink-muted/75 hover:text-ink'
                }`}
              >
                <span className="sm:hidden">
                  {ch.code} · {ch.shortLabel}
                </span>
                <span className="hidden sm:inline">
                  {ch.code} / {ch.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating Subtle Chapter Stepper Pill */}
        <div className="mt-1 sm:mt-2.5 flex justify-center">
          <div className="inline-flex items-center bg-[#2A1B20] text-[#F5EAED] rounded-full shadow-md border border-[#3E2930]">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentChapter === 1}
              aria-label="Previous chapter"
              className="min-w-[44px] min-h-[38px] flex items-center justify-center rounded-l-full hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blush"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <button
              type="button"
              onClick={handleNext}
              disabled={currentChapter === 4}
              aria-label="Next chapter"
              className="min-w-[44px] min-h-[38px] flex items-center justify-center rounded-r-full hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blush"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
