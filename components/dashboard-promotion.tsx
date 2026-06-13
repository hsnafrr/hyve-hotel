'use client'

export default function DashboardPromotion() {
  return (
    <section className="bg-slate-950 px-6 md:px-12 py-12 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="space-y-6 md:space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-balance">
                POWERFUL ADMIN{' '}
                <span className="text-blue-400">DASHBOARD</span>
              </h2>
              <p className="text-base md:text-lg text-gray-400 leading-relaxed text-pretty">
                Manage your entire hotel operation from one unified platform. Track bookings, 
                monitor occupancy rates, analyze guest data, and make informed business decisions 
                with real-time analytics and comprehensive reporting tools.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-blue-400 font-bold text-lg">✓</span>
                <span className="text-gray-300">Real-time booking analytics</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-blue-400 font-bold text-lg">✓</span>
                <span className="text-gray-300">Guest management system</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-blue-400 font-bold text-lg">✓</span>
                <span className="text-gray-300">Revenue and occupancy reports</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-blue-400 font-bold text-lg">✓</span>
                <span className="text-gray-300">Advanced filtering and search</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                EXPLORE DASHBOARD
              </button>
            </div>
          </div>

          {/* Right Column - Dashboard Mockup */}
          <div className="relative h-96 md:h-[500px]">
            {/* Dashboard Card */}
            <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-100 rounded-2xl shadow-2xl p-6 md:p-8 overflow-hidden">
              {/* Dashboard Header */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg md:text-xl font-bold text-slate-900">Dashboard</h3>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="bg-blue-50 rounded-lg p-3 md:p-4">
                    <p className="text-xs text-gray-600">Total Bookings</p>
                    <p className="text-xl md:text-2xl font-bold text-blue-600 mt-1">1,247</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3 md:p-4">
                    <p className="text-xs text-gray-600">Occupancy Rate</p>
                    <p className="text-xl md:text-2xl font-bold text-green-600 mt-1">87%</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3 md:p-4">
                    <p className="text-xs text-gray-600">Revenue</p>
                    <p className="text-xl md:text-2xl font-bold text-purple-600 mt-1">$245K</p>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-3 md:p-4">
                    <p className="text-xs text-gray-600">Pending</p>
                    <p className="text-xl md:text-2xl font-bold text-orange-600 mt-1">32</p>
                  </div>
                </div>

                {/* Chart Placeholder */}
                <div className="bg-gray-100 rounded-lg p-3 md:p-4 h-24 md:h-32 flex items-center justify-center">
                  <div className="flex items-end justify-center gap-1 w-full h-full px-2">
                    <div className="flex-1 bg-gradient-to-t from-blue-400 to-blue-300 rounded-t h-1/3"></div>
                    <div className="flex-1 bg-gradient-to-t from-blue-400 to-blue-300 rounded-t h-2/3"></div>
                    <div className="flex-1 bg-gradient-to-t from-blue-400 to-blue-300 rounded-t h-1/2"></div>
                    <div className="flex-1 bg-gradient-to-t from-blue-400 to-blue-300 rounded-t h-3/4"></div>
                    <div className="flex-1 bg-gradient-to-t from-blue-400 to-blue-300 rounded-t h-2/5"></div>
                  </div>
                </div>

                {/* Recent Bookings */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-600">RECENT BOOKINGS</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="text-gray-700">Guest: John Doe</span>
                      <span className="text-green-600 font-semibold">Confirmed</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="text-gray-700">Guest: Jane Smith</span>
                      <span className="text-yellow-600 font-semibold">Pending</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Character Accent */}
            <div className="absolute -bottom-8 -right-8 text-6xl opacity-10">👨‍💼</div>
          </div>
        </div>
      </div>
    </section>
  )
}
