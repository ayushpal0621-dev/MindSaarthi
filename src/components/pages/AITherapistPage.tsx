import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Send, Smile, Meh, Frown, TrendingUp, Calendar } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  sentiment?: 'positive' | 'neutral' | 'negative';
}

export function AITherapistPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm here to support you. How are you feeling today?",
      sender: 'ai',
      timestamp: new Date(),
      sentiment: 'positive'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date(),
      sentiment: 'neutral'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      console.log('Sending request to Langflow...');
      const response = await fetch('/api/langflow/lf/6327827d-3c34-4d82-a5e0-09a3adb65f35/api/v1/run/16ce6e36-1a8d-47ac-9832-b5aa4ae13dd7?stream=false', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': '',
          'X-DataStax-Current-Org': 'e21c6744-801a-4bc0-aca8-7ee50170ce5f'
        },
        body: JSON.stringify({
          input_value: userMessage.text,
          input_type: 'chat',
          output_type: 'chat',
          tweaks: {}
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Langflow API Error:', response.status, errorText);
        throw new Error(`Server responded with ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      console.log('Langflow Response:', data);

      // robust parsing for different langflow versions
      const aiText =
        data.outputs?.[0]?.outputs?.[0]?.results?.message?.text ||
        data.outputs?.[0]?.outputs?.[0]?.results?.message?.data?.text ||
        data.outputs?.[0]?.outputs?.[0]?.artifacts?.message ||
        "I received a response, but couldn't parse the message.";

      const aiMessage: Message = {
        id: messages.length + 2,
        text: aiText,
        sender: 'ai',
        timestamp: new Date(),
        sentiment: 'positive'
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error calling Langflow:', error);
      const errorMessage: Message = {
        id: messages.length + 2,
        text: `Sorry, I couldn't reach the server. Error: ${error instanceof Error ? error.message : String(error)}`,
        sender: 'ai',
        timestamp: new Date(),
        sentiment: 'neutral'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const moodStats = {
    positive: messages.filter(m => m.sentiment === 'positive').length,
    neutral: messages.filter(m => m.sentiment === 'neutral').length,
    negative: messages.filter(m => m.sentiment === 'negative').length,
  };

  return (
    <div className="h-screen pt-24 pb-8 px-12 max-w-[1440px] mx-auto">
      <div className="h-full grid grid-cols-[400px_1fr] gap-6">
        {/* Left Sidebar - History & Insights */}
        <div className="flex flex-col gap-6">
          {/* Mood Insights */}
          <motion.div
            className="glass-card grain rounded-3xl p-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, type: "spring", damping: 20 }}
          >
            <h4 className="mb-4" style={{ color: 'var(--text-primary)' }}>
              Session Insights
            </h4>

            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smile className="w-4 h-4" style={{ color: 'var(--secondary)' }} />
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Positive</span>
                </div>
                <div style={{ color: 'var(--text-primary)' }}>{moodStats.positive}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Meh className="w-4 h-4" style={{ color: 'var(--primary-light)' }} />
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Neutral</span>
                </div>
                <div style={{ color: 'var(--text-primary)' }}>{moodStats.neutral}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Frown className="w-4 h-4" style={{ color: 'var(--crisis)' }} />
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Needs Support</span>
                </div>
                <div style={{ color: 'var(--text-primary)' }}>{moodStats.negative}</div>
              </div>
            </div>

            <div className="p-4 rounded-xl" style={{ background: 'rgba(109, 91, 175, 0.05)' }}>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4" style={{ color: 'var(--secondary)' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Today's Mood Trend
                </span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                You're showing signs of emotional awareness. Keep expressing yourself!
              </p>
            </div>
          </motion.div>

          {/* Recent Sessions */}
          <motion.div
            className="glass-card grain rounded-3xl p-6 flex-1 overflow-hidden flex flex-col"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, type: "spring", damping: 20 }}
          >
            <h4 className="mb-4" style={{ color: 'var(--text-primary)' }}>
              Recent Sessions
            </h4>

            <div className="space-y-3 overflow-y-auto flex-1">
              {[
                { date: 'Today, 2:30 PM', topic: 'Anxiety Management', mood: 'positive' },
                { date: 'Yesterday, 5:15 PM', topic: 'Work Stress', mood: 'neutral' },
                { date: '2 days ago', topic: 'Sleep Issues', mood: 'neutral' },
                { date: '3 days ago', topic: 'Relationship Talk', mood: 'positive' },
              ].map((session, i) => (
                <motion.div
                  key={i}
                  className="p-4 rounded-xl cursor-pointer transition-all"
                  style={{ background: 'rgba(109, 91, 175, 0.03)' }}
                  whileHover={{
                    background: 'rgba(109, 91, 175, 0.08)',
                    x: 4,
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-3 h-3" style={{ color: 'var(--text-secondary)' }} />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {session.date}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                    {session.topic}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Panel - Chat */}
        <motion.div
          className="glass-card grain rounded-3xl p-8 flex flex-col"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, type: "spring", damping: 20 }}
        >
          {/* AI Avatar Header */}
          <div
            className="flex items-center gap-4 mb-8 pb-6"
            style={{ borderBottom: '1px solid var(--border)' }}
          >
            <BreathingAvatar sentiment="positive" />
            <div className="flex-1">
              <h3 style={{ color: 'var(--text-primary)' }}>Your AI Companion</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Always here to listen • Completely confidential
              </p>
            </div>
            <div
              className="px-4 py-2 rounded-full"
              style={{ background: 'rgba(132, 212, 200, 0.15)' }}
            >
              <span style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>
                Active
              </span>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-4 mb-4 custom-scrollbar">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-4 rounded-2xl ${message.sender === 'user'
                    ? 'bg-[var(--primary)] text-white rounded-tr-none'
                    : 'bg-[rgba(109,91,175,0.05)] text-[var(--text-primary)] rounded-tl-none'
                    }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <span className={`text-xs mt-1 block ${message.sender === 'user' ? 'text-white/70' : 'text-[var(--text-secondary)]'
                    }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-[rgba(109,91,175,0.05)] p-4 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-[var(--primary)] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-[var(--primary)] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-[var(--primary)] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="w-full p-4 pr-12 rounded-xl bg-[rgba(109,91,175,0.03)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)] transition-colors text-[var(--text-primary)] placeholder-[var(--text-secondary)]"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[var(--primary)] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--primary-dark)] transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function BreathingAvatar({ sentiment }: { sentiment?: string }) {
  return (
    <div className="relative">
      <motion.div
        className="w-16 h-16 rounded-2xl flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #6D5BAF 0%, #84D4C8 100%)' }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <motion.circle
            cx="16"
            cy="16"
            r="12"
            stroke="white"
            strokeWidth="2"
            fill="none"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <circle cx="12" cy="14" r="1.5" fill="white" />
          <circle cx="20" cy="14" r="1.5" fill="white" />
          <motion.path
            d={sentiment === 'positive' ? "M11 19 Q16 22 21 19" : sentiment === 'negative' ? "M11 21 Q16 18 21 21" : "M11 20 L21 20"}
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </motion.div>

      <motion.div
        className="absolute -inset-2 rounded-3xl -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(109, 91, 175, 0.2) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
