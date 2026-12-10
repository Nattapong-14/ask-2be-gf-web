import {useEffect, useRef, useState} from 'react';
import {useReducedMotion} from 'motion/react';

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  className?: string;
  onComplete?: () => void;
}

export function TypewriterText({
  text,
  speedMs = 26,
  className = '',
  onComplete,
}: TypewriterTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(
    prefersReducedMotion ? text.length : 0,
  );
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(text.length);
      onCompleteRef.current?.();
      return;
    }

    setVisibleCount(0);
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= text.length) {
        window.clearInterval(interval);
        onCompleteRef.current?.();
      }
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [text, speedMs, prefersReducedMotion]);

  const isTyping = visibleCount < text.length;

  return (
    <span
      className={className}
      onClick={() => {
        if (isTyping) {
          setVisibleCount(text.length);
          onCompleteRef.current?.();
        }
      }}
      title={isTyping ? 'Tap to reveal full line' : undefined}
    >
      {text.slice(0, visibleCount)}
      {isTyping && (
        <span
          className="inline-block w-[2px] h-[0.95em] ml-0.5 align-middle bg-crimson/70 animate-pulse"
          aria-hidden="true"
        />
      )}
    </span>
  );
}
