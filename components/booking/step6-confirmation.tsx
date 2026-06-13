'use client';

import { useBookingStore } from '@/lib/store';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Mail, Calendar, MapPin, CreditCard, MessageCircle } from 'lucide-react';
import { sendBookingNotification } from '@/lib/whatsapp';
import { useEffect, useState } from 'react';

export default function Step6Confirmation() {
  const { bookings } = useBookingStore();
  const lastBooking = bookings[bookings.length - 1];
  const [notificationSent, setNotificationSent] = useState(false);

  if (!lastBooking) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400">Booking not found</p>
      </div>
    );
  }

  const handleSendWhatsApp = () => {
    sendBookingNotification({
      bookingId: lastBooking.id,
      guestName: `${lastBooking.firstName} ${lastBooking.lastName}`,
      guestEmail: lastBooking.email,
      guestPhone: lastBooking.phone,
      checkIn: lastBooking.checkIn,
      checkOut: lastBooking.checkOut,
      roomType: lastBooking.roomType,
      guests: lastBooking.guests,
      totalPrice: lastBooking.totalPrice,
      services: lastBooking.services,
      specialRequests: lastBooking.specialRequests,
      createdAt: lastBooking.createdAt,
    });
    setNotificationSent(true);
  };

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Success Message */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 100 }}
        className="text-center py-12 bg-gradient-to-b from-emerald-500/10 to-transparent rounded-2xl border border-emerald-400/30"
      >
        <CheckCircle className="w-20 h-20 mx-auto mb-4 text-emerald-400" />
        <h2 className="text-3xl font-bold text-white mb-2">Booking Confirmed!</h2>
        <p className="text-xl text-slate-300">
          Your reservation has been successfully booked
        </p>
      </motion.div>

      {/* Booking Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-700/50 border border-slate-600 rounded-2xl p-8 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Booking ID */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-amber-400/20 flex items-center justify-center flex-shrink-0">
              <CreditCard className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Booking ID</p>
              <p className="text-2xl font-bold text-white font-mono">{lastBooking.id}</p>
            </div>
          </div>

          {/* Check-in Date */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-blue-400/20 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Check-in</p>
              <p className="text-2xl font-bold text-white">
                {new Date(lastBooking.checkIn).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>
          </div>

          {/* Room Type */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-purple-400/20 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Room Type</p>
              <p className="text-2xl font-bold text-white capitalize">{lastBooking.roomType}</p>
            </div>
          </div>

          {/* Confirmation Email */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-pink-400/20 flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-pink-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Confirmation Email</p>
              <p className="text-lg font-semibold text-white break-all">{lastBooking.email}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* What's Next */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-700/30 border border-slate-600 rounded-2xl p-6"
      >
        <h3 className="text-lg font-bold text-white mb-4">What&apos;s Next?</h3>
        <ol className="space-y-3 text-slate-300">
          <li className="flex gap-3">
            <span className="text-amber-400 font-bold">1.</span>
            <span>Check your email for a confirmation and receipt</span>
          </li>
          <li className="flex gap-3">
            <span className="text-amber-400 font-bold">2.</span>
            <span>View and manage your booking in your dashboard</span>
          </li>
          <li className="flex gap-3">
            <span className="text-amber-400 font-bold">3.</span>
            <span>Contact our concierge for any special requests</span>
          </li>
          <li className="flex gap-3">
            <span className="text-amber-400 font-bold">4.</span>
            <span>Arrive at least 15 minutes before check-in time</span>
          </li>
        </ol>
      </motion.div>

      {/* WhatsApp Notification Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-green-900/20 to-green-900/10 border border-green-400/30 rounded-2xl p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-green-400" />
              Send WhatsApp Notification
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Notify admin about this booking via WhatsApp (+62 896 20928296)
            </p>
          </div>
          <button
            onClick={handleSendWhatsApp}
            className="px-6 py-3 bg-gradient-to-r from-green-400 to-green-500 hover:shadow-lg hover:shadow-green-500/50 text-slate-950 font-bold rounded-lg transition-all whitespace-nowrap"
          >
            {notificationSent ? '✓ Sent' : 'Send WhatsApp'}
          </button>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <Link
          href="/dashboard"
          className="block py-4 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:shadow-lg hover:shadow-emerald-500/50 text-slate-950 font-bold rounded-lg text-center transition-all"
        >
          Go to Dashboard
        </Link>
        <Link
          href="/"
          className="block py-4 border-2 border-slate-600 hover:border-amber-400 text-white font-bold rounded-lg text-center transition-all"
        >
          Back to Home
        </Link>
      </motion.div>

      {/* Contact Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center text-sm text-slate-400"
      >
        <p>Questions? Contact our support team</p>
        <p>
          <a href="mailto:info@hyvehotel.com" className="text-amber-400 hover:text-amber-300">
            info@hyvehotel.com
          </a>
          {' | '}
          <a href="tel:+18009483835" className="text-amber-400 hover:text-amber-300">
            +1 (800) HYVE-HOTEL
          </a>
        </p>
      </motion.div>
    </motion.div>
  );
}
