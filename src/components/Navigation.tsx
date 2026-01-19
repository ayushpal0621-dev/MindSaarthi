import { motion } from 'motion/react';
import { Home, MessageSquare, Users, Trophy, Heart, BookOpen, Map } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'ai-therapist', label: 'AI Therapist', icon: MessageSquare },
    { id: 'find-therapist', label: 'Find Therapist', icon: Users },
    { id: 'dashboard', label: 'Wellness', icon: Trophy },
    { id: 'crisis', label: 'Safe Space', icon: Heart },
    { id: 'escape-rooms', label: 'Escape Rooms', icon: Map },
    { id: 'journal', label: 'Journal', icon: BookOpen },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 glass-card grain"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", damping: 20, stiffness: 150, delay: 1 }}
    >
      <div className="max-w-[1440px] mx-auto px-12 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", damping: 15, stiffness: 300 }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C12 2 9 8 9 12C9 14.2 10.3 16 12 16C13.7 16 15 14.2 15 12C15 8 12 2 12 2Z" fill="white" opacity="0.9" />
              <path d="M12 16C12 16 8 12 6 10C4 8 3 8 3 10C3 12 5 14 7 15C9 16 12 16 12 16Z" fill="white" opacity="0.7" />
              <path d="M12 16C12 16 16 12 18 10C20 8 21 8 21 10C21 12 19 14 17 15C15 16 12 16 12 16Z" fill="white" opacity="0.7" />
            </svg>
          </div>
          <div>
            <h3 className="text-gradient">MindSaarthi</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Your Healing Sanctuary</p>
          </div>
        </motion.div>

        {/* Nav Items */}
        <div className="flex items-center gap-2">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="relative px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all"
                style={{
                  background: isActive ? 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)' : 'transparent',
                  color: isActive ? 'white' : 'var(--text-secondary)',
                }}
                whileHover={{
                  y: -2,
                  background: isActive ? 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)' : 'rgba(94, 218, 207, 0.12)',
                }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.2 + index * 0.1,
                  type: "spring",
                  damping: 18,
                  stiffness: 200
                }}
              >
                <Icon className="w-4 h-4" />
                <span style={{ fontSize: '0.9rem' }}>{item.label}</span>

                {isActive && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                    style={{ background: 'white' }}
                    layoutId="activeTab"
                    transition={{ type: "spring", damping: 18, stiffness: 300 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
