"use client";

import React from "react";

import {
  Receipt,
  CheckCircle,
  XCircle,
  Clock3,
  TrendingUp,
  Building2,
} from "lucide-react";

interface PaymentStatCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
}

const iconMap = {
  Receipt,
  CheckCircle,
  XCircle,
  Clock3,
  TrendingUp,
  Building2,
};

const PaymentStatCard = ({
  title,
  value,
  change,
  icon,
}: PaymentStatCardProps) => {
  const Icon = iconMap[icon as keyof typeof iconMap];

  return (
    <div className="bg-white border border-gray-200 rounded-xl py-2 px-4 shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>

          <h2 className="text-xl font-bold text-gray-900 mt-3">{value}</h2>

          <p
            className={`text-sm mt-3 font-semibold ${
              change.startsWith("+") ? "text-green-600" : "text-red-500"
            }`}
          >
            {change} this period
          </p>
        </div>

        <div className="w-12 h-12 rounded-md bg-blue-100 flex items-center justify-center">
          {Icon && <Icon className="text-blue-600" size={32} />}
        </div>
      </div>
    </div>
  );
};

export default PaymentStatCard;
