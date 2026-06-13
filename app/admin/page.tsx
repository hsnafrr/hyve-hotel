'use client';

import Header from '@/components/header';
import Link from 'next/link';
import { useBookingStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Calendar, DollarSign, Users, TrendingUp } from 'lucide-react';

export default function AdminPage() {
  const { bookings } = useBookingStore();

  // Calculate stats
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);
  const totalBookings = bookings.length;
  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed').length;
  const avgPrice = totalBookings > 0 ? Math.round(totalRevenue / totalBookings) : 0;

  // Chart data - bookings per room type
  const roomTypeData = [
    {
      name: 'Standard',
      count: bookings.filter((b) => b.roomType === 'standard').length,
    },
    {
      name: 'Deluxe',
      count: bookings.filter((b) => b.roomType === 'deluxe').length,
    },
    {
      name: 'Suite',
      count: bookings.filter((b) => b.roomType === 'suite').length,
    },
    {
      name: 'Penthouse',
      count: bookings.filter((b) => b.roomType === 'penthouse').length,
    },
  ];

  // Status breakdown
  const statusData = [
    { name: 'Confirmed', value: confirmedBookings, color: '#10b981' },
    {
      name: 'Pending',
      value: bookings.filter((b) => b.status === 'pending').length,
      color: '#f59e0b',
    },
    {
      name: 'Completed',
      value: bookings.filter((b) => b.status === 'completed').length,
      color: '#6b7280',
    },
    {
      name: 'Cancelled',
      value: bookings.filter((b) => b.status === 'cancelled').length,
      color: '#ef4444',
    },
  ].filter((item) => item.value > 0);

  // Revenue trend (by booking status)
  const revenueByStatus = [
    {
      name: 'Confirmed',
      revenue: bookings
        .filter((b) => b.status === 'confirmed')
        .reduce((sum, b) => sum + b.totalPrice, 0),
    },
    {
      name: 'Completed',
      revenue: bookings
        .filter((b) => b.status === 'completed')
        .reduce((sum, b) => sum + b.totalPrice, 0),
    },
    {
      name: 'Pending',
      revenue: bookings
        .filter((b) => b.status === 'pending')
        .reduce((sum, b) => sum + b.totalPrice, 0),
    },
  ];

  const stats = [
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-emerald-400',
    },
    {
      label: 'Total Bookings',
      value: totalBookings.toString(),
      icon: Calendar,
      color: 'text-blue-400',
    },
    {
      label: 'Confirmed',
      value: confirmedBookings.toString(),
      icon: TrendingUp,
      color: 'text-amber-400',
    },
    {
      label: 'Avg Booking Value',
      value: `$${avgPrice}`,
      icon: DollarSign,
      color: 'text-purple-400',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="mb-12 flex items-center justify-between"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Admin Dashboard</h1>
              <p className="text-slate-300">Hotel analytics and management</p>
            </div>
            <Link
              href="/dashboard"
              className="px-6 py-3 border-2 border-slate-600 hover:border-amber-400 text-white font-bold rounded-lg transition-all"
            >
              Guest Dashboard
            </Link>
          </motion.div>

          {/* KPI Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Bookings by Room Type */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
            >
              <h2 className="text-xl font-bold text-white mb-6">Bookings by Room Type</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={roomTypeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="name" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: '#f1f5f9' }}
                  />
                  <Bar dataKey="count" fill="#fbbf24" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Status Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
            >
              <h2 className="text-xl font-bold text-white mb-6">Booking Status</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: '#f1f5f9' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Revenue Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 mb-6"
          >
            <h2 className="text-xl font-bold text-white mb-6">Revenue by Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueByStatus}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="name" stroke="#cbd5e1" />
                <YAxis stroke="#cbd5e1" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#f1f5f9' }}
                  formatter={(value) => `$${value}`}
                />
                <Line type="monotone" dataKey="revenue" stroke="#fbbf24" strokeWidth={2} dot={{ fill: '#fbbf24' }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Recent Bookings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
          >
            <h2 className="text-xl font-bold text-white mb-6">Recent Bookings</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-700">
                  <tr>
                    <th className="text-left py-3 text-slate-400">Booking ID</th>
                    <th className="text-left py-3 text-slate-400">Guest</th>
                    <th className="text-left py-3 text-slate-400">Room Type</th>
                    <th className="text-left py-3 text-slate-400">Amount</th>
                    <th className="text-left py-3 text-slate-400">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.slice(0, 10).map((booking) => (
                    <tr key={booking.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                      <td className="py-4 text-white font-mono text-xs">{booking.id}</td>
                      <td className="py-4 text-white">
                        {booking.firstName} {booking.lastName}
                      </td>
                      <td className="py-4 text-slate-300 capitalize">{booking.roomType}</td>
                      <td className="py-4 text-amber-400 font-semibold">${booking.totalPrice}</td>
                      <td className="py-4">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-400/10 text-emerald-400 border border-emerald-400/30">
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
