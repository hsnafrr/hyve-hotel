'use client';

import { sendBookingNotification, sendCustomWhatsAppMessage } from '@/lib/whatsapp';
import Header from '@/components/header';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function TestWhatsAppPage() {
  const [sent, setSent] = useState(false);

  const handleSendBookingNotification = () => {
    const testBooking = {
      bookingId: 'BK-2024-001234',
      guestName: 'John Doe',
      guestEmail: 'john@example.com',
      guestPhone: '+62812345678',
      checkIn: '2025-12-20',
      checkOut: '2025-12-27',
      roomType: 'deluxe',
      guests: 2,
      totalPrice: 1500,
      services: ['Breakfast', 'Spa Package', 'Airport Transfer'],
      specialRequests: 'High floor preferred, late checkout please',
      createdAt: new Date().toISOString(),
    };

    sendBookingNotification(testBooking);
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              WhatsApp Integration Test
            </h1>
            <p className="text-xl text-slate-300">
              Test the WhatsApp notification feature
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 space-y-6"
          >
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Test Booking Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-300">
                <div>
                  <p className="text-sm text-slate-400">Booking ID</p>
                  <p className="font-mono">BK-2024-001234</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Guest Name</p>
                  <p>John Doe</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <p>john@example.com</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Phone</p>
                  <p>+62 812 345 678</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Check-in</p>
                  <p>December 20, 2025</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Check-out</p>
                  <p>December 27, 2025</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Room Type</p>
                  <p>Deluxe Room</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Guests</p>
                  <p>2 Guests</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm text-slate-400">Services</p>
                  <p>Breakfast, Spa Package, Airport Transfer</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm text-slate-400">Total Price</p>
                  <p className="text-xl font-bold text-amber-400">$1,500.00</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-900/20 to-green-900/10 border border-green-400/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-green-400" />
                WhatsApp Notification
              </h3>
              <p className="text-slate-300 mb-4">
                Click the button below to send a WhatsApp notification to the admin number (+62 896 20928296)
              </p>
              <button
                onClick={handleSendBookingNotification}
                className="w-full py-3 bg-gradient-to-r from-green-400 to-green-500 hover:shadow-lg hover:shadow-green-500/50 text-slate-950 font-bold rounded-lg transition-all"
              >
                {sent ? '✓ WhatsApp Opened - Check Your Phone' : 'Send WhatsApp Notification'}
              </button>
            </div>

            <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-3">How it works:</h3>
              <ol className="space-y-2 text-slate-300">
                <li>1. Click the button above to open WhatsApp</li>
                <li>2. A pre-filled booking notification will appear</li>
                <li>3. Send the message to the admin</li>
                <li>4. Admin receives booking details via WhatsApp</li>
              </ol>
            </div>

            <div className="bg-blue-900/20 border border-blue-400/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-3">Admin WhatsApp Number:</h3>
              <p className="text-2xl font-bold text-blue-400">+62 896 20928296</p>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
