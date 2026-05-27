"use client";
import { AlertTriangle } from "lucide-react";

const alerts = [
  {
    title: "Payment Gateway Error",
    desc: "Some payments may fail.",
    time: "5 min ago",
  },
  {
    title: "High Cancellation Rate",
    desc: "Flights cancellation increased (18%)",
    time: "15 min ago",
  },
  {
    title: "Low Hotel Availability",
    desc: "Low availability next 3 days",
    time: "1 hr ago",
  },
];

export default function Alerts() {
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold">System Alerts</h3>
        <span className="text-blue-500 text-sm cursor-pointer">View All</span>
      </div>

      {/* Alerts */}
      <div className="space-y-4">
        {alerts.map((a, i) => (
          <div
            key={i}
            className="flex items-start gap-3 p-4 rounded-xl bg-orange-50"
          >
            {/* Icon */}
            <div className="p-2 bg-orange-100 rounded-lg flex-shrink-0">
              <AlertTriangle className="text-orange-500" size={16} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <p className="text-sm font-semibold leading-tight">{a.title}</p>

                <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                  {a.time}
                </span>
              </div>

              <p className="text-xs text-gray-500 mt-1">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
