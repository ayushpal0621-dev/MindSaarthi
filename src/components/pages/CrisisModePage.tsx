import React from 'react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import ExitHeader from '../ExitHeader';
import { Phone, MessageCircle, Heart, Volume2, VolumeX } from 'lucide-react';

interface CrisisModePageProps {
  onNavigate?: (page: string) => void;
}

export function CrisisModePage({ onNavigate }: CrisisModePageProps) {
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [count, setCount] = useState(4);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const timings: Record<'inhale' | 'hold' | 'exhale', number> = {
      inhale: 4000,
      hold: 7000,
      exhale: 8000,
    };

    const interval = setInterval(() => {
      setPhase((current: 'inhale' | 'hold' | 'exhale') => {
        if (current === 'inhale') return 'hold';
        if (current === 'hold') return 'exhale';
        return 'inhale';
      });
    }, timings[phase as 'inhale' | 'hold' | 'exhale']);

    // Count down timer
    const countInterval = setInterval(() => {
      setCount((c: number) => {
        if (c <= 1) {
          return phase === 'inhale' ? 4 : phase === 'hold' ? 7 : 8;
        }
        return c - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(countInterval);
    };
  }, [phase]);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/zen-sound.mp3');
      audioRef.current.loop = true;
    }

    if (soundOn) {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    } else {
      audioRef.current.pause();
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [soundOn]);

  const messages: Record<'inhale' | 'hold' | 'exhale', string> = {
    inhale: "Breathe in slowly...",
    hold: "Hold gently...",
    exhale: "Release softly...",
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #2D2D52 0%, #1A1A2E 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Exit header (Exit button + clickable favicon) */}
      <ExitHeader onNavigate={onNavigate} />

      {/* Ambient particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Sound Toggle */}
      <motion.button
        className="absolute top-8 right-8 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ background: 'rgba(255, 255, 255, 0.1)' }}
        onClick={() => setSoundOn(!soundOn)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        {soundOn ? (
          <Volume2 className="w-5 h-5 text-white" />
        ) : (
          <VolumeX className="w-5 h-5 text-white" />
        )}
      </motion.button>

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Breathing Circle */}
        <div className="relative w-96 h-96 mx-auto mb-16">
          {/* Outer glow rings */}
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border-2"
              style={{
                borderColor: 'rgba(132, 212, 200, 0.3)',
              }}
              animate={{
                scale: phase === 'inhale' ? [1, 1.3] : phase === 'hold' ? 1.3 : [1.3, 1],
                opacity: [0.6, 0],
              }}
              transition={{
                duration: phase === 'inhale' ? 4 : phase === 'exhale' ? 8 : 7,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Main breathing circle */}
          <motion.div
            className="absolute inset-0 rounded-full flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, rgba(132, 212, 200, 0.3) 0%, rgba(109, 91, 175, 0.2) 100%)',
              boxShadow: '0 0 60px rgba(132, 212, 200, 0.4), inset 0 0 60px rgba(109, 91, 175, 0.2)',
            }}
            animate={{
              scale: phase === 'inhale' ? 1.2 : phase === 'hold' ? 1.2 : 0.8,
            }}
            transition={{
              duration: phase === 'inhale' ? 4 : phase === 'exhale' ? 8 : 7,
              ease: "easeInOut",
            }}
          >
            {/* Inner circle with count */}
            <motion.div
              className="text-center"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="text-white mb-4"
                style={{ fontSize: '6rem', lineHeight: 1 }}
                key={count}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {count}
              </motion.div>
              <motion.div
                className="text-white/80 uppercase tracking-widest"
                style={{ fontSize: '1.25rem' }}
              >
                {phase}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Orbiting hearts */}
          {[0, 90, 180, 270].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: '50%',
                top: '50%',
              }}
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.25,
              }}
            >
              <motion.div
                style={{
                  position: 'absolute',
                  left: `${Math.cos((angle * Math.PI) / 180) * 200}px`,
                  top: `${Math.sin((angle * Math.PI) / 180) * 200}px`,
                  marginLeft: '-12px',
                  marginTop: '-12px',
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5,
                }}
              >
                <Heart className="w-6 h-6 text-white" fill="rgba(255, 255, 255, 0.3)" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Instructions */}
        <motion.div
          className="mb-16"
          animate={{
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <motion.h2
            className="text-white mb-4"
            key={phase}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {messages[phase as 'inhale' | 'hold' | 'exhale']}
          </motion.h2>
          <p className="text-white/60 text-xl">
            You are safe. This moment will pass.
          </p>
        </motion.div>

        {/* Emergency Contacts */}
        <motion.div
          className="flex items-center justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          <motion.a
            href="tel:988"
            className="px-8 py-4 rounded-xl flex items-center gap-3"
            style={{ background: 'rgba(255, 107, 107, 0.9)' }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 8px 24px rgba(255, 107, 107, 0.4)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <Phone className="w-5 h-5 text-white" />
            <div className="text-left">
              <div className="text-white">Crisis Hotline</div>
              <div className="text-white/80" style={{ fontSize: '0.85rem' }}>Call 988</div>
            </div>
          </motion.a>

          <motion.a
            href="sms:741741"
            className="px-8 py-4 rounded-xl flex items-center gap-3"
            style={{ background: 'rgba(132, 212, 200, 0.2)', border: '1px solid rgba(132, 212, 200, 0.3)' }}
            whileHover={{
              scale: 1.05,
              background: 'rgba(132, 212, 200, 0.3)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle className="w-5 h-5 text-white" />
            <div className="text-left">
              <div className="text-white">Text Support</div>
              <div className="text-white/80" style={{ fontSize: '0.85rem' }}>Text HOME to 741741</div>
            </div>
          </motion.a>
        </motion.div>

        {/* Affirmations */}
        <motion.div
          className="mt-16 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <div className="grid grid-cols-3 gap-4">
            {[
              'You are strong',
              'This too shall pass',
              'You are not alone',
              'You are worthy',
              'You are loved',
              'You matter',
            ].map((affirmation, i) => (
              <motion.div
                key={i}
                className="px-4 py-3 rounded-xl text-center"
                style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 + i * 0.1 }}
                whileHover={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  y: -4,
                }}
              >
                <span className="text-white/80" style={{ fontSize: '0.9rem' }}>
                  {affirmation}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
