'use client';

import Header from '@/components/header';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Tag, Clock, TrendingDown } from 'lucide-react';

export default function OffersPage() {
  const offers = [
    {
      id: 1,
      title: 'Early Bird Special',
      description: 'Book 30 days in advance and save 20% on your stay',
      discount: '20%',
      validUntil: 'Dec 31, 2026',
      roomTypes: ['All Rooms'],
    },
    {
      id: 2,
      title: 'Weekend Escape',
      description: 'Enjoy 15% off on Friday and Saturday stays',
      discount: '15%',
      validUntil: 'Dec 31, 2026',
      roomTypes: ['Standard', 'Deluxe'],
    },
    {
      id: 3,
      title: 'Honeymoon Package',
      description: 'Romantic getaway with complimentary champagne and spa credit',
      discount: '25%',
      validUntil: 'Dec 31, 2026',
      roomTypes: ['Suite', 'Penthouse'],
    },
    {
      id: 4,
      title: 'Extended Stay',
      description: '10% off on bookings of 7 nights or more',
      discount: '10%',
      validUntil: 'Dec 31, 2026',
      roomTypes: ['All Rooms'],
    },
    {
      id: 5,
      title: 'Corporate Rate',
      description: 'Special rates for corporate bookings and business travelers',
      discount: '18%',
      validUntil: 'Dec 31, 2026',
      roomTypes: ['Standard', 'Deluxe', 'Suite'],
    },
    {
      id: 6,
      title: 'Family Fun',
      description: 'Children stay and eat free when booking a suite or higher',
      discount: 'Free Kids',
      validUntil: 'Dec 31, 2026',
      roomTypes: ['Suite', 'Penthouse'],
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Special Offers</h1>
            <p className="text-xl text-slate-300">Exclusive deals to maximize your stay</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {offers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-2xl p-8 hover:border-amber-400/50 transition-all overflow-hidden"
              >
                {/* Badge */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 px-4 py-2 rounded-full font-bold text-sm">
                  {offer.discount}
                </div>

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{offer.title}</h3>
                  <p className="text-slate-400">{offer.description}</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span className="text-slate-300">Valid until {offer.validUntil}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {offer.roomTypes.map((type) => (
                      <span
                        key={type}
                        className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/booking"
                  className="block w-full px-4 py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold rounded-lg text-center hover:shadow-lg hover:shadow-amber-500/50 transition-all"
                >
                  Claim Offer
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
