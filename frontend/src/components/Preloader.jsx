import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ words, onComplete }) {
  const [progress, setProgress] = useState(0);
  const completed = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 250 : 1750;
    const startedAt = performance.now();
    let frameId = 0;

    function tick(now) {
      const elapsed = Math.max(0, now - startedAt);
      const next = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(next);
      if (next === 100) {
        if (!completed.current) {
          completed.current = true;
          window.setTimeout(onComplete, reducedMotion ? 80 : 180);
        }
        return;
      }
      frameId = window.requestAnimationFrame(tick);
    }

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <motion.div
      className="preloader fixed inset-0 z-[100] flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.025 }}
      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="preloader-counter">
        <span>{String(progress).padStart(2, '0')}</span><small>%</small>
        <div className="preloader-track"><motion.span animate={{ scaleX: progress / 100 }} /></div>
      </div>
      <div className="preloader-copy" aria-label={words.join(' ')}>
        {words.map((word, index) => (
          <span className="preloader-word-mask" key={word}>
            <motion.span
              className={index === words.length - 1 ? 'preloader-word is-accent' : 'preloader-word'}
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.2 + index * 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </div>
      <span className="preloader-index">OM KUTWAL <i>·</i> PORTFOLIO</span>
    </motion.div>
  );
}
