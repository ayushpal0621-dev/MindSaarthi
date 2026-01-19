import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Main cursor - lotus */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: position.x - 12,
          y: position.y - 12,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          damping: 20,
          stiffness: 300,
          mass: 0.2
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {/* Lotus petals */}
          <motion.path
            d="M12 2C12 2 9 8 9 12C9 14.2 10.3 16 12 16C13.7 16 15 14.2 15 12C15 8 12 2 12 2Z"
            fill="var(--primary)"
            opacity="0.35"
            animate={{ scale: isHovering ? 1.2 : 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <motion.path
            d="M12 16C12 16 8 12 6 10C4 8 3 8 3 10C3 12 5 14 7 15C9 16 12 16 12 16Z"
            fill="var(--secondary)"
            opacity="0.45"
            animate={{ 
              scale: isHovering ? 1.3 : 1,
              rotate: isHovering ? -20 : 0 
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <motion.path
            d="M12 16C12 16 16 12 18 10C20 8 21 8 21 10C21 12 19 14 17 15C15 16 12 16 12 16Z"
            fill="var(--secondary)"
            opacity="0.45"
            animate={{ 
              scale: isHovering ? 1.3 : 1,
              rotate: isHovering ? 20 : 0 
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          {/* Center glow */}
          <motion.circle
            cx="12"
            cy="12"
            r="3"
            fill="var(--primary-light)"
            animate={{
              scale: isHovering ? [1, 1.4, 1] : 1,
              opacity: isHovering ? [0.6, 0.9, 0.6] : 0.6,
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>
      </motion.div>

      {/* Trailing glow */}
      <motion.div
        className="fixed pointer-events-none z-[9998] w-8 h-8 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(94, 218, 207, 0.35) 0%, transparent 70%)',
        }}
        animate={{
          x: position.x - 16,
          y: position.y - 16,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 150,
          mass: 0.5
        }}
      />
    </>
  );
}
