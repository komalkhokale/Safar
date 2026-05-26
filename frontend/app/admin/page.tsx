"use client";

import React, { useEffect, useState } from "react";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  Users,
  LayoutDashboard,
  Briefcase,
  Eye,
  ChevronDown,
  Hotel,
  Car,
  Plane,
} from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  color: string;
};

// --- DATA ---
const chartData = [
  { name: "1 May", bookings: 80, revenue: 30 },
  { name: "5 May", bookings: 130, revenue: 70 },
  { name: "10 May", bookings: 190, revenue: 110 },
  { name: "15 May", bookings: 240, revenue: 180 },
  { name: "20 May", bookings: 170, revenue: 130 },
  { name: "25 May", bookings: 230, revenue: 160 },
  { name: "30 May", bookings: 240, revenue: 190 },
];

const pieData = [
  { name: "Confirmed", value: 1526, color: "#2563eb", percentage: "61.4%" },
  { name: "Pending", value: 563, color: "#22c55e", percentage: "22.7%" },
  { name: "Cancelled", value: 397, color: "#f59e0b", percentage: "15.9%" },
];

const recentBookings = [
  {
    id: "#BK24985",
    user: "Rahul Sharma",
    email: "rahul@email.com",
    service: "Hotel",
    location: "Goa",
    date: "20 May 2025",
    amount: "₹ 6,499",
    status: "Confirmed",
    color: "text-green-600 bg-green-50",
    icon: Hotel,
  },
  {
    id: "#BK24984",
    user: "Priya Verma",
    email: "priya@email.com",
    service: "Cab",
    location: "Jaipur",
    date: "20 May 2025",
    amount: "₹ 1,299",
    status: "Pending",
    color: "text-orange-600 bg-orange-50",
    icon: Car,
  },
  {
    id: "#BK24983",
    user: "Amit Singh",
    email: "amit@email.com",
    service: "Flight",
    location: "Delhi → Mumbai",
    date: "19 May 2025",
    amount: "₹ 4,599",
    status: "Confirmed",
    color: "text-green-600 bg-green-50",
    icon: Plane,
  },
  {
    id: "#BK24982",
    user: "Neha Gupta",
    email: "neha@email.com",
    service: "Hotel",
    location: "Manali",
    date: "19 May 2025",
    amount: "₹ 3,899",
    status: "Cancelled",
    color: "text-red-600 bg-red-50",
    icon: Hotel,
  },
];

const topDestinations = [
  {
    name: "Goa",
    bookings: 521,
    img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=100&h=60&fit=crop",
  },
  {
    name: "Manali",
    bookings: 412,
    img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=100&h=60&fit=crop",
  },
  {
    name: "Jaipur",
    bookings: 386,
    img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=100&h=60&fit=crop",
  },
  {
    name: "Udaipur",
    bookings: 311,
    img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=100&h=60&fit=crop",
  },
];

export default function AdminDashboard() {
  const [chartsReady, setChartsReady] = useState(false);

  useEffect(() => {
    setChartsReady(true);
  }, []);

  return (
    <div className="bg-[#fef9f1] min-h-screen p-8 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* STAT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            title="Total Bookings"
            value="2,486"
            trend="12.5%"
            icon={<LayoutDashboard size={20} />}
            color="bg-indigo-600"
          />
          <StatCard
            title="Total Users"
            value="8,752"
            trend="18.3%"
            icon={<Users size={20} />}
            color="bg-green-600"
          />
          <StatCard
            title="Total Revenue"
            value="₹ 24,58,320"
            trend="22.8%"
            icon={<span className="font-bold">₹</span>}
            color="bg-orange-500"
          />
          <StatCard
            title="Active Listings"
            value="1,245"
            trend="10.7%"
            icon={<Briefcase size={20} />}
            color="bg-blue-600"
          />
        </div>

        {/* CHARTS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Line Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-orange-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Bookings & Revenue Overview</h3>
              <button className="flex items-center gap-2 text-sm border rounded-lg px-3 py-1.5 text-gray-600 bg-gray-50">
                This Month <ChevronDown size={14} />
              </button>
            </div>
            <div className="h-[300px] w-full">
              {chartsReady && (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={300}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient
                        id="colorBookings"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "#94a3b8" }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "#94a3b8" }}
                    />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="bookings"
                      stroke="#4f46e5"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorBookings)"
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#22c55e"
                      strokeWidth={3}
                      fill="transparent"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Booking Status Pie Chart */}
          <div className="bg-white p-6 rounded-2xl border border-orange-100 shadow-sm">
            <h3 className="font-bold text-lg mb-4">Booking Status</h3>
            <div className="h-[220px] relative">
              {chartsReady && (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={220}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      innerRadius={65}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              )}
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
                <span className="text-2xl font-bold">2,486</span>
                <span className="text-gray-400 text-xs">Total</span>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {pieData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-gray-600">{item.name}</span>
                  </div>
                  <span className="font-semibold">
                    {item.value}{" "}
                    <span className="text-gray-400 font-normal ml-1">
                      ({item.percentage})
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM TABLES */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Bookings Table */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-orange-100 shadow-sm overflow-hidden">
            <div className="p-6 flex justify-between items-center">
              <h3 className="font-bold text-lg">Recent Bookings</h3>
              <button className="text-blue-600 text-sm font-medium">
                View All
              </button>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-orange-50/50 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-3 font-medium">Booking ID</th>
                  <th className="px-6 py-3 font-medium">User</th>
                  <th className="px-6 py-3 font-medium">Service</th>
                  <th className="px-6 py-3 font-medium">Location</th>
                  <th className="px-6 py-3 font-medium">Amount</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentBookings.map((booking, i) => (
                  <tr key={i} className="text-sm hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-700">
                      {booking.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                          <img
                            src={`https://i.pravatar.cc/150?u=${booking.user}`}
                            alt=""
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 leading-none mb-1">
                            {booking.user}
                          </p>
                          <p className="text-xs text-gray-400">
                            {booking.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <booking.icon size={16} className="text-gray-400" />
                        {booking.service}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {booking.location}
                    </td>
                    <td className="px-6 py-4 font-semibold">
                      {booking.amount}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${booking.color}`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-gray-400 hover:text-blue-600 transition">
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Top Destinations */}
          <div className="bg-white p-6 rounded-2xl border border-orange-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">
                Top Destinations{" "}
                <span className="text-gray-400 font-normal text-sm">
                  (By Bookings)
                </span>
              </h3>
              <button className="text-blue-600 text-sm font-medium">
                View All
              </button>
            </div>
            <div className="space-y-5">
              {topDestinations.map((dest, i) => (
                <div key={i} className="flex items-center gap-4">
                  <img
                    src={dest.img}
                    className="w-16 h-12 rounded-lg object-cover shadow-sm"
                    alt={dest.name}
                  />
                  <div className="flex-1">
                    <p className="font-bold text-gray-800">{dest.name}</p>
                    <p className="text-blue-600 text-xs font-semibold">
                      {dest.bookings} Bookings
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable Stat Card Component
function StatCard({ title, value, trend, icon, color }: StatCardProps) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-orange-100 shadow-sm relative overflow-hidden group hover:shadow-md transition">
      <div className="flex justify-between items-start relative z-10">
        <div>
          <p className="text-gray-400 text-xs font-medium mb-1 uppercase tracking-wider">
            {title}
          </p>
          <h2 className="text-2xl font-bold text-gray-900">{value}</h2>
          <p className="text-green-500 text-xs mt-1 font-medium flex items-center gap-1">
            ↑ {trend}{" "}
            <span className="text-gray-400 font-normal">from last month</span>
          </p>
        </div>
        <div
          className={`${color} w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
