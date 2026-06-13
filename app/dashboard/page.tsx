'use client';

import Header from '@/components/header';
import Link from 'next/link';
import { useBookingStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, CreditCard, FileText, MoreVertical } from 'lucide-react';
import { useState } from 'react';

export default function DashboardPage() {
  const { bookings } = useBookingStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-emerald-400/10 text-emerald-400 border-emerald-400/30';
      case 'checked-in':
        return 'bg-blue-400/10 text-blue-400 border-blue-400/30';
      case 'completed':
        return 'bg-slate-400/10 text-slate-400 border-slate-400/30';
      case 'cancelled':
        return 'bg-red-400/10 text-red-400 border-red-400/30';
      default:
        return 'bg-yellow-400/10 text-yellow-400 border-yellow-400/30';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ');
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">My Bookings</h1>
            <p className="text-slate-300">Manage and view your reservations</p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="flex gap-4 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/booking"
              className="px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:shadow-lg hover:shadow-amber-500/50 text-slate-950 font-bold rounded-lg transition-all"
            >
              New Booking
            </Link>
            <Link
              href="/admin"
              className="px-6 py-3 border-2 border-slate-600 hover:border-slate-500 text-white font-bold rounded-lg transition-all"
            >
              Admin Dashboard
            </Link>
          </motion.div>

          {/* Bookings */}
          {bookings.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-slate-800/30 border-2 border-dashed border-slate-700 rounded-2xl"
            >
              <Calendar className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">No bookings yet</h2>
              <p className="text-slate-400 mb-6">Start your first reservation with HYVE HOTEL</p>
              <Link
                href="/booking"
                className="inline-block px-8 py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold rounded-lg hover:shadow-lg transition-all"
              >
                Book a Room
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-amber-400/50 transition-all"
                >
                  <div className="p-6 md:p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{booking.roomType}</h3>
                        <p className="text-slate-400 text-sm">Booking ID: {booking.id}</p>
                      </div>
                      <div className={`px-4 py-2 rounded-lg border ${getStatusColor(booking.status)}`}>
                        <span className="font-semibold text-sm">{getStatusLabel(booking.status)}</span>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                      {/* Check-in */}
                      <div className="flex gap-3">
                        <Calendar className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-xs text-slate-400 mb-1">Check-in</p>
                          <p className="text-white font-semibold">
                            {new Date(booking.checkIn).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>

                      {/* Check-out */}
                      <div className="flex gap-3">
                        <Calendar className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-xs text-slate-400 mb-1">Check-out</p>
                          <p className="text-white font-semibold">
                            {new Date(booking.checkOut).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>

                      {/* Guests */}
                      <div className="flex gap-3">
                        <Users className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-xs text-slate-400 mb-1">Guests</p>
                          <p className="text-white font-semibold">{booking.guests} Guest(s)</p>
                        </div>
                      </div>

                      {/* Total Price */}
                      <div className="flex gap-3">
                        <CreditCard className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-xs text-slate-400 mb-1">Total Price</p>
                          <p className="text-white font-semibold">${booking.totalPrice}</p>
                        </div>
                      </div>
                    </div>

                    {/* Guest Info */}
                    <div className="bg-slate-700/30 rounded-lg p-4 mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-400">Guest Name</p>
                          <p className="text-white font-semibold">
                            {booking.firstName} {booking.lastName}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-400">Phone</p>
                          <p className="text-white font-semibold">{booking.phone}</p>
                        </div>
                        <div>
                          <p className="text-slate-400">Email</p>
                          <p className="text-white font-semibold break-all">{booking.email}</p>
                        </div>
                        {booking.services.length > 0 && (
                          <div>
                            <p className="text-slate-400">Services</p>
                            <p className="text-white font-semibold">{booking.services.join(', ')}</p>
                          </div>
                        )}
                      </div>
                      {booking.specialRequests && (
                        <div className="mt-4 pt-4 border-t border-slate-600">
                          <p className="text-slate-400 text-sm mb-1">Special Requests</p>
                          <p className="text-white text-sm">{booking.specialRequests}</p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4">
                      <button className="flex-1 px-4 py-2 border-2 border-slate-600 hover:border-amber-400 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2">
                        <FileText className="w-4 h-4" />
                        Download Receipt
                      </button>
                      <button className="px-4 py-2 border-2 border-slate-600 hover:border-red-400 text-red-400 font-semibold rounded-lg transition-all">
                        Cancel
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
