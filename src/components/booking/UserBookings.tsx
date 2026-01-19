import { useState } from 'react';
import { motion } from 'motion/react';
import { format, addDays } from 'date-fns';
import { Calendar as CalendarIcon, Clock, Video, MessageSquare, Download, XCircle, CalendarCheck, Search } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Booking {
  id: string;
  therapistName: string;
  therapistImage: string;
  specialty: string;
  date: Date;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  paymentStatus: 'paid' | 'pending';
  type: 'video' | 'chat';
}

export function UserBookings() {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');

  const [bookings] = useState<Booking[]>([
    {
      id: '1',
      therapistName: 'Dr. Sarah Chen',
      therapistImage: 'https://images.unsplash.com/photo-1733685318562-c726472bc1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjM0Mzg4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      specialty: 'Anxiety & Depression',
      date: addDays(new Date(), 2),
      time: '10:00 AM',
      status: 'upcoming',
      paymentStatus: 'paid',
      type: 'video'
    },
    {
      id: '2',
      therapistName: 'Dr. Michael Roberts',
      therapistImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
      specialty: 'Trauma & PTSD',
      date: addDays(new Date(), 5),
      time: '02:00 PM',
      status: 'upcoming',
      paymentStatus: 'pending',
      type: 'video'
    },
    {
      id: '3',
      therapistName: 'Dr. Priya Sharma',
      therapistImage: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400',
      specialty: 'Relationship Counseling',
      date: addDays(new Date(), -5),
      time: '04:00 PM',
      status: 'completed',
      paymentStatus: 'paid',
      type: 'video'
    },
    {
      id: '4',
      therapistName: 'Dr. Sarah Chen',
      therapistImage: 'https://images.unsplash.com/photo-1733685318562-c726472bc1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjM0Mzg4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      specialty: 'Anxiety & Depression',
      date: addDays(new Date(), -12),
      time: '10:00 AM',
      status: 'completed',
      paymentStatus: 'paid',
      type: 'video'
    }
  ]);

  const filteredBookings = bookings.filter(b => filter === 'all' || b.status === filter);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Filters */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-2 p-1 bg-white/10 backdrop-blur-md rounded-xl border border-white/10">
          {(['all', 'upcoming', 'completed', 'cancelled'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                filter === f 
                  ? 'bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/20' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
          <input 
            type="text" 
            placeholder="Search bookings..." 
            className="pl-9 pr-4 py-2 bg-white/10 border border-white/10 rounded-xl text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50 w-64"
          />
        </div>
      </div>

      {/* List */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {filteredBookings.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-[var(--border)]">
            <CalendarIcon className="w-12 h-12 mx-auto mb-4 text-[var(--text-secondary)] opacity-50" />
            <h3 className="text-lg font-medium text-[var(--text-primary)] mb-1">No bookings found</h3>
            <p className="text-[var(--text-secondary)]">There are no {filter !== 'all' ? filter : ''} sessions in your history.</p>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <motion.div
              key={booking.id}
              variants={item}
              className="glass-card p-6 rounded-2xl hover:bg-white/60 transition-all group border border-white/20"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                {/* Left: Therapist Info & Date */}
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-white/20 shadow-sm">
                    <ImageWithFallback 
                      src={booking.therapistImage} 
                      alt={booking.therapistName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-[var(--text-primary)] text-lg">{booking.therapistName}</h3>
                      <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full capitalize border ${
                        booking.status === 'upcoming' ? 'bg-[var(--primary)]/10 text-[var(--primary)] border-[var(--primary)]/20' : 
                        booking.status === 'completed' ? 'bg-green-500/10 text-green-600 border-green-200' : 'bg-red-500/10 text-red-600 border-red-200'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-[var(--primary)] text-sm mb-2">{booking.specialty}</p>
                    <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)]">
                      <div className="flex items-center gap-1.5">
                        <CalendarIcon className="w-4 h-4" />
                        {format(booking.date, 'MMMM d, yyyy')}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {booking.time}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-3 md:border-l md:border-[var(--border)] md:pl-6">
                  {booking.status === 'upcoming' ? (
                    <>
                      <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6D5BAF] to-[#84D4C8] text-white font-medium hover:shadow-lg hover:shadow-[#6D5BAF]/25 transition-all flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        Join Session
                      </button>
                      <div className="flex gap-2">
                        <button className="p-2.5 rounded-xl bg-white border border-[var(--border)] text-[var(--text-secondary)] hover:bg-gray-50 transition-colors" title="Message">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button className="p-2.5 rounded-xl bg-white border border-[var(--border)] text-[var(--text-secondary)] hover:bg-gray-50 transition-colors" title="Reschedule">
                          <CalendarCheck className="w-4 h-4" />
                        </button>
                        <button className="p-2.5 rounded-xl bg-white border border-[var(--border)] text-[var(--text-secondary)] hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors" title="Cancel">
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <button className="px-4 py-2.5 rounded-xl bg-white border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--primary)]/5 transition-all flex items-center gap-2">
                        Book Again
                      </button>
                      <button className="p-2.5 rounded-xl bg-white border border-[var(--border)] text-[var(--text-secondary)] hover:bg-gray-50 transition-colors" title="Download Receipt">
                        <Download className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
}
