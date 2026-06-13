'use client'

import React from 'react'

interface SearchPanelProps {
  checkIn: string
  setCheckIn: (value: string) => void
  checkOut: string
  setCheckOut: (value: string) => void
  guests: string
  setGuests: (value: string) => void
  roomType: string
  setRoomType: (value: string) => void
  onSearch: (e: React.FormEvent) => void
}

export default function SearchPanel({
  checkIn,
  setCheckIn,
  checkOut,
  setCheckOut,
  guests,
  setGuests,
  roomType,
  setRoomType,
  onSearch,
}: SearchPanelProps) {
  return (
    <section className="relative -mt-16 md:-mt-24 z-40 px-6 md:px-12 pb-12 md:pb-16">
      <div className="max-w-6xl mx-auto">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl">
          {/* Panel Title */}
          <h3 className="text-white font-bold text-lg md:text-xl mb-6 tracking-wide">
            CHECK AVAILABILITY
          </h3>

          {/* Form */}
          <form onSubmit={onSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Check-in Date */}
            <div className="flex flex-col">
              <label className="text-xs md:text-sm text-gray-400 mb-2 font-medium">
                CHECK-IN
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all"
                />
                <span className="absolute right-3 top-3 text-gray-400">📅</span>
              </div>
            </div>

            {/* Check-out Date */}
            <div className="flex flex-col">
              <label className="text-xs md:text-sm text-gray-400 mb-2 font-medium">
                CHECK-OUT
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all"
                />
                <span className="absolute right-3 top-3 text-gray-400">📅</span>
              </div>
            </div>

            {/* Guests Dropdown */}
            <div className="flex flex-col">
              <label className="text-xs md:text-sm text-gray-400 mb-2 font-medium">
                GUESTS
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all cursor-pointer"
              >
                <option value="1" className="bg-slate-900">1 Guest</option>
                <option value="2" className="bg-slate-900">2 Guests</option>
                <option value="3" className="bg-slate-900">3 Guests</option>
                <option value="4" className="bg-slate-900">4 Guests</option>
                <option value="5+" className="bg-slate-900">5+ Guests</option>
              </select>
            </div>

            {/* Room Type Dropdown */}
            <div className="flex flex-col">
              <label className="text-xs md:text-sm text-gray-400 mb-2 font-medium">
                ROOM TYPE
              </label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all cursor-pointer"
              >
                <option value="" className="bg-slate-900">All Types</option>
                <option value="deluxe" className="bg-slate-900">Deluxe Suite</option>
                <option value="premier" className="bg-slate-900">Premier Suite</option>
                <option value="presidential" className="bg-slate-900">Presidential</option>
                <option value="standard" className="bg-slate-900">Standard Room</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                SEARCH
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
