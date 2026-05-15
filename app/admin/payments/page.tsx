"use client";

import React, { useState } from "react";

import PaymentHeader from "@/components/admin/payments/PaymentHeader";
import PaymentOverview from "@/components/admin/payments/PaymentOverview";

import DailyRevenueChart from "@/components/admin/payments/DailyRevenueChart";
import PaymentMethodsPieChart from "@/components/admin/payments/PaymentMethodsPieChart";
import RefundRevenueChart from "@/components/admin/payments/RefundRevenueChart";
import ProfitMarginChart from "@/components/admin/payments/ProfitMarginChart";

import RecentTransactionsTable from "@/components/admin/payments/RecentTransactionsTable";
import SettlementStatusCard from "@/components/admin/payments/SettlementStatusCard";
import PaymentGatewayTable from "@/components/admin/payments/PaymentGatewayTable";

import TransactionFilters from "@/components/admin/payments/TransactionFilters";

import RevenueGoalCard from "@/components/admin/payments/RevenueGoalCard";

const PaymentsPage = () => {
  const [activeFilter, setActiveFilter] = useState("Today");

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [methodFilter, setMethodFilter] = useState("All");

  const [dateFilter, setDateFilter] = useState("Today");

  return (
    <div className="min-h-screen bg-[#F5F7FB]">
      <div className="max-w-[1600px] mx-auto px-5 py-6">
        {/* Header */}
        <PaymentHeader activeFilter={activeFilter} />

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mt-8">
          {["Today", "Weekly", "Monthly", "Yearly"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 h-11 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Transaction Filters */}
        <div className="mt-6">
          <TransactionFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            methodFilter={methodFilter}
            setMethodFilter={setMethodFilter}
            dateFilter={dateFilter}
            setDateFilter={setDateFilter}
          />
        </div>

        {/* Revenue Goal */}
        <div className="mt-6">
          <RevenueGoalCard />
        </div>

        {/* Stats Cards */}
        <div className="mt-6">
          <PaymentOverview activeFilter={activeFilter} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">
          <DailyRevenueChart />

          <PaymentMethodsPieChart />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">
          <RefundRevenueChart />

          <ProfitMarginChart />
        </div>

        {/* Transactions + Settlement */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-6">
          <div className="xl:col-span-2">
            <RecentTransactionsTable />
          </div>

          <SettlementStatusCard />
        </div>

        {/* Gateway Analytics */}
        <div className="mt-6 pb-6">
          <PaymentGatewayTable />
        </div>
      </div>
    </div>
  );
};

export default PaymentsPage;
