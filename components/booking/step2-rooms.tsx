'use client';

import { useBookingStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const roomDetails = [
  {
    id: 'standard',
    name: 'Standard Room',
    price: 150,
    description: 'Perfect for solo travelers and couples',
    features: ['Queen Bed', 'Free Wi-Fi', 'Air Conditioning', 'Private Bathroom'],
    capacity: '1-2 guests',
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    price: 250,
    description: 'Premium comfort with beautiful views',
    features: ['King Bed', 'City View', 'Work Desk', 'Marble Bathroom'],
    capacity: '2-3 guests',
  },
  {
    id: 'suite',
    name: 'Suite',
    price: 400,
    description: 'Spacious luxury with separate living area',
    features: ['King Bed', 'Living Area', 'Kitchenette', 'Premium Services'],
    capacity: '2-4 guests',
  },
  {
    id: 'penthouse',
    name: 'Penthouse',
    price: 600,
    description: 'Ultimate luxury and exclusivity',
    features: ['Private Elevator', 'Spa Bathroom', 'Chef Service', 'Panoramic Views'],
    capacity: '2-4 guests',
  },
];

export default function Step2Rooms() {
  const { roomType, setRoomType, nextStep, guests } = useBookingStore();

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roomDetails.map((room, index) => (
          <motion.button
            key={room.id}
            onClick={() => setRoomType(room.id as any)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className={`text-left p-6 rounded-2xl border-2 transition-all ${
              roomType === room.id
                ? 'border-amber-400 bg-slate-700/70'
                : 'border-slate-600 bg-slate-700/40 hover:border-slate-500'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">{room.name}</h3>
                <p className="text-slate-400 text-sm">{room.description}</p>
              </div>
              {roomType === room.id && (
                <CheckCircle className="w-6 h-6 text-amber-400 flex-shrink-0" />
              )}
            </div>

            <div className="space-y-3 mb-4">
              {room.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span className="text-slate-300">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-600">
              <div>
                <p className="text-xs text-slate-400">Capacity</p>
                <p className="text-white font-semibold">{room.capacity}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Per night</p>
                <p className="text-2xl font-bold text-amber-400">${room.price}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.button
        onClick={nextStep}
        disabled={!roomType}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:shadow-lg hover:shadow-amber-500/50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold rounded-lg transition-all"
      >
        Continue to Services
      </motion.button>
    </motion.div>
  );
}
