import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Eye, EyeOff, ArrowRight, Mail, Lock, User, Sparkles, Heart } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen w-full flex bg-[#F8FAFC]">
      {/* Left Panel - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 relative overflow-hidden">
        {/* Background Blobs for subtle ambience */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#6D5BAF]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#84D4C8]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md z-10">
          {/* Logo Area */}
          <motion.div 
            className="flex items-center gap-2 mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6D5BAF] to-[#84D4C8] flex items-center justify-center text-white shadow-lg shadow-[#6D5BAF]/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#6D5BAF] to-[#4A3E7A]">
              MindSaarthi
            </span>
          </motion.div>

          {/* Header */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-3">
              {mode === 'login' ? 'Welcome back' : 'Begin your journey'}
            </h1>
            <p className="text-[var(--text-secondary)] text-lg">
              {mode === 'login' 
                ? 'Enter your sanctuary of peace and growth.' 
                : 'Create your account to start your wellness path.'}
            </p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence mode="wait">
              {mode === 'signup' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="relative group">
                    <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 group-focus-within:text-[#6D5BAF] transition-colors" />
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-gray-200 focus:border-[#6D5BAF] focus:ring-4 focus:ring-[#6D5BAF]/10 outline-none transition-all placeholder:text-gray-400 font-medium"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative group">
              <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 group-focus-within:text-[#6D5BAF] transition-colors" />
              <input
                type="email"
                placeholder="Email address"
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-gray-200 focus:border-[#6D5BAF] focus:ring-4 focus:ring-[#6D5BAF]/10 outline-none transition-all placeholder:text-gray-400 font-medium"
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 group-focus-within:text-[#6D5BAF] transition-colors" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-white border border-gray-200 focus:border-[#6D5BAF] focus:ring-4 focus:ring-[#6D5BAF]/10 outline-none transition-all placeholder:text-gray-400 font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {mode === 'login' && (
              <div className="flex justify-end">
                <a href="#" className="text-sm font-medium text-[#6D5BAF] hover:text-[#55448A] transition-colors">
                  Forgot password?
                </a>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#6D5BAF] to-[#84D4C8] text-white font-bold text-lg shadow-lg shadow-[#6D5BAF]/25 flex items-center justify-center gap-2 relative overflow-hidden"
              disabled={isLoading}
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                />
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-sm text-gray-400 font-medium">Or continue with</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 rounded-2xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all font-medium text-[var(--text-secondary)]">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-2xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all font-medium text-[var(--text-secondary)]">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.1 1.88-2.5 5.75.1 6.74-.24.77-.58 1.53-.94 2.27-.34.71-.7 1.38-1.21 2.2zm-4.14-15.6c.5 0 .99.18 1.37.52.4.35.66.83.6 1.35-.56.03-1.11-.2-1.46-.53-.41-.39-.65-.95-.51-1.34z"/>
              </svg>
              Apple
            </button>
          </div>

          {/* Toggle */}
          <div className="mt-8 text-center">
            <p className="text-[var(--text-secondary)]">
              {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className="text-[#6D5BAF] font-bold hover:underline"
              >
                {mode === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Visual */}
      <motion.div 
        className="hidden lg:flex w-1/2 relative bg-[#0a0a0a] text-white overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 z-0">
           <ImageWithFallback
            src="https://images.unsplash.com/photo-1691938608898-88ae4d41375c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHNvZnQlMjBwYXN0ZWwlMjBncmFkaWVudCUyMHNvb3RoaW5nJTIwbGlxdWlkJTIwc2hhcGVzfGVufDF8fHx8MTc2Mzc0MDcwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Calm abstract background"
            className="w-full h-full object-cover opacity-80"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#6D5BAF]/90 via-transparent to-transparent z-10" />
        
        {/* Floating elements */}
        <div className="relative z-20 w-full h-full flex flex-col justify-end p-16">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="flex gap-1 mb-6">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-5 h-5 fill-[#FFB800] text-[#FFB800]" />
              ))}
            </div>
            <h2 className="text-4xl font-medium leading-tight mb-6">
              "MindSaarthi has completely transformed how I approach my daily mental wellness. It's not just an app, it's my safe space."
            </h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/10 overflow-hidden">
                 <ImageWithFallback
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                  alt="User avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-bold text-lg">Elena Rodriguez</div>
                <div className="text-white/70">MindSaarthi Member since 2023</div>
              </div>
            </div>
          </motion.div>

          {/* Glass Decoration */}
          <div className="absolute top-1/4 right-16 w-64 h-64 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 z-10" />
        </div>
      </motion.div>
    </div>
  );
}
