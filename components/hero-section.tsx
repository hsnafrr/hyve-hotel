'use client'

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-600/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
          {/* Main Title */}
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tighter text-balance">
              HYVE HOTEL
            </h1>
            <h2 className="text-2xl md:text-4xl font-light text-blue-300">
              YOUR RESERVATION REDEFINED
            </h2>
          </div>

          {/* Subtitle */}
          <p className="text-base md:text-xl text-gray-300 max-w-2xl mx-auto text-pretty leading-relaxed font-light">
            Online Booking & Appointment System{' '}
            <span className="block mt-2 text-gray-400">
              Real-time & Intuitive
            </span>
          </p>

          {/* CTA Button */}
          <div className="pt-4 md:pt-8">
            <button className="px-8 md:px-12 py-3 md:py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold text-base md:text-lg rounded-lg shadow-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-blue-500/50">
              START BOOKING
            </button>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent"></div>
    </section>
  )
}
