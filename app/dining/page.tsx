'use client';

import Header from '@/components/header';
import { motion } from 'framer-motion';
import { ChefHat, Clock, Users, MapPin } from 'lucide-react';

export default function DiningPage() {
  const restaurants = [
    {
      name: 'Le Prestige',
      cuisine: 'French',
      rating: 4.9,
      hours: '6pm - 11pm',
      capacity: '150 guests',
      description: 'Fine dining with Michelin-star quality cuisine',
    },
    {
      name: 'Sakura',
      cuisine: 'Japanese',
      rating: 4.8,
      hours: '11am - 10pm',
      capacity: '100 guests',
      description: 'Authentic Japanese cuisine and sushi bar',
    },
    {
      name: 'The Grill Room',
      cuisine: 'Steakhouse',
      rating: 4.7,
      hours: '5pm - 11:30pm',
      capacity: '120 guests',
      description: 'Premium steaks and international favorites',
    },
    {
      name: 'Café Aroma',
      cuisine: 'International',
      rating: 4.6,
      hours: '7am - 11pm',
      capacity: '200 guests',
      description: 'All-day dining with diverse menu options',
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
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Dining</h1>
            <p className="text-xl text-slate-300">Culinary excellence at HYVE HOTEL</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {restaurants.map((restaurant, index) => (
              <motion.div
                key={restaurant.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-amber-400/50 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{restaurant.name}</h3>
                    <p className="text-amber-400 font-semibold text-sm">{restaurant.cuisine}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-amber-400">{restaurant.rating}</p>
                    <p className="text-xs text-slate-400">Rating</p>
                  </div>
                </div>

                <p className="text-slate-300 mb-6">{restaurant.description}</p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span className="text-slate-300">{restaurant.hours}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Users className="w-4 h-4 text-amber-400" />
                    <span className="text-slate-300">{restaurant.capacity}</span>
                  </div>
                </div>

                <button className="w-full px-4 py-2 border-2 border-amber-400 text-amber-400 font-bold rounded-lg hover:bg-amber-400/10 transition-all">
                  Make Reservation
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
