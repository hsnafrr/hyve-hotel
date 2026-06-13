'use client';

import { useBookingStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Utensils, Waves, Plane, Dumbbell } from 'lucide-react';

const services = [
  {
    id: 'Breakfast',
    name: 'Daily Breakfast',
    description: 'Complimentary breakfast buffet',
    price: 20,
    icon: Utensils,
  },
  {
    id: 'Spa',
    name: 'Spa Package',
    description: 'Relaxing massage and wellness',
    price: 80,
    icon: Waves,
  },
  {
    id: 'Airport Transfer',
    name: 'Airport Transfer',
    description: 'Roundtrip airport shuttle',
    price: 50,
    icon: Plane,
  },
  {
    id: 'Gym',
    name: 'Premium Gym Access',
    description: 'Unlimited fitness facility access',
    price: 15,
    icon: Dumbbell,
  },
];

export default function Step3Services() {
  const { selectedServices, toggleService, nextStep } = useBookingStore();

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <p className="text-slate-300 text-center mb-8">
        Select optional services to enhance your stay
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service, index) => {
          const Icon = service.icon;
          const isSelected = selectedServices.includes(service.id);

          return (
            <motion.button
              key={service.id}
              onClick={() => toggleService(service.id)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-xl border-2 transition-all text-left ${
                isSelected
                  ? 'border-amber-400 bg-amber-400/10'
                  : 'border-slate-600 bg-slate-700/40 hover:border-slate-500'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <Icon className={`w-6 h-6 ${isSelected ? 'text-amber-400' : 'text-slate-400'}`} />
                <div className="text-right">
                  <p className="text-sm text-slate-400">+${service.price}</p>
                  <p className="text-sm text-slate-300">/night</p>
                </div>
              </div>
              <h3 className="font-bold text-white mb-1">{service.name}</h3>
              <p className="text-sm text-slate-400">{service.description}</p>
              <div className="mt-3 flex items-center gap-2">
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    isSelected
                      ? 'border-amber-400 bg-amber-400'
                      : 'border-slate-500'
                  }`}
                >
                  {isSelected && <div className="w-2 h-2 bg-slate-950" />}
                </div>
                <span className="text-sm text-slate-300">
                  {isSelected ? 'Added' : 'Add to booking'}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-slate-700/50 border border-slate-600 rounded-lg p-4"
      >
        <p className="text-sm text-slate-400">
          Selected services: {selectedServices.length > 0 ? selectedServices.join(', ') : 'None'}
        </p>
      </motion.div>

      <motion.button
        onClick={nextStep}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:shadow-lg hover:shadow-amber-500/50 text-slate-950 font-bold rounded-lg transition-all"
      >
        Continue to Guest Information
      </motion.button>
    </motion.div>
  );
}
