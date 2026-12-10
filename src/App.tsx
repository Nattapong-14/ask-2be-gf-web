import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChapterLetter} from './components/ChapterLetter';
import {ChapterQuestion} from './components/ChapterQuestion';
import {ChapterSong} from './components/ChapterSong';
import {ChapterStory} from './components/ChapterStory';
import {ChapterId, EditorialShell} from './components/EditorialShell';
import {FloatingAmbience} from './components/FloatingAmbience';
import {IntroEnvelope} from './components/IntroEnvelope';

export default function App() {
  const [hasEnteredEnvelope, setHasEnteredEnvelope] = useState(false);
  const [chapter, setChapter] = useState<ChapterId>(1);

  return (
    <AnimatePresence mode="wait">
      {!hasEnteredEnvelope ? (
        <motion.div
          key="intro-envelope"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.45}}
        >
          <IntroEnvelope
            onOpen={() => {
              setHasEnteredEnvelope(true);
              setChapter(1);
            }}
          />
        </motion.div>
      ) : (
        <motion.div
          key="editorial-journey"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{duration: 0.45}}
          className="relative min-h-screen"
        >
          <FloatingAmbience intense={chapter === 4} />

          <EditorialShell
            currentChapter={chapter}
            onSelectChapter={(next) => setChapter(next)}
          >
            <AnimatePresence mode="wait">
              {chapter === 1 && (
                <ChapterLetter
                  key="chapter-1"
                  onContinue={() => setChapter(2)}
                />
              )}
              {chapter === 2 && (
                <ChapterStory
                  key="chapter-2"
                  onContinue={() => setChapter(3)}
                />
              )}
              {chapter === 3 && (
                <ChapterSong
                  key="chapter-3"
                  onContinue={() => setChapter(4)}
                />
              )}
              {chapter === 4 && (
                <ChapterQuestion
                  key="chapter-4"
                  onRevisitStory={() => setChapter(2)}
                />
              )}
            </AnimatePresence>
          </EditorialShell>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
