'use client';

import Header from '@/components/header';
import { motion } from 'framer-motion';
import {
  Wifi,
  Utensils,
  Dumbbell,
  Waves,
  CarFront,
  Accessibility,
  Monitor,
  Wind,
  Coffee,
  Leaf,
  Heart,
  Smartphone,
} from 'lucide-react';

export default function AmenitiesPage() {
  const amenities = [
    {
      icon: Wifi,
      title: 'High-Speed Wi-Fi',
      description: 'Fast, reliable internet throughout the property',
    },
    {
      icon: Utensils,
      title: 'Fine Dining',
      description: 'Award-winning restaurants with global cuisine',
    },
    {
      icon: Dumbbell,
      title: 'Fitness Center',
      description: 'State-of-the-art gym with professional trainers',
    },
    {
      icon: Waves,
      title: 'Spa & Pool',
      description: 'Relaxation and wellness facilities',
    },
    {
      icon: CarFront,
      title: 'Valet Parking',
      description: 'Secure and convenient parking services',
    },
    {
      icon: Accessibility,
      title: 'Accessible Rooms',
      description: 'Fully equipped for guests with disabilities',
    },
    {
      icon: Monitor,
      title: 'Smart TV',
      description: 'Entertainment systems in every room',
    },
    {
      icon: Wind,
      title: 'Climate Control',
      description: 'Individual room temperature settings',
    },
    {
      icon: Coffee,
      title: 'Coffee Bar',
      description: 'Premium coffee and beverages',
    },
    {
      icon: Leaf,
      title: 'Green Initiatives',
      description: 'Eco-friendly sustainable practices',
    },
    {
      icon: Heart,
      title: 'Wellness Program',
      description: 'Yoga, meditation, and wellness activities',
    },
    {
      icon: Smartphone,
      title: '24/7 Mobile Concierge',
      description: 'Assistance at your fingertips',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Amenities</h1>
            <p className="text-xl text-slate-300">Everything you need for a perfect stay</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              return (
                <motion.div
                  key={amenity.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-amber-400/50 transition-all"
                >
                  <Icon className="w-12 h-12 text-amber-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{amenity.title}</h3>
                  <p className="text-slate-400">{amenity.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
