'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { label: 'Rooms', href: '/rooms' },
    { label: 'Amenities', href: '/amenities' },
    { label: 'Dining', href: '/dining' },
    { label: 'Offers', href: '/offers' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-slate-950 to-slate-950/80 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20hyve-a31wPNx6Su8dHY3Cga6tsTipLk7KmI.jpg"
              alt="HYVE HOTEL"
              className="h-12 w-12 rounded-lg group-hover:scale-110 transition-transform"
              whileHover={{ scale: 1.1 }}
            />
            <div className="hidden sm:flex flex-col">
              <span className="text-white font-bold text-lg">HYVE</span>
              <span className="text-amber-400 text-xs font-semibold">HOTEL</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/booking"
              className="hidden sm:inline-flex px-6 py-2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-amber-500/50 transition-all hover:scale-105"
            >
              Book Now
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden pb-4 border-t border-slate-800"
          >
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/booking"
              className="block mt-4 px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-semibold rounded-lg text-center hover:shadow-lg transition-all"
              onClick={() => setIsMenuOpen(false)}
            >
              Book Now
            </Link>
          </motion.nav>
        )}
      </div>
    </header>
  );
}
