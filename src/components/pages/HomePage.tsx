import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Shield, Brain, Heart } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen">
      {/* Hero Section with Particles */}
      <motion.section 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{ opacity }}
      >
        {/* Animated Background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% -10%, rgba(140, 149, 255, 0.3), transparent 45%), ' +
              'radial-gradient(circle at 80% 0%, rgba(94, 218, 207, 0.2), transparent 40%), ' +
              '#030713',
          }}
        >
          <ParticleField />
        </div>

        {/* Waves - Parallax */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0"
          style={{ y: y1 }}
        >
          <svg viewBox="0 0 1440 320" className="w-full" style={{ opacity: 0.1 }}>
            <path
              fill="var(--secondary)"
              d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        </motion.div>

        <motion.div 
          className="absolute bottom-0 left-0 right-0"
          style={{ y: y2 }}
        >
          <svg viewBox="0 0 1440 320" className="w-full" style={{ opacity: 0.05 }}>
            <path
              fill="var(--primary)"
              d="M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,133.3C672,117,768,107,864,128C960,149,1056,203,1152,213.3C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, type: "spring", damping: 20 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card grain mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="w-4 h-4" style={{ color: 'var(--secondary)' }} />
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                AI-Powered Mental Wellness Platform
              </span>
            </motion.div>
          </motion.div>

          <motion.h1
            className="text-gradient mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, type: "spring", damping: 20 }}
          >
            Because your mind deserves<br />a beautiful place to heal
          </motion.h1>

          <motion.p
            className="text-xl mb-12 max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, type: "spring", damping: 20 }}
          >
            Experience transformative mental health support through AI therapy, 
            mindful escapes, and a gamified wellness journey designed to make healing feel natural.
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, type: "spring", damping: 20 }}
          >
            <motion.button
              onClick={() => onNavigate('ai-therapist')}
              className="px-8 py-4 rounded-xl text-white flex items-center gap-3"
              style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)' }}
              whileHover={{ 
                y: -4,
                boxShadow: '0 20px 40px rgba(109, 91, 175, 0.4)',
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", damping: 18, stiffness: 200 }}
            >
              <span>Start Your Journey</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              onClick={() => onNavigate('escape-rooms')}
              className="px-8 py-4 rounded-xl glass-card grain flex items-center gap-3"
              style={{ color: 'var(--primary)' }}
              whileHover={{ 
                y: -4,
                boxShadow: '0 20px 40px rgba(109, 91, 175, 0.2)',
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", damping: 18, stiffness: 200 }}
            >
              <span>Explore Mindfulness</span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, type: "spring", damping: 20 }}
          >
            {[
              { value: '10K+', label: 'Lives Touched' },
              { value: '24/7', label: 'AI Support' },
              { value: '98%', label: 'Feel Better' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="glass-card grain rounded-2xl p-6"
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(109, 91, 175, 0.15)' }}
                transition={{ type: "spring", damping: 18, stiffness: 200 }}
              >
                <div className="text-gradient mb-2" style={{ fontSize: '2rem' }}>{stat.value}</div>
                <div style={{ color: 'var(--text-secondary)' }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-32 px-12 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-gradient mb-4">Your Complete Healing Ecosystem</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}>
            Everything you need to transform your mental wellness journey
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-8">
        {[
          {
            icon: Brain,
            title: 'AI Therapist',
            description: 'Compassionate AI that listens, understands, and guides you through difficult moments with evidence-based techniques.',
            gradient: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
            page: 'ai-therapist'
          },
          {
            icon: Shield,
            title: 'Crisis Safe Space',
            description: 'Instant access to a calming sanctuary with breathing exercises and emergency support when you need it most.',
            gradient: 'linear-gradient(135deg, #ff758f 0%, #ff9ebf 100%)',
            page: 'crisis'
          },
          {
            icon: Heart,
            title: 'Gamified Wellness',
            description: 'Build lasting habits with beautiful streak tracking, achievement systems, and rewards that make healing feel rewarding.',
            gradient: 'linear-gradient(135deg, #4ddbe5 0%, #71e3f0 100%)',
            page: 'dashboard'
          },
          {
            icon: Sparkles,
            title: 'Mindful Escape Rooms',
            description: 'Immersive worlds designed for meditation, relaxation, and playful mindfulness through interactive experiences.',
            gradient: 'linear-gradient(135deg, #7c8bff 0%, #76d4ff 100%)',
            page: 'escape-rooms'
          },
        ].map((feature, i) => (
            <motion.div
              key={i}
              className="glass-card grain rounded-3xl p-8 cursor-pointer"
              onClick={() => onNavigate(feature.page)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ 
                y: -12,
                boxShadow: '0 24px 48px rgba(109, 91, 175, 0.2)',
              }}
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: feature.gradient }}
              >
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 style={{ color: 'var(--text-primary)' }} className="mb-3">
                {feature.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

// Particle Field Component
function ParticleField() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            background: 'var(--secondary)',
          }}
          animate={{
            y: [-20, 20],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
