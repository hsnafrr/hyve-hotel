'use client';

import Header from '@/components/header';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Check, Wifi, Tv, Coffee, Sofa } from 'lucide-react';

const rooms = [
  {
    id: 1,
    name: 'Standard Room',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/normal%20room.jpg-DjDFU53jEApeugI7sfbHDXOXXIatiW.png',
    price: 150,
    rating: 4.5,
    reviews: 128,
    capacity: '1-2 guests',
    size: '30 m²',
    description:
      'Comfortable and elegantly designed room perfect for solo travelers and couples. Features modern amenities and a private bathroom.',
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Flat-screen TV',
      'Private Bathroom',
      'Work Desk',
      'City View',
    ],
    details: [
      'Queen Bed',
      'Shower/Bathtub',
      'Complimentary toiletries',
      'Hair dryer',
      'Safe deposit box',
    ],
  },
  {
    id: 2,
    name: 'Deluxe Room',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/normal%20room.jpg-DjDFU53jEApeugI7sfbHDXOXXIatiW.png',
    price: 250,
    rating: 4.7,
    reviews: 256,
    capacity: '2-3 guests',
    size: '45 m²',
    description:
      'Spacious room with premium amenities and stunning city views. Ideal for guests seeking extra comfort during their stay.',
    amenities: [
      'Free Wi-Fi',
      'King Bed',
      'City View',
      'Work Desk',
      'Marble Bathroom',
      'Premium Toiletries',
    ],
    details: [
      'Separate living area',
      'Rain shower',
      'Heated towel rack',
      'Bathrobes',
      'Nespresso machine',
    ],
  },
  {
    id: 3,
    name: 'Suite',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/normal%20room.jpg-DjDFU53jEApeugI7sfbHDXOXXIatiW.png',
    price: 400,
    rating: 4.9,
    reviews: 184,
    capacity: '2-4 guests',
    size: '65 m²',
    description: 'Luxurious suite with separate living area, premium services, and exclusive amenities for ultimate comfort.',
    amenities: [
      'Living Area',
      'Premium Toiletries',
      'Concierge Service',
      'Restaurant Access',
      'Private Balcony',
      'Kitchenette',
    ],
    details: [
      'Separate bedroom and living room',
      'Full kitchen',
      'Dining area',
      'Spa bath',
      'Priority room service',
    ],
  },
  {
    id: 4,
    name: 'Penthouse Suite',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vip%20room.jpg-oeyA3I7qdxSr4qPJG53A97QZ0Ds8mW.webp',
    price: 600,
    rating: 5.0,
    reviews: 92,
    capacity: '2-4 guests',
    size: '90 m²',
    description: 'Ultimate luxury experience with exclusive amenities, panoramic views, and personalized concierge service.',
    amenities: [
      'Private Elevator',
      'Spa Bath',
      'Chef Service',
      'Panoramic Views',
      'Private Terrace',
      'VIP Lounge Access',
    ],
    details: [
      '2 bedrooms',
      'Full spa bathroom',
      'Private chef available',
      'Personal butler service',
      'Wine cellar access',
    ],
  },
];

export default function RoomsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Our Rooms</h1>
            <p className="text-xl text-slate-300">
              Choose your perfect room and experience luxury hospitality
            </p>
          </motion.div>

          {/* Rooms Grid */}
          <div className="space-y-12">
            {rooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-5 gap-8 bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-amber-400/50 transition-all"
              >
                {/* Image */}
                <div className="md:col-span-2 h-64 md:h-auto overflow-hidden">
                  <motion.img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ scale: 1.05 }}
                  />
                </div>

                {/* Content */}
                <div className="md:col-span-3 p-8 flex flex-col justify-between">
                  <div>
                    {/* Title and Rating */}
                    <div className="mb-4">
                      <h2 className="text-3xl font-bold text-white mb-2">{room.name}</h2>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(room.rating)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-600'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-amber-400 font-semibold">{room.rating}</span>
                        <span className="text-slate-400 text-sm">({room.reviews} reviews)</span>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-4">{room.description}</p>

                    {/* Amenities */}
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-white mb-3">Amenities</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {room.amenities.slice(0, 4).map((amenity) => (
                          <div key={amenity} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                            <span className="text-slate-300">{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex flex-wrap gap-4 text-sm mb-6">
                      <span className="text-slate-300">
                        <strong>{room.size}</strong>
                      </span>
                      <span className="text-slate-300">
                        <strong>{room.capacity}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-700">
                    <div>
                      <p className="text-sm text-slate-400">From</p>
                      <p className="text-3xl font-bold text-amber-400">
                        ${room.price}
                        <span className="text-sm text-slate-400">/night</span>
                      </p>
                    </div>
                    <Link
                      href="/booking"
                      className="px-8 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:shadow-lg hover:shadow-amber-500/50 text-slate-950 font-bold rounded-lg transition-all"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
