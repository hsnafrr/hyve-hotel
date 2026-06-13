'use client';

import Header from '@/components/header';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, MapPin, Wifi, UtensilsCrossed, Dumbbell, Waves } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Home() {
  const roomTypes = [
    {
      id: 1,
      name: 'Standard Room',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/normal%20room.jpg-DjDFU53jEApeugI7sfbHDXOXXIatiW.png',
      price: 150,
      description: 'Comfortable and elegant room perfect for singles and couples',
      features: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Private Bathroom'],
    },
    {
      id: 2,
      name: 'Deluxe Room',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/normal%20room.jpg-DjDFU53jEApeugI7sfbHDXOXXIatiW.png',
      price: 250,
      description: 'Spacious room with premium amenities and stunning views',
      features: ['Free Wi-Fi', 'Bathtub', 'Work Desk', 'City View'],
    },
    {
      id: 3,
      name: 'Suite',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/normal%20room.jpg-DjDFU53jEApeugI7sfbHDXOXXIatiW.png',
      price: 400,
      description: 'Luxurious suite with separate living area and premium services',
      features: ['Living Area', 'Premium Toiletries', 'Concierge', 'Restaurant Access'],
    },
    {
      id: 4,
      name: 'Penthouse',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vip%20room.jpg-oeyA3I7qdxSr4qPJG53A97QZ0Ds8mW.webp',
      price: 600,
      description: 'Ultimate luxury experience with exclusive amenities',
      features: ['Private Elevator', 'Spa Bath', 'Chef Service', 'Panoramic Views'],
    },
  ];

  const amenities = [
    { icon: Wifi, name: 'Free Wi-Fi', description: 'High-speed internet throughout' },
    { icon: UtensilsCrossed, name: 'Fine Dining', description: 'Award-winning restaurants' },
    { icon: Dumbbell, name: 'Gym & Fitness', description: 'State-of-the-art equipment' },
    { icon: Waves, name: 'Spa & Pool', description: 'Relaxation and wellness' },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />

      {/* Hero Section */}
      <motion.section
        className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Background Image */}
          <div
            className="absolute inset-0 -z-10 opacity-20 rounded-3xl"
            style={{
              backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hotel%20preview.jpg-eqmcgIgtSqPdvokwS52FnQVSYt4G9N.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          <motion.div
            className="text-center space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold text-white leading-tight"
            >
              HYVE HOTEL
              <br />
              <span className="bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">
                Your Reservation Redefined
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl text-slate-300 max-w-2xl mx-auto"
            >
              Experience luxury hospitality with our seamless booking system and world-class amenities.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/booking"
                className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all hover:scale-105"
              >
                Start Booking
              </Link>
              <Link
                href="/rooms"
                className="px-8 py-4 border-2 border-amber-400 text-amber-400 font-bold rounded-lg hover:bg-amber-400/10 transition-all"
              >
                View Rooms
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Rooms */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Room Collections
            </h2>
            <p className="text-slate-400 text-lg">
              Choose from our premium selection of rooms and suites
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {roomTypes.map((room) => (
              <motion.div
                key={room.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-amber-400/50 transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                </div>

                <div className="p-6 relative">
                  <h3 className="text-2xl font-bold text-white mb-2">{room.name}</h3>
                  <p className="text-slate-400 mb-4 text-sm">{room.description}</p>

                  <div className="space-y-3 mb-6">
                    {room.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <span className="text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">From</p>
                      <p className="text-2xl font-bold text-amber-400">
                        ${room.price}
                        <span className="text-xs font-normal text-slate-400">/night</span>
                      </p>
                    </div>
                    <Link
                      href="/booking"
                      className="px-4 py-2 bg-amber-400 text-slate-950 font-bold rounded-lg hover:bg-amber-500 transition-colors"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Amenities */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50 border-y border-slate-800"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Amenities
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {amenities.map((amenity) => {
              const Icon = amenity.icon;
              return (
                <motion.div
                  key={amenity.name}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-amber-400/50 text-center transition-all"
                >
                  <Icon className="w-12 h-12 mx-auto mb-4 text-amber-400" />
                  <h3 className="text-xl font-bold text-white mb-2">{amenity.name}</h3>
                  <p className="text-slate-400">{amenity.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Statistics */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { number: '500+', label: 'Happy Guests' },
              { number: '4.9', label: 'Star Rating' },
              { number: '15+', label: 'Years Experience' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="text-center"
              >
                <p className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </p>
                <p className="text-xl text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-amber-900/20 to-amber-900/10 border border-amber-400/30 rounded-3xl p-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience Luxury?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Book your perfect stay at HYVE HOTEL today and enjoy world-class hospitality.
          </p>
          <Link
            href="/booking"
            className="inline-block px-10 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-lg rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all hover:scale-105"
          >
            Book Your Stay Now
          </Link>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-4">HYVE HOTEL</h3>
            <p className="text-slate-400 text-sm">Your luxury reservation redefined.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/rooms" className="text-slate-400 hover:text-white text-sm transition-colors">
                Rooms
              </Link>
              <Link href="/amenities" className="block text-slate-400 hover:text-white text-sm transition-colors">
                Amenities
              </Link>
              <Link href="/offers" className="block text-slate-400 hover:text-white text-sm transition-colors">
                Offers
              </Link>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <p className="text-slate-400 text-sm">+1 (800) HYVE-HOTEL</p>
            <p className="text-slate-400 text-sm">info@hyvehotel.com</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Hours</h4>
            <p className="text-slate-400 text-sm">24/7 Check-in</p>
            <p className="text-slate-400 text-sm">Concierge Available</p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8">
          <p className="text-center text-slate-400 text-sm">
            Copyright © 2026 HYVE HOTEL. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
