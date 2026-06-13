'use client'

export default function FeatureCards() {
  const features = [
    {
      id: 1,
      title: 'Dynamic Booking Calendar',
      description: 'Real-time availability with smart scheduling',
      icon: '📅',
    },
    {
      id: 2,
      title: 'Integrated Customer Management',
      description: 'Complete guest profiles and history tracking',
      icon: '👥',
    },
    {
      id: 3,
      title: 'Smart Automated Reminders',
      description: 'Timely notifications and confirmations',
      icon: '🔔',
    },
    {
      id: 4,
      title: 'Secure Multi-Payment',
      description: 'Multiple payment options with encryption',
      icon: '💳',
    },
  ]

  return (
    <section className="bg-slate-950 px-6 md:px-12 py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 rounded-xl p-6 md:p-8 hover:border-blue-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/20"
            >
              {/* Icon */}
              <div className="text-5xl md:text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-bold text-white mb-2 text-pretty">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Bottom accent line */}
              <div className="mt-4 h-1 w-0 bg-gradient-to-r from-blue-400 to-blue-600 group-hover:w-12 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
