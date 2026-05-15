"use client";

import {
  Users,
  Briefcase,
  DollarSign,
  Clock,
  XCircle,
  Calendar,
} from "lucide-react";

import StatCard from "@/components/admin/StatCard";
import BarChart from "@/components/admin/BarChart";
import PieChart from "@/components/admin/PieChart";
import Table from "@/components/admin/Table";
import Alerts from "@/components/admin/Alerts";
import TopRoutes from "@/components/admin/TopRoutes";

export default function Dashboard() {
  return (
    <div className="space-y-8 max-w-[1320px] mx-auto px-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">
            Welcome back, Admin. Here’s what’s happening today.
          </p>
        </div>

        <div className="border border-gray-200 px-4 py-2 rounded-lg text-sm bg-white shadow-sm">
          23 May - 29 May 2024
        </div>
      </div>

      {/* Stats → 3 + 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard
          title="Total Users"
          value="12,845"
          change="+12.5%"
          positive
          icon={<Users />}
          color="bg-blue-100"
        />
        <StatCard
          title="Total Bookings"
          value="8,750"
          change="+8.3%"
          positive
          icon={<Briefcase />}
          color="bg-indigo-100"
        />
        <StatCard
          title="Total Revenue"
          value="₹58,45,230"
          change="+15.7%"
          positive
          icon={<DollarSign />}
          color="bg-green-100"
        />
        <StatCard
          title="Pending Bookings"
          value="234"
          change="+5.2%"
          positive
          icon={<Clock />}
          color="bg-yellow-100"
        />
        <StatCard
          title="Cancelled Bookings"
          value="156"
          change="-2.1%"
          icon={<XCircle />}
          color="bg-red-100"
        />
        <StatCard
          title="Today's Bookings"
          value="312"
          change="+11.3%"
          positive
          icon={<Calendar />}
          color="bg-purple-100"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line */}
        <div className="bg-white px-6 py-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] lg:col-span-2">
          
          <BarChart />
        </div>

        {/* Pie */}
        <div className="bg-white px-6 py-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <h3 className="text-[15px] font-semibold text-gray-800 mb-3">
            Bookings by Service
          </h3>
          <PieChart />
        </div>
      </div>

      {/* Alerts + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts */}
        <div className="lg:col-span-2 bg-white px-6 py-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <Alerts />
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-br from-white to-gray-50 px-6 py-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100">
          <h3 className="text-[15px] font-semibold text-gray-800 mb-4">
            Today&apos;s Summary
          </h3>

          <div className="space-y-4">
            <SummaryItem label="Bookings" value="312" />
            <SummaryItem label="Revenue" value="₹12,45,230" />
            <SummaryItem label="New Users" value="156" />
            <SummaryItem label="Successful Payments" value="289" />
            <SummaryItem label="Refunds" value="8" />
          </div>

          <div className="mt-6 text-blue-600 text-sm cursor-pointer hover:underline">
            View detailed summary →
          </div>
        </div>
      </div>

      {/* Recent Bookings FULL WIDTH */}
      <div className="bg-white px-6 py-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
        <Table />
      </div>

      {/* Top Routes */}
      <TopRoutes />
    </div>
  );
}

/* Summary Item */
function SummaryItem({ label, value }: any) {
  return (
    <div className="flex justify-between items-center border-b border-gray-100 pb-2 last:border-none">
      <span className="text-[13px] text-gray-500">{label}</span>
      <span className="text-[14px] font-semibold text-gray-900">{value}</span>
    </div>
  );
}
