'use client';

import { useBookingStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

export default function Step1Dates() {
  const { checkIn, setCheckIn, checkOut, setCheckOut, nextStep } = useBookingStore();

  const handleNext = () => {
    if (!checkIn || !checkOut) {
      alert('Please select both check-in and check-out dates');
      return;
    }
    nextStep();
  };

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Check-in Date */}
        <div>
          <label className="block text-sm font-semibold text-white mb-3">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              Check-in Date
            </div>
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-colors"
          />
          {checkIn && (
            <p className="text-sm text-slate-400 mt-2">
              {new Date(checkIn).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          )}
        </div>

        {/* Check-out Date */}
        <div>
          <label className="block text-sm font-semibold text-white mb-3">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              Check-out Date
            </div>
          </label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            min={checkIn || new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-colors"
          />
          {checkOut && (
            <p className="text-sm text-slate-400 mt-2">
              {new Date(checkOut).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          )}
        </div>
      </div>

      {/* Duration Info */}
      {checkIn && checkOut && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-700/50 border border-amber-400/30 rounded-lg p-4"
        >
          <p className="text-white font-semibold">
            Duration:{' '}
            <span className="text-amber-400">
              {Math.ceil(
                (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
                  (1000 * 60 * 60 * 24)
              )}{' '}
              night
              {Math.ceil(
                (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
                  (1000 * 60 * 60 * 24)
              ) !== 1 ? 's' : ''}
            </span>
          </p>
        </motion.div>
      )}

      {/* Continue Button */}
      <button
        onClick={handleNext}
        disabled={!checkIn || !checkOut}
        className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:shadow-lg hover:shadow-amber-500/50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold rounded-lg transition-all"
      >
        Continue to Room Selection
      </button>
    </motion.div>
  );
}
