"use client";

import React from "react";

import PaymentStatCard from "./PaymentStatCard";

const dataMap = {
  Today: [
    {
      title: "Total Transactions",
      value: "12,580",
      change: "+2.5%",
      icon: "Receipt",
    },
    {
      title: "Successful Transactions",
      value: "11,240",
      change: "+4.2%",
      icon: "CheckCircle",
    },
    {
      title: "Failed Payments",
      value: "140",
      change: "-1.1%",
      icon: "XCircle",
    },
    {
      title: "Pending Settlement",
      value: "₹1,25,000",
      change: "+1.2%",
      icon: "Clock3",
    },
    {
      title: "Net Profit",
      value: "₹2,45,000",
      change: "+6.2%",
      icon: "TrendingUp",
    },
    {
      title: "Gateway Commission",
      value: "₹25,000",
      change: "+0.8%",
      icon: "Building2",
    },
  ],

  Weekly: [
    {
      title: "Total Transactions",
      value: "54,580",
      change: "+8.5%",
      icon: "Receipt",
    },
    {
      title: "Successful Transactions",
      value: "51,240",
      change: "+6.2%",
      icon: "CheckCircle",
    },
    {
      title: "Failed Payments",
      value: "540",
      change: "-2.1%",
      icon: "XCircle",
    },
    {
      title: "Pending Settlement",
      value: "₹2,25,000",
      change: "+3.2%",
      icon: "Clock3",
    },
    {
      title: "Net Profit",
      value: "₹5,45,000",
      change: "+10.2%",
      icon: "TrendingUp",
    },
    {
      title: "Gateway Commission",
      value: "₹55,000",
      change: "+1.8%",
      icon: "Building2",
    },
  ],

  Monthly: [
    {
      title: "Total Transactions",
      value: "1,24,580",
      change: "+12.5%",
      icon: "Receipt",
    },
    {
      title: "Successful Transactions",
      value: "1,18,240",
      change: "+10.2%",
      icon: "CheckCircle",
    },
    {
      title: "Failed Payments",
      value: "2,140",
      change: "-3.1%",
      icon: "XCircle",
    },
    {
      title: "Pending Settlement",
      value: "₹4,25,000",
      change: "+5.2%",
      icon: "Clock3",
    },
    {
      title: "Net Profit",
      value: "₹9,45,000",
      change: "+14.2%",
      icon: "TrendingUp",
    },
    {
      title: "Gateway Commission",
      value: "₹1,25,000",
      change: "+1.8%",
      icon: "Building2",
    },
  ],

  Yearly: [
    {
      title: "Total Transactions",
      value: "14,24,580",
      change: "+22.5%",
      icon: "Receipt",
    },
    {
      title: "Successful Transactions",
      value: "13,18,240",
      change: "+18.2%",
      icon: "CheckCircle",
    },
    {
      title: "Failed Payments",
      value: "12,140",
      change: "-5.1%",
      icon: "XCircle",
    },
    {
      title: "Pending Settlement",
      value: "₹14,25,000",
      change: "+7.2%",
      icon: "Clock3",
    },
    {
      title: "Net Profit",
      value: "₹49,45,000",
      change: "+24.2%",
      icon: "TrendingUp",
    },
    {
      title: "Gateway Commission",
      value: "₹5,25,000",
      change: "+4.8%",
      icon: "Building2",
    },
  ],
};

interface PaymentOverviewProps {
  activeFilter: keyof typeof dataMap;
}

const PaymentOverview = ({ activeFilter }: PaymentOverviewProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
      {dataMap[activeFilter].map((stat, index) => (
        <PaymentStatCard
          key={index}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          icon={stat.icon}
        />
      ))}
    </div>
  );
};

export default PaymentOverview;
