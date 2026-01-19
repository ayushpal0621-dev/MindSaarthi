import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Heart, Phone, MessageCircle, X } from 'lucide-react';

interface CrisisOrbProps {
  isNegativeEmotion?: boolean;
  onActivate?: () => void;
}

export function CrisisOrb({ isNegativeEmotion = false, onActivate }: CrisisOrbProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    setIsExpanded(!isExpanded);
    if (onActivate && !isExpanded) {
      onActivate();
    }
  };

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", damping: 15, stiffness: 200 }}
    >
      <AnimatePresence>
        {!isExpanded ? (
          <motion.button
            key="orb"
            onClick={handleClick}
            className="relative w-16 h-16 rounded-full flex items-center justify-center group"
            style={{
              background: isNegativeEmotion
                ? 'linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)'
                : 'linear-gradient(135deg, #6D5BAF 0%, #A89ED6 100%)',
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: isNegativeEmotion
                ? [
                  '0 0 0 0 rgba(255, 107, 107, 0.4)',
                  '0 0 0 20px rgba(255, 107, 107, 0)',
                ]
                : [
                  '0 0 0 0 rgba(109, 91, 175, 0.4)',
                  '0 0 0 20px rgba(109, 91, 175, 0)',
                ],
            }}
            transition={{
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <Heart className="w-7 h-7 text-white" fill="white" />
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            className="glass-card grain rounded-3xl p-6 w-80"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 18, stiffness: 200 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 style={{ color: 'var(--text-primary)' }}>We're Here For You</h4>
              <button
                onClick={() => setIsExpanded(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#E6E8F0] transition-colors"
              >
                <X className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
              </button>
            </div>

            <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
              If you're in crisis, please reach out. You're not alone.
            </p>

            <div className="space-y-3">
              <motion.button
                onClick={onActivate}
                className="w-full flex items-center gap-3 p-4 rounded-xl transition-all"
                style={{ background: 'var(--crisis)' }}
                whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(255, 107, 107, 0.3)' }}
                transition={{ type: "spring", damping: 18, stiffness: 200 }}
              >
                <Phone className="w-5 h-5 text-white" />
                <span className="text-white">Enter Safe Space</span>
              </motion.button>

              <motion.a
                href="tel:988"
                className="w-full flex items-center gap-3 p-4 rounded-xl transition-all glass-card"
                whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(109, 91, 175, 0.15)' }}
                transition={{ type: "spring", damping: 18, stiffness: 200 }}
              >
                <Phone className="w-5 h-5" style={{ color: 'var(--primary)' }} />
                <div className="flex-1 text-left">
                  <div style={{ color: 'var(--text-primary)' }}>Crisis Hotline</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Call 808-4611007 - 24/7</div>
                </div>
              </motion.a>

              <motion.button
                className="w-full flex items-center gap-3 p-4 rounded-xl transition-all glass-card"
                whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(109, 91, 175, 0.15)' }}
                transition={{ type: "spring", damping: 18, stiffness: 200 }}
              >
                <MessageCircle className="w-5 h-5" style={{ color: 'var(--secondary)' }} />
                <div className="flex-1 text-left">
                  <div style={{ color: 'var(--text-primary)' }}>Text Support</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Text HOME to 14416</div>
                </div>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
