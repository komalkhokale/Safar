"use client";

import React from "react";

import { Search, CalendarDays, SlidersHorizontal } from "lucide-react";

interface TransactionFiltersProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;

  statusFilter: string;
  setStatusFilter: (value: string) => void;

  methodFilter: string;
  setMethodFilter: (value: string) => void;

  dateFilter: string;
  setDateFilter: (value: string) => void;
}

const TransactionFilters = ({
  searchTerm,
  setSearchTerm,

  statusFilter,
  setStatusFilter,

  methodFilter,
  setMethodFilter,

  dateFilter,
  setDateFilter,
}: TransactionFiltersProps) => {
  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <SlidersHorizontal size={20} className="text-blue-600" />

        <h2 className="text-lg font-bold text-gray-900">Transaction Filters</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Search */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            Search
          </label>

          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Transaction or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 rounded-2xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Status */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            Status
          </label>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full h-12 rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Status</option>

            <option value="Success">Success</option>

            <option value="Pending">Pending</option>

            <option value="Failed">Failed</option>
          </select>
        </div>

        {/* Payment Method */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            Payment Method
          </label>

          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            className="w-full h-12 rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Methods</option>

            <option value="UPI">UPI</option>

            <option value="Card">Card</option>

            <option value="Wallet">Wallet</option>

            <option value="PhonePe">PhonePe</option>

            <option value="Razorpay">Razorpay</option>
          </select>
        </div>

        {/* Date Filter */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            Date Range
          </label>

          <div className="relative">
            <CalendarDays
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full h-12 rounded-2xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
            >
              <option value="Today">Today</option>

              <option value="7 Days">Last 7 Days</option>

              <option value="30 Days">Last 30 Days</option>

              <option value="Year">This Year</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionFilters;
