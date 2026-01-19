import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

interface IntroAnimationProps {
  onComplete: () => void;
}

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 1000),
      setTimeout(() => setStage(2), 2500),
      setTimeout(() => setStage(3), 4500),
      setTimeout(() => setStage(4), 6500),
      setTimeout(() => onComplete(), 8000),
    ];

    return () => timers.forEach(timer => clearTimeout(timer));
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center"
        style={{
          background:
            'radial-gradient(circle at 30% 10%, rgba(140, 149, 255, 0.35), transparent 50%), ' +
            'radial-gradient(circle at 80% 0%, rgba(94, 218, 207, 0.25), transparent 60%), ' +
            '#030713',
        }}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        {/* Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white"
              initial={{
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 50,
                opacity: 0,
              }}
              animate={{
                y: -50,
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* Logo Animation */}
        <div className="relative z-10">
          {stage >= 0 && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: stage >= 1 ? 1.2 : 1, rotate: 0 }}
              transition={{ duration: 1.2, type: "spring", damping: 12, stiffness: 100 }}
              className="mb-8"
            >
              <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto">
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Blooming Lotus */}
                <motion.path
                  d="M60 10C60 10 45 40 45 60C45 71 51.5 80 60 80C68.5 80 75 71 75 60C75 40 60 10 60 10Z"
                  fill="white"
                  opacity="0.9"
                  filter="url(#glow)"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: stage >= 1 ? 1 : 0,
                    opacity: stage >= 1 ? 0.9 : 0,
                  }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
                <motion.path
                  d="M60 80C60 80 40 60 30 50C20 40 15 40 15 50C15 60 25 70 35 75C45 80 60 80 60 80Z"
                  fill="white"
                  opacity="0.8"
                  filter="url(#glow)"
                  initial={{ scale: 0, rotate: 0, opacity: 0 }}
                  animate={{ 
                    scale: stage >= 1 ? 1 : 0,
                    rotate: stage >= 1 ? 0 : -90,
                    opacity: stage >= 1 ? 0.8 : 0,
                  }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                />
                <motion.path
                  d="M60 80C60 80 80 60 90 50C100 40 105 40 105 50C105 60 95 70 85 75C75 80 60 80 60 80Z"
                  fill="white"
                  opacity="0.8"
                  filter="url(#glow)"
                  initial={{ scale: 0, rotate: 0, opacity: 0 }}
                  animate={{ 
                    scale: stage >= 1 ? 1 : 0,
                    rotate: stage >= 1 ? 0 : 90,
                    opacity: stage >= 1 ? 0.8 : 0,
                  }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                />
                <motion.path
                  d="M60 80C60 80 50 90 40 95C30 100 20 100 20 90C20 80 30 75 40 75C50 75 60 80 60 80Z"
                  fill="white"
                  opacity="0.7"
                  filter="url(#glow)"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: stage >= 1 ? 1 : 0,
                    opacity: stage >= 1 ? 0.7 : 0,
                  }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                />
                <motion.path
                  d="M60 80C60 80 70 90 80 95C90 100 100 100 100 90C100 80 90 75 80 75C70 75 60 80 60 80Z"
                  fill="white"
                  opacity="0.7"
                  filter="url(#glow)"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: stage >= 1 ? 1 : 0,
                    opacity: stage >= 1 ? 0.7 : 0,
                  }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                />
                
                {/* Center */}
                <motion.circle
                  cx="60"
                  cy="60"
                  r="12"
                  fill="white"
                  filter="url(#glow)"
                  initial={{ scale: 0 }}
                  animate={{ 
                    scale: stage >= 1 ? [1, 1.2, 1] : 0,
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </svg>
            </motion.div>
          )}

          {/* Text */}
          {stage >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-white mb-2">MindSaarthi</h1>
              {stage >= 3 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-white/80 text-xl"
                >
                  Welcome home
                </motion.p>
              )}
            </motion.div>
          )}

          {/* Subtle glow around text */}
          {stage >= 3 && (
            <motion.div
              className="absolute inset-0 -z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.3, scale: 1.5 }}
              transition={{ duration: 1.5 }}
              style={{
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%)',
                filter: 'blur(40px)',
              }}
            />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
