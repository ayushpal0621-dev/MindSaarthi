import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Calendar, Save, Sparkles, TrendingUp, Smile, Meh, Frown } from 'lucide-react';

interface JournalEntry {
  date: string;
  content: string;
  mood: 'positive' | 'neutral' | 'negative';
}

export function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([
    { date: '2024-11-18', content: 'Today was challenging but I managed to practice mindfulness for 20 minutes. Felt more centered.', mood: 'positive' },
    { date: '2024-11-17', content: 'Work stress was high. Need to remember my breathing exercises.', mood: 'neutral' },
    { date: '2024-11-16', content: 'Great therapy session today. Making real progress on anxiety management.', mood: 'positive' },
    { date: '2024-11-15', content: 'Rough day. But I reached out for support and that helped.', mood: 'negative' },
    { date: '2024-11-14', content: 'Meditation in the morning set a positive tone for the whole day.', mood: 'positive' },
    { date: '2024-11-13', content: 'Feeling grateful for the progress I have made over the past month.', mood: 'positive' },
    { date: '2024-11-12', content: 'Some setbacks today but practicing self-compassion.', mood: 'neutral' },
  ]);
  const [currentEntry, setCurrentEntry] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedMood, setSelectedMood] = useState<'positive' | 'neutral' | 'negative'>('neutral');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleSave = () => {
    if (!currentEntry.trim()) return;

    const newEntry: JournalEntry = {
      date: selectedDate,
      content: currentEntry,
      mood: selectedMood,
    };

    setEntries([newEntry, ...entries]);
    setCurrentEntry('');
  };

  // Generate mood galaxy
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 600;
    canvas.height = 600;

    // Dark space background
    ctx.fillStyle = '#0A0A1A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw stars for each entry
    entries.forEach((entry, i) => {
      const angle = (i / entries.length) * Math.PI * 2;
      const radius = 150 + (i % 3) * 50;
      const x = 300 + Math.cos(angle) * radius;
      const y = 300 + Math.sin(angle) * radius;
      const size = entry.mood === 'positive' ? 6 : entry.mood === 'neutral' ? 4 : 3;

      // Star glow
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 4);
      gradient.addColorStop(0, entry.mood === 'positive' ? 'rgba(132, 212, 200, 0.8)' : 
                               entry.mood === 'neutral' ? 'rgba(168, 158, 214, 0.6)' :
                               'rgba(255, 107, 107, 0.5)');
      gradient.addColorStop(1, 'transparent');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, size * 4, 0, Math.PI * 2);
      ctx.fill();

      // Star core
      ctx.fillStyle = entry.mood === 'positive' ? '#84D4C8' : 
                      entry.mood === 'neutral' ? '#A89ED6' : '#FF6B6B';
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw constellation lines for positive streaks
    let positiveStreak = [];
    for (let i = 0; i < entries.length; i++) {
      if (entries[i].mood === 'positive') {
        positiveStreak.push(i);
        if (positiveStreak.length >= 3) {
          // Draw lines connecting positive entries
          ctx.strokeStyle = 'rgba(132, 212, 200, 0.3)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          
          positiveStreak.forEach((idx, j) => {
            const angle = (idx / entries.length) * Math.PI * 2;
            const radius = 150 + (idx % 3) * 50;
            const x = 300 + Math.cos(angle) * radius;
            const y = 300 + Math.sin(angle) * radius;
            
            if (j === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          });
          
          ctx.stroke();
        }
      } else {
        positiveStreak = [];
      }
    }

    // Add ambient stars
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 1.5;
      
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.5})`;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [entries]);

  return (
    <div className="h-screen pt-24 pb-8 px-12 max-w-[1440px] mx-auto">
      <div className="h-full grid grid-cols-[280px_1fr_600px] gap-6">
        {/* Left Panel - Calendar Heatmap */}
        <div className="flex flex-col gap-6">
          <motion.div
            className="glass-card grain rounded-3xl p-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, type: "spring", damping: 20 }}
          >
            <h4 className="mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Calendar className="w-5 h-5" />
              90-Day View
            </h4>
            
            <div className="space-y-2">
              {Array.from({ length: 13 }).map((_, week) => (
                <div key={week} className="flex gap-1">
                  {Array.from({ length: 7 }).map((_, day) => {
                    const totalDays = week * 7 + day;
                    const hasEntry = totalDays < entries.length;
                    const entry = hasEntry ? entries[totalDays] : null;
                    
                    return (
                      <motion.div
                        key={day}
                        className="w-6 h-6 rounded"
                        style={{
                          background: !hasEntry ? 'rgba(0, 0, 0, 0.05)' :
                                     entry?.mood === 'positive' ? '#84D4C8' :
                                     entry?.mood === 'neutral' ? '#A89ED6' : '#FF6B6B',
                          opacity: hasEntry ? 0.8 : 0.3,
                        }}
                        whileHover={{ scale: 1.2, opacity: 1 }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + totalDays * 0.005 }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
              <div className="flex items-center justify-between mb-2">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Less</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>More</span>
              </div>
              <div className="flex gap-1">
                <div className="w-4 h-4 rounded" style={{ background: 'rgba(0, 0, 0, 0.05)' }} />
                <div className="w-4 h-4 rounded" style={{ background: '#A89ED6', opacity: 0.3 }} />
                <div className="w-4 h-4 rounded" style={{ background: '#84D4C8', opacity: 0.6 }} />
                <div className="w-4 h-4 rounded" style={{ background: '#84D4C8', opacity: 1 }} />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-card grain rounded-3xl p-6 flex-1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, type: "spring", damping: 20 }}
          >
            <h4 className="mb-4" style={{ color: 'var(--text-primary)' }}>
              Insights
            </h4>
            
            <div className="space-y-4">
              <div className="p-4 rounded-xl" style={{ background: 'rgba(132, 212, 200, 0.1)' }}>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4" style={{ color: 'var(--secondary)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Mood Trend
                  </span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  Improving steadily over the past 2 weeks
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Smile className="w-4 h-4" style={{ color: 'var(--secondary)' }} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Positive</span>
                  </div>
                  <span style={{ color: 'var(--text-primary)' }}>
                    {entries.filter(e => e.mood === 'positive').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Meh className="w-4 h-4" style={{ color: 'var(--primary-light)' }} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Neutral</span>
                  </div>
                  <span style={{ color: 'var(--text-primary)' }}>
                    {entries.filter(e => e.mood === 'neutral').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Frown className="w-4 h-4" style={{ color: 'var(--crisis)' }} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Challenging</span>
                  </div>
                  <span style={{ color: 'var(--text-primary)' }}>
                    {entries.filter(e => e.mood === 'negative').length}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Middle Panel - Editor */}
        <motion.div
          className="glass-card grain rounded-3xl p-8 flex flex-col"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: "spring", damping: 20 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 style={{ color: 'var(--text-primary)' }} className="mb-1">
                Today's Reflection
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {new Date(selectedDate).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            
            <div className="flex gap-2">
              {[
                { mood: 'positive' as const, icon: Smile, color: '#84D4C8' },
                { mood: 'neutral' as const, icon: Meh, color: '#A89ED6' },
                { mood: 'negative' as const, icon: Frown, color: '#FF6B6B' },
              ].map(({ mood, icon: Icon, color }) => (
                <motion.button
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    background: selectedMood === mood ? color : 'rgba(0, 0, 0, 0.03)',
                    border: `2px solid ${selectedMood === mood ? color : 'transparent'}`,
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon 
                    className="w-5 h-5" 
                    style={{ color: selectedMood === mood ? 'white' : color }}
                  />
                </motion.button>
              ))}
            </div>
          </div>

          <textarea
            value={currentEntry}
            onChange={(e) => setCurrentEntry(e.target.value)}
            placeholder="Write your thoughts, feelings, and reflections here... This is your safe space."
            className="flex-1 p-6 rounded-2xl resize-none outline-none mb-6"
            style={{
              background: 'rgba(109, 91, 175, 0.03)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
            }}
          />

          <motion.button
            onClick={handleSave}
            className="w-full py-4 rounded-xl flex items-center justify-center gap-3 text-white"
            style={{ background: 'linear-gradient(135deg, #6D5BAF 0%, #A89ED6 100%)' }}
            whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(109, 91, 175, 0.3)' }}
            whileTap={{ scale: 0.98 }}
          >
            <Save className="w-5 h-5" />
            <span>Save Entry</span>
          </motion.button>

          {/* Recent Entries */}
          <div className="mt-8 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
            <h4 className="mb-4" style={{ color: 'var(--text-primary)' }}>
              Recent Entries
            </h4>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {entries.slice(0, 5).map((entry, i) => (
                <motion.div
                  key={i}
                  className="p-4 rounded-xl cursor-pointer transition-all"
                  style={{ background: 'rgba(109, 91, 175, 0.03)' }}
                  whileHover={{ background: 'rgba(109, 91, 175, 0.08)', x: 4 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{
                        background: entry.mood === 'positive' ? '#84D4C8' :
                                   entry.mood === 'neutral' ? '#A89ED6' : '#FF6B6B'
                      }}
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <p 
                    style={{ 
                      fontSize: '0.9rem', 
                      color: 'var(--text-primary)',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {entry.content}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Panel - Mood Galaxy */}
        <motion.div
          className="glass-card grain rounded-3xl p-8 flex flex-col"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, type: "spring", damping: 20 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5" style={{ color: 'var(--secondary)' }} />
            <h4 style={{ color: 'var(--text-primary)' }}>
              Your Mood Galaxy
            </h4>
          </div>

          <p className="mb-6" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Each star represents a journal entry. Constellations form when you have positive streaks.
          </p>

          <div className="flex-1 flex items-center justify-center">
            <motion.canvas
              ref={canvasRef}
              className="rounded-2xl"
              style={{ maxWidth: '100%', maxHeight: '100%' }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring", damping: 20 }}
            />
          </div>

          <div className="mt-6 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ background: '#84D4C8' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Positive Entry
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ background: '#A89ED6' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Neutral Entry
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ background: '#FF6B6B' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Challenging Entry
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
