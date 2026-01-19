import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { X, Sparkles, Waves, Trees, Check, MessageCircle } from 'lucide-react';
import { ChatRoom } from '../ChatRoom';

type Room = 'forest' | 'ocean' | 'zen' | 'chat' | null;

export function EscapeRoomsPage() {
  const [selectedRoom, setSelectedRoom] = useState<Room>(null);
  const [completedActions, setCompletedActions] = useState<number>(0);
  const [showVictory, setShowVictory] = useState(false);

  const rooms = [
    {
      id: 'forest' as Room,
      name: 'Forest Sanctuary',
      icon: Trees,
      description: 'Walk through an enchanted forest filled with gentle sounds and peaceful energy',
      gradient: 'linear-gradient(135deg, #2D5016 0%, #4A7C2F 100%)',
      image: 'https://images.unsplash.com/photo-1730963782375-f40cffade823?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMG5hdHVyZSUyMGZvcmVzdHxlbnwxfHx8fDE3NjM0NzkxMTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'ocean' as Room,
      name: 'Ocean Depths',
      icon: Waves,
      description: 'Dive into tranquil waters where worries dissolve with each wave',
      gradient: 'linear-gradient(135deg, #0A4D68 0%, #1B6B93 100%)',
      image: 'https://images.unsplash.com/photo-1654257962298-4f62c63ce094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwb2NlYW4lMjB3YXZlc3xlbnwxfHx8fDE3NjMzNzQ0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'zen' as Room,
      name: 'Zen Garden',
      icon: Sparkles,
      description: 'Find peace in a minimalist space designed for meditation and reflection',
      gradient: 'linear-gradient(135deg, #6D5BAF 0%, #84D4C8 100%)',
      image: 'https://images.unsplash.com/photo-1735151055127-73c610ae901f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZW4lMjBnYXJkZW4lMjBwZWFjZXxlbnwxfHx8fDE3NjMzOTMzMTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'chat' as Room,
      name: 'Anonymous Chat',
      icon: MessageCircle,
      description: 'Connect with others in a safe, anonymous space to share your thoughts',
      gradient: 'linear-gradient(135deg, #4A148C 0%, #7B1FA2 100%)',
      image: 'https://images.unsplash.com/photo-1516387938699-a93567ec168e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25uZWN0aW9uJTIwbGlnaHRzfGVufDB8fHx8MTc2MzQ3OTExNXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  useEffect(() => {
    if (completedActions >= 5 && !showVictory) {
      setShowVictory(true);
    }
  }, [completedActions, showVictory]);

  if (selectedRoom) {
    return (
      <InteractiveRoom
        room={selectedRoom}
        onClose={() => {
          setSelectedRoom(null);
          setCompletedActions(0);
          setShowVictory(false);
        }}
        onComplete={(count) => setCompletedActions(count)}
        showVictory={showVictory}
      />
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-12 max-w-[1440px] mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-gradient mb-4">Mindful Escape Rooms</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}>
          Immerse yourself in interactive worlds designed for healing
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-8">
        {rooms.map((room, i) => {
          const Icon = room.icon;
          return (
            <motion.div
              key={room.id}
              className="glass-card grain rounded-3xl overflow-hidden cursor-pointer group"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.15, type: "spring", damping: 20 }}
              whileHover={{
                y: -16,
                boxShadow: '0 32px 64px rgba(109, 91, 175, 0.3)',
              }}
              onClick={() => setSelectedRoom(room.id)}
            >
              <div className="relative h-80 overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${room.image})` }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.7) 100%)' }} />

                <div className="absolute top-6 left-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(10px)' }}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white mb-2">{room.name}</h3>
                  <p className="text-white/80" style={{ fontSize: '0.95rem' }}>
                    {room.description}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <motion.div
                  className="flex items-center justify-center gap-2 py-3 rounded-xl text-white"
                  style={{ background: room.gradient }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span>Enter Room</span>
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function InteractiveRoom({
  room,
  onClose,
  onComplete,
  showVictory
}: {
  room: Room;
  onClose: () => void;
  onComplete: (count: number) => void;
  showVictory: boolean;
}) {
  const [draggedItems, setDraggedItems] = useState<Set<number>>(new Set());
  const [affirmations, setAffirmations] = useState<Array<{ text: string; x: number; y: number; vx: number; vy: number }>>([]);

  const handleDrag = (id: number) => {
    const newDragged = new Set(draggedItems);
    newDragged.add(id);
    setDraggedItems(newDragged);
    onComplete(newDragged.size);
  };

  useEffect(() => {
    if (showVictory) {
      const affirmationTexts = [
        'You are healing', 'Peace within', 'शांति (Shanti)', 'You are strong',
        'Inner light', 'You matter', 'आनंद (Anand)', 'Self love', 'You are worthy',
        'Breathe deep', 'स्वस्थ (Swasth)', 'Find joy', 'You are enough', 'Be present',
        'मुक्ति (Mukti)', 'Trust yourself', 'You grow', 'Balance found', 'प्रेम (Prem)',
        'Stay grounded'
      ];

      const newAffirmations = Array.from({ length: 200 }, (_, i) => ({
        text: affirmationTexts[i % affirmationTexts.length],
        x: Math.random() * window.innerWidth,
        y: -50 - Math.random() * 200,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 2 + 1,
      }));
      setAffirmations(newAffirmations);

      const interval = setInterval(() => {
        setAffirmations(prev =>
          prev.map(a => ({
            ...a,
            x: a.x + a.vx,
            y: a.y + a.vy,
            vy: a.vy + 0.1,
          })).filter(a => a.y < window.innerHeight + 100)
        );
      }, 30);

      return () => clearInterval(interval);
    }
  }, [showVictory]);

  return (
    <motion.div
      className="fixed inset-0 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Background based on room */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: room === 'forest'
            ? 'url(https://images.unsplash.com/photo-1730963782375-f40cffade823?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMG5hdHVyZSUyMGZvcmVzdHxlbnwxfHx8fDE3NjM0NzkxMTV8MA&ixlib=rb-4.1.0&q=80&w=1080)'
            : room === 'ocean'
              ? 'url(https://images.unsplash.com/photo-1654257962298-4f62c63ce094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwb2NlYW4lMjB3YXZlc3xlbnwxfHx8fDE3NjMzNzQ0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080)'
              : room === 'zen'
                ? 'url(https://images.unsplash.com/photo-1735151055127-73c610ae901f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZW4lMjBnYXJkZW4lMjBwZWFjZXxlbnwxfHx8fDE3NjMzOTMzMTd8MA&ixlib=rb-4.1.0&q=80&w=1080)'
                : 'url(https://images.unsplash.com/photo-1516387938699-a93567ec168e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25uZWN0aW9uJTIwbGlnaHRzfGVufDB8fHx8MTc2MzQ3OTExNXww&ixlib=rb-4.1.0&q=80&w=1080)',
        }}
      />

      {/* Parallax overlay */}
      <motion.div
        className="absolute inset-0"
        style={{ background: 'rgba(0, 0, 0, 0.3)' }}
        animate={{
          background: ['rgba(0, 0, 0, 0.3)', 'rgba(0, 0, 0, 0.2)', 'rgba(0, 0, 0, 0.3)'],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Close Button */}
      <motion.button
        className="absolute top-8 right-8 w-14 h-14 rounded-full flex items-center justify-center z-50"
        style={{ background: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(10px)' }}
        onClick={onClose}
        whileHover={{ scale: 1.1, background: 'rgba(255, 255, 255, 0.3)' }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <X className="w-6 h-6 text-white" />
      </motion.button>

      {/* Progress - Hide for chat room */}
      {room !== 'chat' && (
        <motion.div
          className="absolute top-8 left-8 px-6 py-3 rounded-2xl z-50"
          style={{ background: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-white" />
            <span className="text-white">
              {draggedItems.size} / 5 interactions
            </span>
          </div>
        </motion.div>
      )}

      {/* Instructions - Hide for chat room */}
      {room !== 'chat' && draggedItems.size < 5 && (
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 px-8 py-4 rounded-2xl z-50 text-center"
          style={{ background: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          animate-pulse="true"
        >
          <p className="text-white text-lg">
            Drag and interact with elements to find peace...
          </p>
        </motion.div>
      )}

      {/* Interactive Elements - Hide for chat room */}
      {room !== 'chat' && (
        <div className="absolute inset-0 flex items-center justify-center">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              drag
              dragElastic={0.2}
              onDragEnd={() => handleDrag(i)}
              className="absolute cursor-grab active:cursor-grabbing"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 2) * 20}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: draggedItems.has(i) ? 0.3 : 1,
                scale: draggedItems.has(i) ? 0.5 : 1,
              }}
              transition={{ delay: 0.5 + i * 0.2, type: "spring", damping: 15 }}
              whileHover={{ scale: 1.2 }}
              whileDrag={{ scale: 1.3, rotate: 10 }}
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                }}
              >
                {room === 'forest' && (
                  <Trees className="w-10 h-10 text-white" />
                )}
                {room === 'ocean' && (
                  <Waves className="w-10 h-10 text-white" />
                )}
                {room === 'zen' && (
                  <Sparkles className="w-10 h-10 text-white" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Victory Affirmations */}
      <AnimatePresence>
        {showVictory && (
          <>
            {affirmations.map((affirmation, i) => (
              <motion.div
                key={i}
                className="absolute text-white text-xl pointer-events-none"
                style={{
                  left: affirmation.x,
                  top: affirmation.y,
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 4 }}
              >
                {affirmation.text}
              </motion.div>
            ))}

            {/* Victory Message */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <motion.div
                className="text-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 10, delay: 1 }}
              >
                <motion.div
                  className="text-white mb-4"
                  style={{ fontSize: '4rem' }}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ✨
                </motion.div>
                <h2 className="text-white mb-4">You found your peace</h2>
                <p className="text-white/80 text-xl">
                  Take this calm with you
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <ChatRoom
        defaultOpen={room === 'chat'}
        variant={room === 'chat' ? 'fullscreen' : 'popup'}
        onClose={() => {
          setSelectedRoom(null);
          setCompletedActions(0);
          setShowVictory(false);
        }}
      />
    </motion.div>
  );
}
