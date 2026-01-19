import { useState, useEffect } from 'react';
import { format, addDays } from 'date-fns';
import { motion } from 'motion/react';
import { Calendar } from '../ui/calendar';
import { 
  Check, 
  Clock, 
  AlertCircle, 
  Calendar as CalendarIcon, 
  Video, 
  MessageSquare, 
  Download, 
  MoreHorizontal, 
  XCircle, 
  CalendarCheck,
  CreditCard
} from 'lucide-react';

interface BookingPanelProps {
  therapistName: string;
  availableDays?: string[];
  onClose?: () => void;
}

type BookingStatus = 'idle' | 'loading' | 'success' | 'error';
type Tab = 'book' | 'my-bookings';

interface Booking {
  id: string;
  therapistName: string;
  date: Date;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  paymentStatus: 'paid' | 'pending';
  type: 'video' | 'chat';
}

export function BookingPanel({ therapistName, availableDays, onClose }: BookingPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>('book');
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [status, setStatus] = useState<BookingStatus>('idle');
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  // Mock Bookings Data
  const [myBookings, setMyBookings] = useState<Booking[]>([
    {
      id: '1',
      therapistName: therapistName,
      date: addDays(new Date(), 2),
      time: '10:00 AM',
      status: 'upcoming',
      paymentStatus: 'paid',
      type: 'video'
    },
    {
      id: '2',
      therapistName: therapistName,
      date: addDays(new Date(), -5),
      time: '02:00 PM',
      status: 'completed',
      paymentStatus: 'paid',
      type: 'video'
    }
  ]);

  // Mock generating time slots based on selected date
  useEffect(() => {
    if (date) {
      setSelectedTime(null);
      setStatus('idle');
      
      // Simulate calculating available slots
      const slots = [
        '09:00 AM', '10:00 AM', '11:30 AM', 
        '02:00 PM', '03:30 PM', '05:00 PM'
      ];
      
      setAvailableSlots(slots.filter(() => Math.random() > 0.3));
    } else {
      setAvailableSlots([]);
    }
  }, [date]);

  const handleBook = async () => {
    if (!date || !selectedTime) return;
    
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      // Add to my bookings
      const newBooking: Booking = {
        id: Math.random().toString(36).substr(2, 9),
        therapistName: therapistName,
        date: date,
        time: selectedTime,
        status: 'upcoming',
        paymentStatus: 'paid',
        type: 'video'
      };
      setMyBookings([newBooking, ...myBookings]);
    }, 1500);
  };

  const renderBookingCard = (booking: Booking) => (
    <motion.div
      key={booking.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-2xl bg-white/40 border border-[var(--border)] hover:bg-white/60 transition-all group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            booking.status === 'upcoming' ? 'bg-[var(--primary)]/10 text-[var(--primary)]' : 
            booking.status === 'completed' ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'
          }`}>
            <CalendarIcon className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-[var(--text-primary)]">
              {booking.status === 'upcoming' ? 'Upcoming Session' : 
               booking.status === 'completed' ? 'Completed Session' : 'Cancelled Session'}
            </h4>
            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)] mt-1">
              <Clock className="w-3 h-3" />
              {format(booking.date, 'MMM d, yyyy')} • {booking.time}
            </div>
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-xs font-medium border ${
          booking.paymentStatus === 'paid' 
            ? 'bg-green-500/10 text-green-600 border-green-200' 
            : 'bg-yellow-500/10 text-yellow-600 border-yellow-200'
        }`}>
          {booking.paymentStatus === 'paid' ? 'PAID' : 'PENDING'}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]/50">
        <div className="flex gap-2">
          {booking.status === 'upcoming' && (
            <button className="p-2 rounded-lg bg-[var(--primary)] text-white hover:opacity-90 transition-colors" title="Join Session">
              <Video className="w-4 h-4" />
            </button>
          )}
          <button className="p-2 rounded-lg bg-white hover:bg-gray-50 border border-[var(--border)] text-[var(--text-secondary)] transition-colors" title="Message Therapist">
            <MessageSquare className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg bg-white hover:bg-gray-50 border border-[var(--border)] text-[var(--text-secondary)] transition-colors" title="Download Receipt">
            <Download className="w-4 h-4" />
          </button>
        </div>

        {booking.status === 'upcoming' && (
          <div className="flex gap-2">
             <button className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors flex items-center gap-1">
              <XCircle className="w-3 h-3" /> Cancel
            </button>
            <button className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--primary)]/5 hover:text-[var(--primary)] hover:border-[var(--primary)]/30 transition-colors flex items-center gap-1">
              <CalendarCheck className="w-3 h-3" /> Reschedule
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 px-4 text-center mt-8 border-t border-[var(--border)]"
      >
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
          <Check className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-2xl font-semibold mb-2 text-[var(--text-primary)]">Booking Confirmed!</h3>
        <p className="text-[var(--text-secondary)] mb-8 max-w-md">
          Your session with {therapistName} has been scheduled for<br/>
          <span className="font-medium text-[var(--primary)]">
            {date && format(date, 'MMMM d, yyyy')} at {selectedTime}
          </span>
        </p>
        <div className="flex gap-4">
          <button 
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-[var(--primary)] text-white hover:opacity-90 transition-all"
          >
            Done
          </button>
          <button 
            onClick={() => {
              setStatus('idle');
              setDate(undefined);
              setSelectedTime(null);
              setActiveTab('my-bookings');
            }}
            className="px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--primary)]/10 transition-all"
          >
            View My Bookings
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="mt-8 pt-8 border-t border-[var(--border)]">
      {/* Tabs */}
      <div className="flex gap-6 mb-8 border-b border-[var(--border)]">
        <button
          onClick={() => setActiveTab('book')}
          className={`pb-4 text-lg font-semibold transition-all relative ${
            activeTab === 'book' ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Schedule Session
          {activeTab === 'book' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--primary)]" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('my-bookings')}
          className={`pb-4 text-lg font-semibold transition-all relative ${
            activeTab === 'my-bookings' ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          My Bookings
          {activeTab === 'my-bookings' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--primary)]" />
          )}
        </button>
      </div>

      {activeTab === 'book' ? (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Left: Calendar */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider">Select Date</h4>
            <div className="p-4 rounded-2xl bg-white/40 border border-[var(--border)] backdrop-blur-sm">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
                disabled={(date) => date < new Date() || date > addDays(new Date(), 60)}
                initialFocus
              />
            </div>
          </div>

          {/* Right: Time Slots */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider">
              Select Time {date && `for ${format(date, 'MMM d')}`}
            </h4>
            
            <div className="min-h-[300px] flex flex-col">
              {!date ? (
                <div className="flex-1 flex flex-col items-center justify-center text-[var(--text-secondary)] p-8 border border-dashed border-[var(--border)] rounded-2xl bg-white/20">
                  <CalendarIcon className="w-8 h-8 mb-3 opacity-50" />
                  <p>Please select a date first</p>
                </div>
              ) : availableSlots.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-[var(--text-secondary)] p-8 border border-dashed border-[var(--border)] rounded-2xl bg-white/20">
                  <AlertCircle className="w-8 h-8 mb-3 text-orange-400" />
                  <p>No slots available for this date</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 content-start">
                  {availableSlots.map((time) => (
                    <motion.button
                      key={time}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => setSelectedTime(time)}
                      className={`
                        p-3 rounded-xl flex items-center justify-center gap-2 transition-all
                        ${selectedTime === time 
                          ? 'bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/30 scale-[1.02]' 
                          : 'bg-white/40 hover:bg-[var(--primary)]/10 text-[var(--text-primary)] border border-[var(--border)]'}
                      `}
                    >
                      <Clock className="w-4 h-4" />
                      <span className="font-medium text-sm">{time}</span>
                    </motion.button>
                  ))}
                </div>
              )}

              <div className="mt-auto pt-6">
                <button
                  disabled={!date || !selectedTime || status === 'loading'}
                  onClick={handleBook}
                  className={`
                    w-full py-4 rounded-xl flex items-center justify-center gap-2 font-semibold transition-all
                    ${(!date || !selectedTime) 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200' 
                      : 'bg-gradient-to-r from-[#6D5BAF] to-[#84D4C8] text-white hover:shadow-lg hover:shadow-[#6D5BAF]/25 active:scale-[0.98]'}
                  `}
                >
                  {status === 'loading' ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Confirm Booking</>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-[var(--text-secondary)]">
              History with {therapistName}
            </h4>
            <span className="text-sm bg-[var(--primary)]/10 text-[var(--primary)] px-2 py-1 rounded-md">
              {myBookings.length} Sessions
            </span>
          </div>
          
          {myBookings.length > 0 ? (
            <div className="space-y-4">
              {myBookings.map(renderBookingCard)}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-[var(--text-secondary)] border border-dashed border-[var(--border)] rounded-2xl">
              <CalendarIcon className="w-12 h-12 mb-4 opacity-30" />
              <p>No bookings found with this therapist.</p>
              <button 
                onClick={() => setActiveTab('book')}
                className="mt-4 text-[var(--primary)] font-medium hover:underline"
              >
                Schedule your first session
              </button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
