"use client";

import React from "react";
import { XCircle, TrendingDown, UserX, Car } from "lucide-react";

interface CancellationBreakdownProps {
  data: {
    total: number;
    change: number;
    byDriver: number;
    byCustomer: number;
  };
}

export default function CancellationBreakdownCard({
  data,
}: CancellationBreakdownProps) {
  const driverPct = Math.round((data.byDriver / data.total) * 100);
  const customerPct = Math.round((data.byCustomer / data.total) * 100);

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-50">
      {/* Red glow accent */}
      <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-red-100 opacity-20 blur-xl transition-opacity duration-300 group-hover:opacity-40" />

      <div className="relative">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Trip Cancelled
          </p>
          <div className="rounded-xl bg-red-50 p-2.5">
            <XCircle className="h-5 w-5 text-red-500" strokeWidth={1.8} />
          </div>
        </div>

        {/* Main value */}
        <div className="mb-2">
          <span className="text-3xl font-bold text-gray-900">{data.total}</span>
        </div>

        {/* Change badge */}
        <div className="mb-4 flex items-center gap-1 self-start rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600 w-fit">
          <TrendingDown className="h-3 w-3" />
          {data.change}%
        </div>

        {/* Progress Bar */}
        <div className="mb-3 overflow-hidden rounded-full bg-gray-100 h-2 flex">
          <div
            className="h-full rounded-l-full bg-orange-400 transition-all duration-700"
            style={{ width: `${driverPct}%` }}
          />
          <div
            className="h-full rounded-r-full bg-red-400 transition-all duration-700"
            style={{ width: `${customerPct}%` }}
          />
        </div>

        {/* Breakdown rows */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-orange-400" />
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <Car className="h-3 w-3" />
                <span>By Driver</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-800">
                {data.byDriver}
              </span>
              <span className="rounded-full bg-orange-50 px-1.5 py-0.5 text-[10px] font-medium text-orange-600">
                {driverPct}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-400" />
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <UserX className="h-3 w-3" />
                <span>By Customer</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-800">
                {data.byCustomer}
              </span>
              <span className="rounded-full bg-red-50 px-1.5 py-0.5 text-[10px] font-medium text-red-600">
                {customerPct}%
              </span>
            </div>
          </div>
        </div>

        {/* Live indicator */}
        <div className="mt-3 flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs text-gray-400">Updated Live</span>
        </div>
      </div>
    </div>
  );
}
