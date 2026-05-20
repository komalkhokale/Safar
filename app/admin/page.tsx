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
import { useState } from "react";
export default function Dashboard() {
   const [fromDate, setFromDate] = useState("2024-05-23");
  const [toDate, setToDate] = useState("2024-05-29");
  const [showPicker, setShowPicker] = useState(false);

  const formatDisplay = (date: string) => {
    if (!date) return "Select";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">
            Welcome back, Admin. Here’s what’s happening today.
          </p>
        </div>

        <div className="relative">
        <button
          onClick={() => setShowPicker(!showPicker)}
          className="border border-gray-200 px-4 py-2 rounded-lg text-sm bg-white shadow-sm flex items-center gap-2 hover:bg-gray-50 transition"
        >
          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {formatDisplay(fromDate)} — {formatDisplay(toDate)}
        </button>

        {showPicker && (
          <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg p-4 z-50 w-72">
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">From</label>
                <input
                  type="date"
                  value={fromDate}
                  max={toDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">To</label>
                <input
                  type="date"
                  value={toDate}
                  min={fromDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                onClick={() => setShowPicker(false)}
                className="w-full bg-blue-600 text-white text-sm py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Apply
              </button>
            </div>
          </div>
        )}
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

    
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       
        <div className="bg-white px-6 py-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] lg:col-span-2">
          
          <BarChart />
        </div>

       
        <div className="bg-white px-6 py-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <h3 className="text-[15px] font-semibold text-gray-800 mb-3">
            Bookings by Service
          </h3>
          <PieChart />
        </div>
      </div>

     
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
        <div className="lg:col-span-2 bg-white px-6 py-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <Alerts />
        </div>

     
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

     
      <div className="bg-white px-6 py-5 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
        <Table />
      </div>

      
      <TopRoutes />
    </div>
  );
}

function SummaryItem({ label, value }: any) {
  return (
    <div className="flex justify-between items-center border-b border-gray-100 pb-2 last:border-none">
      <span className="text-[13px] text-gray-500">{label}</span>
      <span className="text-[14px] font-semibold text-gray-900">{value}</span>
    </div>
  );
}
