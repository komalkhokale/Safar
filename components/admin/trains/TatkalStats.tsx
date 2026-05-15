"use client";

import { Zap, Clock3, CheckCircle2, Ban } from "lucide-react";

export default function TatkalStats() {
  const stats = [
    {
      title: "Tatkal Booking",
      value: "4,820",
      growth: "+18%",
      icon: <Zap size={18} />,
      bg: "bg-orange-50",
      text: "text-orange-600",
    },

    {
      title: "Waitlist Booking",
      value: "1,842",
      growth: "+9%",
      icon: <Clock3 size={18} />,
      bg: "bg-yellow-50",
      text: "text-yellow-600",
    },

    {
      title: "Confirmed Ticket",
      value: "18,420",
      growth: "+12%",
      icon: <CheckCircle2 size={18} />,
      bg: "bg-emerald-50",
      text: "text-emerald-600",
    },

    {
      title: "Cancellation Request",
      value: "482",
      growth: "-3%",
      icon: <Ban size={18} />,
      bg: "bg-red-50",
      text: "text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((item, i) => (
        <div
          key={i}
          className="
          bg-white
          rounded-2xl
          border border-slate-200
          py-2
          px-4
          shadow-sm
          hover:shadow-md
          transition-all
        "
        >
          {/* Top */}
          <div className="flex items-start justify-between">
            {/* Left */}
            <div>
              <p className="text-[13px] text-slate-500 font-medium">
                {item.title}
              </p>

              <h2 className="text-[26px] font-bold text-slate-900 mt-1">
                {item.value}
              </h2>
            </div>

            {/* Icon */}
            <div
              className={`
              w-11 h-11
              rounded-xl
              flex items-center justify-center
              ${item.bg}
              ${item.text}
            `}
            >
              {item.icon}
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-1">
            <span
              className={`
              text-[13px]
              font-semibold
              ${item.growth.includes("-") ? "text-red-600" : "text-emerald-600"}
            `}
            >
              {item.growth}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
