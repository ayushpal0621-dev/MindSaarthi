import { motion } from 'motion/react';
import { ArrowLeft, Lock, Play, CheckCircle2, Star, Trophy, Clock, Zap } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export interface GameLevel {
  id: number;
  title: string;
  description: string;
  duration: string;
  reward: number;
  status: 'locked' | 'unlocked' | 'completed';
  type: 'challenge' | 'mini-game' | 'level';
  image?: string;
}

export interface GameData {
  id: number;
  title: string;
  description: string;
  image: string;
  reward: string; // e.g. "20/min"
  levels: GameLevel[];
}

interface GameHubProps {
  game: GameData;
  onBack: () => void;
  onPlayLevel: (levelId: number) => void;
}

export function GameHub({ game, onBack, onPlayLevel }: GameHubProps) {
  const completedLevels = game.levels.filter(l => l.status === 'completed').length;
  const progress = (completedLevels / game.levels.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="min-h-[600px]"
    >
      {/* Header / Hero */}
      <div className="relative h-64 rounded-3xl overflow-hidden mb-8 group">
        <ImageWithFallback
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#6D5BAF]/90 via-[#6D5BAF]/40 to-transparent" />

        <div className="absolute top-6 left-6">
          <button
            onClick={onBack}
            className="px-4 py-2 rounded-xl bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors flex items-center gap-2 text-sm font-medium border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Library
          </button>
        </div>

        <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
          <div>
            <motion.h1
              className="text-4xl font-bold text-white mb-2"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {game.title}
            </motion.h1>
            <motion.p
              className="text-white/80 text-lg max-w-xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {game.description}
            </motion.p>
          </div>

          {/* Overall Stats */}
          <div className="flex gap-4">
            <div className="px-4 py-3 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 text-center">
              <div className="text-xs text-white/60 uppercase tracking-wider mb-1">Levels</div>
              <div className="text-xl font-bold text-white">{game.levels.length}</div>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 text-center">
              <div className="text-xs text-white/60 uppercase tracking-wider mb-1">Reward</div>
              <div className="text-xl font-bold text-[#FFB800] flex items-center gap-1">
                <Star className="w-4 h-4 fill-current" />
                Max {game.levels.reduce((acc, l) => acc + l.reward, 0)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-sm font-medium text-[var(--text-secondary)]">Progress</span>
          <span className="text-sm font-bold text-[var(--primary)]">{Math.round(progress)}% Complete</span>
        </div>
        <div className="h-3 bg-black/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Levels Map / Grid */}
      <div className="grid gap-6 relative">
        {/* Connecting Line (Visual only, centered for vertical flow) */}
        <div className="absolute left-[2rem] top-8 bottom-8 w-0.5 bg-gradient-to-b from-[var(--secondary)]/50 to-[var(--primary)]/20 hidden md:block" />

        {game.levels.map((level, index) => (
          <motion.div
            key={level.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className={`relative pl-0 md:pl-24 group ${level.status === 'locked' ? 'opacity-70' : ''}`}
          >
            {/* Node Marker */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-16 hidden md:flex items-center justify-center z-10">
              <div className={`w-10 h-10 rounded-full border-4 flex items-center justify-center transition-colors ${level.status === 'completed'
                  ? 'bg-[var(--primary)] border-[var(--primary)]'
                  : level.status === 'unlocked'
                    ? 'bg-white border-[var(--secondary)]'
                    : 'bg-[var(--border)] border-[var(--border)]'
                }`}>
                {level.status === 'completed' ? (
                  <CheckCircle2 className="w-5 h-5 text-white" />
                ) : level.status === 'locked' ? (
                  <Lock className="w-4 h-4 text-gray-400" />
                ) : (
                  <div className="w-3 h-3 rounded-full bg-[var(--secondary)] animate-pulse" />
                )}
              </div>
            </div>

            {/* Card */}
            <div
              className={`glass-card grain p-6 rounded-2xl border transition-all duration-300 ${level.status === 'unlocked'
                  ? 'border-[var(--secondary)]/30 hover:border-[var(--secondary)] hover:shadow-lg hover:shadow-[var(--secondary)]/10 cursor-pointer'
                  : 'border-transparent'
                }`}
              onClick={() => level.status !== 'locked' && onPlayLevel(level.id)}
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wide ${level.status === 'completed' ? 'bg-[var(--primary)]/10 text-[var(--primary)]' :
                        level.status === 'unlocked' ? 'bg-[var(--secondary)]/10 text-[var(--secondary)]' :
                          'bg-gray-100 text-gray-400'
                      }`}>
                      Level {index + 1}
                    </span>
                    <span className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      {level.type}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--primary)] transition-colors">
                    {level.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] mb-4 line-clamp-2">
                    {level.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                      <Clock className="w-4 h-4" />
                      {level.duration}
                    </div>
                    <div className="flex items-center gap-1.5 text-[#FFB800] font-medium">
                      <Trophy className="w-4 h-4" />
                      +{level.reward} Tokens
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex flex-col items-center justify-center gap-2">
                  <button
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${level.status === 'locked'
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/30 group-hover:scale-110'
                      }`}
                    disabled={level.status === 'locked'}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (level.status !== 'locked') onPlayLevel(level.id);
                    }}
                  >
                    {level.status === 'completed' ? <Play className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 ml-1 fill-current" />}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
