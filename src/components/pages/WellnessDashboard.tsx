import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  Flame,
  Trophy,
  Target,
  Star,
  Calendar,
  TrendingUp,
  Gamepad2,
  CheckCircle2,
  Circle,
  ShoppingBag,
  Coins,
  Sparkles,
  Brain,
  Wind,
  Music
} from 'lucide-react';
import { GameHub, GameData, GameLevel } from '../wellness/GameHub';
import { ZenGardenGame } from '../wellness/ZenGardenGame';
import { BubbleBreathGame } from '../wellness/BubbleBreathGame';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function WellnessDashboard() {
  const [streak, setStreak] = useState(0);
  const [displayStreak, setDisplayStreak] = useState(0);
  const [tokens, setTokens] = useState(1250);
  const [activeTab, setActiveTab] = useState<'overview' | 'games' | 'shop'>('overview');
  const [selectedGame, setSelectedGame] = useState<GameData | null>(null);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Mock Data
  const [dailyTasks, setDailyTasks] = useState([
    { id: 1, title: 'Morning Meditation', reward: 50, completed: true },
    { id: 2, title: 'Gratitude Journal', reward: 30, completed: false },
    { id: 3, title: 'Breathing Exercise', reward: 20, completed: false },
    { id: 4, title: 'Complete Mood Check-in', reward: 40, completed: false },
  ]);

  const games: GameData[] = [
    {
      id: 1,
      title: 'Zen Garden Builder',
      description: 'Create your own peaceful sanctuary using raked sand, stones, and plants. Focus on balance and harmony.',
      image: 'https://images.unsplash.com/photo-1649706992907-e83967175a52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZW4lMjBnYXJkZW4lMjBzYW5kJTIwY2FsbWluZ3xlbnwxfHx8fDE3NjM2NjA3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      reward: '20/min',
      levels: [
        { id: 101, title: 'Sand Raking Basics', description: 'Learn the art of creating smooth, flowing patterns in the sand to clear your mind.', duration: '5 min', reward: 50, status: 'completed', type: 'challenge' },
        { id: 102, title: 'Stone Placement', description: 'Find the perfect balance by placing stones in harmony with your raked patterns.', duration: '8 min', reward: 80, status: 'unlocked', type: 'mini-game' },
        { id: 103, title: 'The Koi Pond', description: 'Design a living water feature that brings life and movement to your stillness.', duration: '15 min', reward: 150, status: 'locked', type: 'level' },
      ]
    },
    {
      id: 2,
      title: 'Bubble Breath',
      description: 'Sync your breathing with floating bubbles to reduce anxiety and regain focus.',
      image: 'https://images.unsplash.com/photo-1741512770954-a23b91b559f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWJibGUlMjBmbG9hdGluZyUyMGNhbG1pbmd8ZW58MXx8fHwxNzYzNjYwNzIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      reward: '15/min',
      levels: [
        { id: 201, title: 'Box Breathing', description: 'Inhale, hold, exhale, hold. A simple technique to reset your stress response.', duration: '3 min', reward: 30, status: 'completed', type: 'challenge' },
        { id: 202, title: 'Deep Ocean Dive', description: 'Practice deep lung expansion while guiding a bubble through the deep sea.', duration: '5 min', reward: 50, status: 'completed', type: 'mini-game' },
        { id: 203, title: 'Rhythm of Air', description: 'Match your breath to the changing tempo of the wind and bubbles.', duration: '10 min', reward: 100, status: 'unlocked', type: 'level' },
      ]
    },
    {
      id: 3,
      title: 'Memory Flows',
      description: 'A calming pattern recognition game to gently stimulate your mind without stress.',
      image: 'https://images.unsplash.com/photo-1561939118-005613f12ff0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG1lbW9yeSUyMGdhbWUlMjBjYWxtaW5nfGVufDF8fHx8MTc2MzY2MDcyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      reward: '30/game',
      levels: [
        { id: 301, title: 'Color Harmony', description: 'Match complementary colors that appear in a soothing sequence.', duration: '4 min', reward: 40, status: 'unlocked', type: 'mini-game' },
        { id: 302, title: 'Sound Shapes', description: 'Recall the sequence of gentle chimes and visual shapes.', duration: '6 min', reward: 60, status: 'locked', type: 'challenge' },
        { id: 303, title: 'River Path', description: 'Remember the path of the leaf flowing down the river.', duration: '8 min', reward: 80, status: 'locked', type: 'level' },
      ]
    },
  ];

  const rewards = [
    { id: 1, title: 'Golden Lotus Avatar', cost: 500, image: 'https://images.unsplash.com/photo-1559491687-bddee4f225d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3R1cyUyMGZsb3dlciUyMGdsb3dpbmclMjBkaWdpdGFsJTIwYXJ0fGVufDF8fHx8MTc2MzY2MDcyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', owned: false },
    { id: 2, title: 'Rainy Window Theme', cost: 1000, image: 'https://images.unsplash.com/photo-1709483069588-bd6d87939f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWluJTIwd2luZG93JTIwY296eXxlbnwxfHx8fDE3NjM2NjA3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', owned: true },
    { id: 3, title: 'Premium Meditation', cost: 750, image: 'https://images.unsplash.com/photo-1649706992907-e83967175a52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZW4lMjBnYXJkZW4lMjBzYW5kJTIwY2FsbWluZ3xlbnwxfHx8fDE3NjM2NjA3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', owned: false },
  ];

  const achievements = [
    { icon: Calendar, title: '7-Day Streak', completed: true, color: '#84D4C8' },
    { icon: Star, title: 'First Session', completed: true, color: '#A89ED6' },
    { icon: Target, title: '30-Day Goal', completed: false, color: '#6D5BAF' },
    { icon: Trophy, title: 'Wellness Master', completed: false, color: '#FFB800' },
    { icon: Gamepad2, title: 'Gamer', completed: true, color: '#FF6B6B' },
    { icon: ShoppingBag, title: 'Collector', completed: false, color: '#6D5BAF' },
  ];

  useEffect(() => {
    const targetStreak = 47;
    setStreak(targetStreak);

    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setDisplayStreak(current);
      if (current >= targetStreak) {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 400;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
      opacity: number;

      constructor() {
        this.x = 200 + (Math.random() - 0.5) * 40;
        this.y = 200 + (Math.random() - 0.5) * 40;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = -Math.random() * 3 - 2;
        this.life = 0;
        this.maxLife = 60 + Math.random() * 40;
        this.size = 2 + Math.random() * 3;
        this.opacity = 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        this.opacity = 1 - (this.life / this.maxLife);
        this.vy += 0.05;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.globalAlpha = this.opacity;

        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        gradient.addColorStop(0, '#FFB800');
        gradient.addColorStop(0.5, '#FF6B6B');
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      isDead() {
        return this.life >= this.maxLife;
      }
    }

    const particles: Particle[] = [];

    function animate() {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (particles.length < 30) {
        particles.push(new Particle());
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw(ctx);
        if (particles[i].isDead()) {
          particles.splice(i, 1);
        }
      }

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  const handleTaskToggle = (taskId: number) => {
    setDailyTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        if (!task.completed) {
          setTokens(t => t + task.reward);
        } else {
          setTokens(t => t - task.reward);
        }
        return { ...task, completed: !task.completed };
      }
      return task;
    }));
  };

  const handlePlayLevel = (levelId: number) => {
    setActiveLevel(levelId);
  };

  const handleLevelComplete = (score: number) => {
    setTokens(t => t + score);
    setActiveLevel(null);
    // Update level status in games array (in a real app, this would be an API call)
    // For now, we just close the game and show a success message
    alert(`Level Completed! You earned ${score} tokens.`);
  };

  if (activeLevel && selectedGame?.title === 'Zen Garden Builder') {
    return (
      <ZenGardenGame
        levelId={activeLevel}
        onComplete={handleLevelComplete}
        onBack={() => setActiveLevel(null)}
      />
    );
  }

  if (selectedGame) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-12 max-w-[1440px] mx-auto">
        <GameHub
          game={selectedGame}
          onBack={() => setSelectedGame(null)}
          onPlayLevel={handlePlayLevel}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-12 max-w-[1440px] mx-auto">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div>
          <h2 className="text-gradient mb-2">Gamified Wellness</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Level up your mental health journey
          </p>
        </div>

        {/* Token Display */}
        <motion.div
          className="flex items-center gap-3 px-6 py-3 rounded-2xl glass-card grain"
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-10 h-10 rounded-full bg-[#FFB800]/20 flex items-center justify-center">
            <Coins className="w-5 h-5 text-[#FFB800]" />
          </div>
          <div>
            <div className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-semibold">Tokens</div>
            <motion.div
              key={tokens}
              className="text-2xl font-bold text-[var(--text-primary)]"
              initial={{ scale: 1.2, color: '#FFB800' }}
              animate={{ scale: 1, color: 'var(--text-primary)' }}
            >
              {tokens.toLocaleString()}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-[350px_1fr] gap-8">
        {/* LEFT COLUMN: Streak & Tasks */}
        <div className="space-y-8">
          {/* Streak Orb - Simplified */}
          <motion.div
            className="glass-card grain rounded-3xl p-8 relative overflow-hidden text-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="relative h-48 w-48 mx-auto mb-6">
              <canvas
                ref={canvasRef}
                className="absolute inset-0 m-auto opacity-50"
                style={{ pointerEvents: 'none' }}
              />
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="text-center">
                  <div className="text-5xl font-bold text-[var(--text-primary)] mb-1">{displayStreak}</div>
                  <div className="text-[var(--text-secondary)]">Day Streak</div>
                </div>
              </div>
              {/* Circular Progress */}
              <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                <circle cx="50%" cy="50%" r="80" fill="none" stroke="var(--border)" strokeWidth="8" />
                <motion.circle
                  cx="50%" cy="50%" r="80"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="502"
                  strokeDashoffset={502 - (502 * (streak % 100)) / 100}
                  initial={{ strokeDashoffset: 502 }}
                  animate={{ strokeDashoffset: 502 - (502 * (streak % 100)) / 100 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#84D4C8" />
                    <stop offset="100%" stopColor="#6D5BAF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-[var(--text-secondary)]">
              <Flame className="w-4 h-4 text-[#FFB800]" />
              <span>Keep it up! You're on fire.</span>
            </div>
          </motion.div>

          {/* Daily Tasks */}
          <motion.div
            className="glass-card grain rounded-3xl p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[var(--primary)]" />
              Daily Quests
            </h3>
            <div className="space-y-3">
              {dailyTasks.map((task) => (
                <motion.div
                  key={task.id}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${task.completed
                    ? 'bg-[var(--primary)]/10 border-[var(--primary)]/20'
                    : 'bg-white/40 border-white/20 hover:bg-white/60'
                    }`}
                  onClick={() => handleTaskToggle(task.id)}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-[var(--primary)] border-[var(--primary)]' : 'border-[var(--text-secondary)]'
                      }`}>
                      {task.completed && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className={`text-sm font-medium ${task.completed ? 'text-[var(--primary)] line-through' : 'text-[var(--text-primary)]'}`}>
                      {task.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-semibold text-[#FFB800]">
                    +{task.reward} <Coins className="w-3 h-3" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements Mini */}
          <motion.div
            className="glass-card grain rounded-3xl p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#FFB800]" />
              Achievements
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {achievements.map((ach, i) => {
                const Icon = ach.icon;
                return (
                  <div
                    key={i}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-1 text-center p-1 border ${ach.completed ? 'bg-white/40 border-transparent' : 'bg-black/5 border-transparent opacity-50'
                      }`}
                    title={ach.title}
                  >
                    <Icon className="w-6 h-6" style={{ color: ach.completed ? ach.color : 'inherit' }} />
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Games & Rewards */}
        <div className="space-y-8">

          {/* Tabs */}
          <div className="flex gap-4 border-b border-[var(--border)] pb-1 mb-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 font-medium text-sm transition-colors relative ${activeTab === 'overview' ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
            >
              Overview
              {activeTab === 'overview' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--primary)]" />}
            </button>
            <button
              onClick={() => setActiveTab('games')}
              className={`px-4 py-2 font-medium text-sm transition-colors relative ${activeTab === 'games' ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
            >
              Games Library
              {activeTab === 'games' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--primary)]" />}
            </button>
            <button
              onClick={() => setActiveTab('shop')}
              className={`px-4 py-2 font-medium text-sm transition-colors relative ${activeTab === 'shop' ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
            >
              Rewards Shop
              {activeTab === 'shop' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--primary)]" />}
            </button>
          </div>

          {/* Games Section */}
          <AnimatePresence mode="wait">
            {(activeTab === 'overview' || activeTab === 'games') && (
              <motion.div
                key="games"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mb-12"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] flex items-center gap-2">
                    <Gamepad2 className="w-6 h-6 text-[var(--secondary)]" />
                    {activeTab === 'games' ? 'All Games' : 'Recommended for You'}
                  </h3>
                  {activeTab === 'overview' && (
                    <button
                      onClick={() => setActiveTab('games')}
                      className="text-sm text-[var(--primary)] hover:underline"
                    >
                      View All
                    </button>
                  )}
                </div>

                <div className={`grid ${activeTab === 'games' ? 'grid-cols-2' : 'grid-cols-2'} gap-6`}>
                  {games.map((game) => (
                    <motion.div
                      key={game.id}
                      className="glass-card grain rounded-3xl overflow-hidden group cursor-pointer"
                      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(109, 91, 175, 0.15)' }}
                      onClick={() => setSelectedGame(game)}
                    >
                      <div className="h-48 overflow-hidden relative">
                        <ImageWithFallback
                          src={game.image}
                          alt={game.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-medium flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#FFB800]" />
                          Earn {game.reward}
                        </div>
                      </div>
                      <div className="p-6">
                        <h4 className="font-semibold text-lg text-[var(--text-primary)] mb-2">{game.title}</h4>
                        <p className="text-sm text-[var(--text-secondary)] mb-6 line-clamp-2">
                          {game.description}
                        </p>
                        <button className="w-full py-3 rounded-xl bg-[var(--primary)] text-white font-medium hover:opacity-90 transition-all flex items-center justify-center gap-2">
                          <Gamepad2 className="w-4 h-4" />
                          Play Now
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Rewards Section */}
            {(activeTab === 'overview' || activeTab === 'shop') && (
              <motion.div
                key="shop"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] flex items-center gap-2">
                    <ShoppingBag className="w-6 h-6 text-[var(--primary)]" />
                    Rewards Shop
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                    <span>Balance:</span>
                    <span className="font-bold text-[#FFB800]">{tokens}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  {rewards.map((item) => (
                    <motion.div
                      key={item.id}
                      className={`glass-card grain rounded-3xl overflow-hidden p-4 ${item.owned ? 'opacity-60 grayscale' : ''
                        }`}
                      whileHover={!item.owned ? { y: -4 } : {}}
                    >
                      <div className="aspect-square rounded-2xl overflow-hidden mb-4 relative">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        {item.owned && (
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <span className="px-3 py-1 bg-white/90 text-[var(--text-primary)] text-xs font-bold rounded-full">
                              OWNED
                            </span>
                          </div>
                        )}
                      </div>
                      <h4 className="font-medium text-[var(--text-primary)] mb-1 text-sm truncate">{item.title}</h4>
                      <div className="flex items-center justify-between mt-3">
                        <div className="font-bold text-[#FFB800] text-sm flex items-center gap-1">
                          {item.cost} <Coins className="w-3 h-3" />
                        </div>
                        {!item.owned && (
                          <button
                            className="px-3 py-1.5 rounded-lg bg-[var(--secondary)]/10 text-[var(--secondary)] text-xs font-bold hover:bg-[var(--secondary)] hover:text-white transition-all"
                            onClick={() => setTokens(t => t >= item.cost ? t - item.cost : t)}
                          >
                            Redeem
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
