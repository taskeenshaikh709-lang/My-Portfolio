import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'portfolio_intro_seen';

export default function IntroSplash() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const duration = prefersReducedMotion ? 700 : 3200;

    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, 'true');
      } catch {
        // Ignore storage errors in restricted environments
      }
      setVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [visible]);

  const handleDismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio Introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#080808] text-white flex flex-col items-center justify-center px-6 text-center overflow-hidden"
        >
          {/* Subtle lavender ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[280px] sm:w-[440px] h-[280px] sm:h-[440px] rounded-full blur-[110px] opacity-25"
            style={{
              background:
                'radial-gradient(circle, rgba(196,181,253,0.6) 0%, rgba(8,8,8,0) 70%)',
            }}
          />

          <div className="relative z-10 max-w-2xl w-full flex flex-col items-center">
            {/* Top label */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#C4B5FD]"
            >
              DATA SCIENCE STUDENT
            </motion.p>

            {/* Name Reveal */}
            <div className="overflow-hidden mt-4">
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-serif text-4xl sm:text-6xl lg:text-7xl tracking-tight font-normal text-white"
              >
                TASKEEN SHAIKH
              </motion.h1>
            </div>

            {/* Subtle animated lavender accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.95,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-28 sm:w-40 h-px bg-gradient-to-r from-transparent via-[#C4B5FD] to-transparent mt-5 origin-center"
            />

            {/* Specialization subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.25 }}
              className="mt-5 text-xs sm:text-sm font-mono tracking-wider text-white/70"
            >
              B.Tech CSE | Specialization in Data Science
            </motion.p>
          </div>

          {/* Unobtrusive Skip button */}
          <motion.button
            type="button"
            onClick={handleDismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
            className="absolute bottom-8 right-6 sm:right-10 text-[11px] font-mono uppercase tracking-[0.2em] text-white/45 hover:text-white transition-colors px-3 py-2"
          >
            Skip →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
