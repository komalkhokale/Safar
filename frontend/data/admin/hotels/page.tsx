
"use client";

import { useState } from "react";
import {
  Building2,
  IndianRupee,
  Ban,
  RotateCcw,
  Clock3,
  CreditCard,
} from "lucide-react";

import HotelStatsCard from "@/components/admin/hotels/HotelStatsCard";
import OccupancyChart from "@/components/admin/hotels/OccupancyChart";
import CityBookingsChart from "@/components/admin/hotels/CityBookingsChart";
import TopSelling from "@/components/admin/hotels/TopSelling";
import PaymentRatio from "@/components/admin/hotels/PaymentRatio";
import RecentBookings from "@/components/admin/hotels/RecentBookings";

const periodStats = {
  today: {
    bookings: "820",
    bookingValue: "₹5,850",
    cancellation: "14",
    refund: "6",
    duration: "1.8 Days",
    prepaid: "72%",
  },
  week: {
    bookings: "6,420",
    bookingValue: "₹6,450",
    cancellation: "74",
    refund: "22",
    duration: "2.9 Days",
    prepaid: "69%",
  },
  month: {
    bookings: "18,450",
    bookingValue: "₹6,850",
    cancellation: "214",
    refund: "78",
    duration: "3.8 Days",
    prepaid: "68%",
  },
  year: {
    bookings: "92,000",
    bookingValue: "₹7,120",
    cancellation: "1,240",
    refund: "402",
    duration: "4.1 Days",
    prepaid: "74%",
  },
};

type FilterKey = keyof typeof periodStats;

const filters: { key: FilterKey; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "week", label: "This Week" },
  { key: "month", label: "This Month" },
  { key: "year", label: "This Year" },
];

export default function HotelsPage() {
  const [filter, setFilter] = useState<FilterKey>("month");
  const data = periodStats[filter];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900">
            Hotels Dashboard
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Booking analytics and partner performance overview
          </p>
        </div>

        {/* Period filter */}
        <div className="flex items-center gap-1 bg-white border border-slate-100 rounded-xl p-1 shadow-sm self-start sm:self-auto">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                filter === f.key
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-3">
        <HotelStatsCard
          title="Total Bookings"
          value={data.bookings}
          icon={<Building2 size={16} />}
          growth="+12%"
          color="blue"
        />
        <HotelStatsCard
          title="Avg Booking Value"
          value={data.bookingValue}
          icon={<IndianRupee size={16} />}
          growth="+8%"
          color="indigo"
        />
        <HotelStatsCard
          title="Cancellations"
          value={data.cancellation}
          icon={<Ban size={16} />}
          growth="-2%"
          color="red"
        />
        <HotelStatsCard
          title="Refund Pending"
          value={data.refund}
          icon={<RotateCcw size={16} />}
          growth="+5%"
          color="orange"
        />
        <HotelStatsCard
          title="Avg Duration"
          value={data.duration}
          icon={<Clock3 size={16} />}
          growth="+4%"
          color="cyan"
        />
        <HotelStatsCard
          title="Prepaid Ratio"
          value={data.prepaid}
          icon={<CreditCard size={16} />}
          growth="+9%"
          color="violet"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <OccupancyChart />
        </div>
        <div>
          <CityBookingsChart />
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <TopSelling />
        </div>
        <div>
          <PaymentRatio />
        </div>
      </div>

      {/* Table */}
      <RecentBookings />
    </div>
  );
}