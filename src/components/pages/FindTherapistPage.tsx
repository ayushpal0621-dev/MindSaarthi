import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { MapPin, Star, Calendar, X, Video, MessageSquare } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

import { UserBookings } from '../booking/UserBookings';
import { BookingPanel } from '../booking/BookingPanel';

interface Therapist {
  id: number;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  reviews: number;
  image: string;
  bio: string;
  available: string[];
}

export function FindTherapistPage() {
  const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null);
  const [view, setView] = useState<'browse' | 'bookings'>('browse');

  const therapists: Therapist[] = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      specialty: 'Anxiety & Depression',
      location: 'New York, NY',
      rating: 4.9,
      reviews: 127,
      image: 'https://images.unsplash.com/photo-1733685318562-c726472bc1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjM0Mzg4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Specializing in cognitive behavioral therapy with 10+ years of experience helping clients overcome anxiety and depression.',
      available: ['Mon 2PM', 'Wed 4PM', 'Fri 10AM']
    },
    {
      id: 2,
      name: 'Dr. Michael Roberts',
      specialty: 'Trauma & PTSD',
      location: 'Los Angeles, CA',
      rating: 5.0,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
      bio: 'EMDR certified therapist focusing on trauma recovery and post-traumatic stress with compassionate, evidence-based care.',
      available: ['Tue 1PM', 'Thu 3PM', 'Sat 11AM']
    },
    {
      id: 3,
      name: 'Dr. Priya Sharma',
      specialty: 'Relationship Counseling',
      location: 'Chicago, IL',
      rating: 4.8,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400',
      bio: 'Couples and family therapist helping strengthen relationships through communication and understanding.',
      available: ['Mon 5PM', 'Wed 2PM', 'Thu 6PM']
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialty: 'Stress Management',
      location: 'Seattle, WA',
      rating: 4.9,
      reviews: 94,
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400',
      bio: 'Mindfulness-based stress reduction expert helping professionals find balance and peace.',
      available: ['Tue 10AM', 'Fri 2PM', 'Sat 4PM']
    },
    {
      id: 5,
      name: 'Dr. Emily Taylor',
      specialty: 'Life Transitions',
      location: 'Austin, TX',
      rating: 4.7,
      reviews: 73,
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
      bio: 'Supporting individuals through major life changes with empathy and practical strategies.',
      available: ['Mon 3PM', 'Wed 11AM', 'Fri 5PM']
    },
    {
      id: 6,
      name: 'Dr. David Kim',
      specialty: 'Addiction Recovery',
      location: 'San Francisco, CA',
      rating: 5.0,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400',
      bio: 'Compassionate addiction specialist with holistic approach to recovery and long-term wellness.',
      available: ['Tue 9AM', 'Thu 1PM', 'Sat 2PM']
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-12 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="relative mb-16">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-gradient mb-4">
            {view === 'browse' ? 'Find Your Perfect Therapist' : 'My Schedule'}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem' }}>
            {view === 'browse' 
              ? 'Connect with licensed professionals who truly understand' 
              : 'Manage your sessions and track your wellness journey'
            }
          </p>
        </motion.div>

        {/* View Toggle */}
        <div className="absolute top-0 right-0">
          <div className="flex p-1.5 glass-card rounded-2xl bg-white/40 backdrop-blur-md">
            <button
              onClick={() => setView('browse')}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all relative z-10 ${
                view === 'browse' 
                  ? 'text-white shadow-lg shadow-[#6D5BAF]/20' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {view === 'browse' && (
                <motion.div 
                  layoutId="viewToggle" 
                  className="absolute inset-0 bg-[var(--primary)] rounded-xl -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              Find Therapists
            </button>
            <button
              onClick={() => setView('bookings')}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all relative z-10 ${
                view === 'bookings' 
                  ? 'text-white shadow-lg shadow-[#6D5BAF]/20' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {view === 'bookings' && (
                <motion.div 
                  layoutId="viewToggle" 
                  className="absolute inset-0 bg-[var(--primary)] rounded-xl -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              My Bookings
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {view === 'browse' ? (
          <motion.div
            key="browse"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="columns-3 gap-6 space-y-6"
          >
            {therapists.map((therapist, i) => (
              <motion.div
                key={therapist.id}
                className="glass-card grain rounded-3xl overflow-hidden cursor-pointer break-inside-avoid"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, type: "spring", damping: 20 }}
                whileHover={{ 
                  y: -12,
                  rotateY: 5,
                  rotateX: 5,
                  boxShadow: '0 24px 48px rgba(109, 91, 175, 0.25)',
                }}
                onClick={() => setSelectedTherapist(therapist)}
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1000px',
                }}
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={therapist.image}
                    alt={therapist.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1 px-3 py-1 rounded-full" style={{ background: 'rgba(255, 255, 255, 0.9)' }}>
                        <Star className="w-3 h-3" style={{ color: '#FFB800', fill: '#FFB800' }} />
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                          {therapist.rating} ({therapist.reviews})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="mb-1" style={{ color: 'var(--text-primary)' }}>
                    {therapist.name}
                  </h4>
                  <p className="mb-2" style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>
                    {therapist.specialty}
                  </p>
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-3 h-3" style={{ color: 'var(--text-secondary)' }} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {therapist.location}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }} className="mb-4">
                    {therapist.bio}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {therapist.available.slice(0, 2).map((slot, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-1.5 rounded-lg flex items-center gap-1.5"
                        style={{ background: 'rgba(132, 212, 200, 0.15)' }}
                      >
                        <Calendar className="w-3 h-3" style={{ color: 'var(--secondary)' }} />
                        <span style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>
                          {slot}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="bookings"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <UserBookings />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedTherapist && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTherapist(null)}
          >
            <motion.div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="relative glass-card grain rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 18, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedTherapist(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ background: 'rgba(0, 0, 0, 0.05)' }}
              >
                <X className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
              </button>

              <div className="flex items-start gap-6 mb-8">
                <div className="w-24 h-24 rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={selectedTherapist.image}
                    alt={selectedTherapist.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1" style={{ color: 'var(--text-primary)' }}>
                    {selectedTherapist.name}
                  </h3>
                  <p className="mb-2" style={{ color: 'var(--primary)' }}>
                    {selectedTherapist.specialty}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" style={{ color: '#FFB800', fill: '#FFB800' }} />
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        {selectedTherapist.rating}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        {selectedTherapist.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="mb-3" style={{ color: 'var(--text-primary)' }}>About</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {selectedTherapist.bio}
                </p>
              </div>

              <BookingPanel 
                therapistName={selectedTherapist.name} 
                availableDays={['Mon', 'Wed', 'Fri']} // In a real app, this would come from the therapist object
                onClose={() => setSelectedTherapist(null)}
              />

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
