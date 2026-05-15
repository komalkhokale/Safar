"use client";

import React, { useState } from "react";

import CabStatCard from "@/components/admin/cabs/CabStatCard";
import CancellationBreakdownCard from "@/components/admin/cabs/CancellationBreakdownCard";
import RideAnalyticsChart from "@/components/admin/cabs/RideAnalyticsChart";
import TripStatusChart from "@/components/admin/cabs/TripStatusChart";
import LiveDriverMap from "@/components/admin/cabs/LiveDriverMap";
import RecentBookingsTable from "@/components/admin/cabs/RecentBookingsTable";
import {
  Car,
  PlaneTakeoff,
  MapPin,
  Map,
  Activity,
  CheckCircle,
  Users,
} from "lucide-react";

const cabStats = [
  {
    title: "Total Cab Booking",
    value: "1,248",
    change: 14,
    icon: Car,
    color: "blue" as const,
    description: "All bookings today",
  },
  {
    title: "Airport Booking",
    value: "420",
    change: 11,
    icon: PlaneTakeoff,
    color: "green" as const,
    description: "Airport transfers",
  },
  {
    title: "Outstation Booking",
    value: "188",
    change: 8,
    icon: MapPin,
    color: "purple" as const,
    description: "Inter-city trips",
  },
  {
    title: "Local Rental",
    value: "640",
    change: 10,
    icon: Map,
    color: "orange" as const,
    description: "Hourly rentals",
  },
  {
    title: "Driver On Trip",
    value: "182",
    change: 6,
    icon: Activity,
    color: "teal" as const,
    description: "Currently active",
  },
  {
    title: "Trip Completed",
    value: "1,042",
    change: 16,
    icon: CheckCircle,
    color: "green" as const,
    description: "Successfully finished",
  },
  {
    title: "Active Drivers",
    value: "328",
    change: 12,
    icon: Users,
    color: "indigo" as const,
    description: "Online & available",
  },
];

const cancellationData = {
  total: 62,
  change: -4,
  byDriver: 23,
  byCustomer: 39,
};

export default function CabsPage() {
  const [timeFilter, setTimeFilter] = useState("today");

  return (
    <div className="min-h-screen bg-[#f5f7fa] p-6">
      {/* ── Page Header ── */}
      <div className="mb-7 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Cab Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Cab booking analytics and trip management overview
          </p>
        </div>
        <select
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value)}
          className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      {/* ── Stat Cards Row 1 ── */}
      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cabStats.slice(0, 4).map((s) => (
          <CabStatCard key={s.title} {...s} />
        ))}
      </div>

      {/* ── Stat Cards Row 2 + Cancellation ── */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cabStats.slice(4).map((s) => (
          <CabStatCard key={s.title} {...s} />
        ))}
        <CancellationBreakdownCard data={cancellationData} />
      </div>

      {/* ── Analytics + Donut ── */}
      <div className="mb-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RideAnalyticsChart />
        </div>
        <TripStatusChart />
      </div>

      {/* ── Live Map (full width on its own row) ── */}
      <div className="mb-7">
        <LiveDriverMap />
      </div>

      {/* ── Recent Bookings Table (full width) ── */}
      <div>
        <RecentBookingsTable />
      </div>
    </div>
  );
}
