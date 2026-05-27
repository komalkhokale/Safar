"use client";

import React from "react";

interface PaymentFiltersProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

const filters = ["Today", "Weekly", "Monthly", "Yearly"];

const PaymentFilters = ({
  activeFilter,
  setActiveFilter,
}: PaymentFiltersProps) => {
  return (
    <div className="flex flex-wrap gap-3 mt-8">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
            activeFilter === filter
              ? "bg-blue-600 text-white shadow-md"
              : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default PaymentFilters;
