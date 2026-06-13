'use client';

import { useBookingStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const roomPrices: Record<string, number> = {
  standard: 150,
  deluxe: 250,
  suite: 400,
  penthouse: 600,
};

const servicePrices: Record<string, number> = {
  Breakfast: 20,
  Spa: 80,
  'Airport Transfer': 50,
  Gym: 15,
};

export default function Step5Review() {
  const {
    checkIn,
    checkOut,
    roomType,
    guests,
    selectedServices,
    firstName,
    lastName,
    email,
    phone,
    specialRequests,
    nextStep,
    submitBooking,
  } = useBookingStore();

  const nights =
    checkIn && checkOut
      ? Math.ceil(
          (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
        )
      : 1;

  const roomPrice = roomPrices[roomType] || 0;
  const servicesCost = selectedServices.reduce(
    (sum, service) => sum + (servicePrices[service] || 0),
    0
  );
  const totalRoomCost = roomPrice * nights;
  const totalServicesCost = servicesCost * nights;
  const grandTotal = totalRoomCost + totalServicesCost;

  const handleBook = () => {
    submitBooking();
    nextStep();
  };

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Booking Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Guest Information */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-700/50 border border-slate-600 rounded-lg p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Check className="w-5 h-5 text-amber-400" />
            Guest Information
          </h3>
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-slate-400">Name:</span>
              <span className="text-white ml-2">
                {firstName} {lastName}
              </span>
            </p>
            <p>
              <span className="text-slate-400">Email:</span>
              <span className="text-white ml-2">{email}</span>
            </p>
            <p>
              <span className="text-slate-400">Phone:</span>
              <span className="text-white ml-2">{phone}</span>
            </p>
            {specialRequests && (
              <p>
                <span className="text-slate-400">Requests:</span>
                <span className="text-white ml-2">{specialRequests}</span>
              </p>
            )}
          </div>
        </motion.div>

        {/* Stay Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-700/50 border border-slate-600 rounded-lg p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Check className="w-5 h-5 text-amber-400" />
            Stay Details
          </h3>
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-slate-400">Room Type:</span>
              <span className="text-white ml-2 capitalize">{roomType}</span>
            </p>
            <p>
              <span className="text-slate-400">Check-in:</span>
              <span className="text-white ml-2">
                {new Date(checkIn).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </p>
            <p>
              <span className="text-slate-400">Check-out:</span>
              <span className="text-white ml-2">
                {new Date(checkOut).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </p>
            <p>
              <span className="text-slate-400">Duration:</span>
              <span className="text-white ml-2">{nights} night(s)</span>
            </p>
            <p>
              <span className="text-slate-400">Guests:</span>
              <span className="text-white ml-2">{guests}</span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Pricing Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-700/50 border border-slate-600 rounded-lg p-6 space-y-3"
      >
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Check className="w-5 h-5 text-amber-400" />
          Pricing Breakdown
        </h3>

        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-300">
              {roomType.charAt(0).toUpperCase() + roomType.slice(1)} Room
            </span>
            <span className="text-white">
              ${roomPrice} × {nights} night(s) = ${totalRoomCost}
            </span>
          </div>

          {selectedServices.length > 0 && (
            <>
              <div className="border-t border-slate-600 my-2" />
              {selectedServices.map((service) => (
                <div key={service} className="flex justify-between items-center text-sm">
                  <span className="text-slate-300">{service}</span>
                  <span className="text-white">
                    ${servicePrices[service]} × {nights} night(s) = $
                    {servicePrices[service] * nights}
                  </span>
                </div>
              ))}
            </>
          )}

          <div className="border-t border-amber-400/30 my-3" />

          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-white">Total Amount:</span>
            <span className="text-2xl font-bold text-amber-400">${grandTotal}</span>
          </div>
        </div>
      </motion.div>

      {/* Booking Button */}
      <motion.button
        onClick={handleBook}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full py-4 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:shadow-lg hover:shadow-emerald-500/50 text-slate-950 font-bold text-lg rounded-lg transition-all"
      >
        Confirm & Book Now
      </motion.button>

      <p className="text-xs text-slate-400 text-center">
        By confirming, you agree to our terms and conditions. A confirmation email will be sent to{' '}
        {email}
      </p>
    </motion.div>
  );
}
