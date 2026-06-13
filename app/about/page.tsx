'use client';

import Header from '@/components/header';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Heart } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for the highest standards in hospitality',
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your satisfaction is our top priority',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Serving guests from around the world',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'We love what we do with genuine care',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero */}
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">About HYVE HOTEL</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Since 2010, HYVE HOTEL has been defining luxury hospitality with innovative booking
              solutions and exceptional guest experiences.
            </p>
          </motion.div>

          {/* Story Section */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
              <p className="text-slate-300 mb-4">
                HYVE HOTEL was founded with a vision to revolutionize hotel reservations. We
                believed that booking a stay should be as luxurious as the experience itself.
              </p>
              <p className="text-slate-300 mb-4">
                Over 15 years, we've grown from a small boutique hotel into a renowned luxury brand,
                hosting thousands of distinguished guests from around the globe.
              </p>
              <p className="text-slate-300">
                Today, HYVE HOTEL stands as a symbol of elegance, comfort, and exceptional service
                in the hospitality industry.
              </p>
            </div>
            <motion.img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hotel%20preview.jpg-eqmcgIgtSqPdvokwS52FnQVSYt4G9N.png"
              alt="HYVE Hotel"
              className="rounded-2xl"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 text-center hover:border-amber-400/50 transition-all"
                  >
                    <Icon className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-slate-400">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-amber-900/20 to-amber-900/10 border border-amber-400/30 rounded-3xl p-12 mb-20"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                { number: '15+', label: 'Years Experience' },
                { number: '50K+', label: 'Happy Guests' },
                { number: '24/7', label: 'Concierge Service' },
                { number: '4.9★', label: 'Average Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-4xl font-bold text-amber-400 mb-2">{stat.number}</p>
                  <p className="text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Experience HYVE Luxury Today</h2>
            <Link
              href="/booking"
              className="inline-block px-10 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all"
            >
              Start Your Booking
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
