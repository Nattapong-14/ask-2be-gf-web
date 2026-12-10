import {motion, useReducedMotion} from 'motion/react';

const PARTICLES = [
  {id: 1, x: '8%', y: '18%', size: 14, delay: 0, duration: 9, kind: 'heart'},
  {id: 2, x: '88%', y: '16%', size: 12, delay: 1.2, duration: 11, kind: 'sparkle'},
  {id: 3, x: '16%', y: '74%', size: 10, delay: 2.4, duration: 10, kind: 'sparkle'},
  {id: 4, x: '84%', y: '72%', size: 15, delay: 0.7, duration: 12, kind: 'heart'},
  {id: 5, x: '52%', y: '10%', size: 10, delay: 1.8, duration: 9.5, kind: 'heart'},
  {id: 6, x: '92%', y: '46%', size: 11, delay: 3.1, duration: 10.5, kind: 'sparkle'},
  {id: 7, x: '5%', y: '48%', size: 11, delay: 2.0, duration: 11.5, kind: 'sparkle'},
  {id: 8, x: '70%', y: '86%', size: 13, delay: 1.4, duration: 9.8, kind: 'heart'},
] as const;

export function FloatingAmbience({intense = false}: {intense?: boolean}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Soft warm atmospheric glow orbs */}
      <div className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-[#F8D9E0]/45 blur-3xl" />
      <div className="absolute -bottom-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#F6DFD8]/50 blur-3xl" />

      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          style={{left: p.x, top: p.y}}
          className="absolute text-[#C96B84]/35"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, intense ? -26 : -14, 0],
                  opacity: [0.22, intense ? 0.65 : 0.45, 0.22],
                  scale: [1, 1.08, 1],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {p.kind === 'heart' ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
