"use client";

import { Plane, Hotel, Car, Train, ArrowRight } from "lucide-react";

const bookings = [
  {
    name: "Rahul Sharma",
    type: "Flight",
    route: "DEL → BOM",
    time: "29 May 2024, 10:30 AM",
    amount: "₹6,420",
    status: "Confirmed",
    icon: <Plane className="text-blue-600" size={18} />,
    bg: "bg-blue-50",
  },
  {
    name: "Priya Patel",
    type: "Hotel",
    route: "Taj Palace, Mumbai",
    time: "29 May 2024, 09:15 AM",
    amount: "₹8,500",
    status: "Confirmed",
    icon: <Hotel className="text-purple-600" size={18} />,
    bg: "bg-purple-50",
  },
  {
    name: "Amit Kumar",
    type: "Cab",
    route: "Bangalore Airport",
    time: "29 May 2024, 08:40 AM",
    amount: "₹1,250",
    status: "Completed",
    icon: <Car className="text-orange-600" size={18} />,
    bg: "bg-orange-50",
  },
  {
    name: "Neha Singh",
    type: "Train",
    route: "NDLS → BCT",
    time: "29 May 2024, 08:10 AM",
    amount: "₹2,980",
    status: "Pending",
    icon: <Train className="text-green-600" size={18} />,
    bg: "bg-green-50",
  },
];

export default function BookingTable() {
  return (
    <div className="bg-white rounded-[28px] p-6 shadow-sm border border-gray-200">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Recent Bookings</h3>

          <p className="text-sm text-gray-500 mt-1">
            Latest travel activities from users
          </p>
        </div>

        <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-all flex items-center gap-1">
          View All
          <ArrowRight size={15} />
        </button>
      </div>

      {/* Booking Cards */}
      <div className="space-y-4">
        {bookings.map((b, i) => (
          <div
            key={i}
            className="group flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-md hover:-translate-y-[2px] transition-all duration-300 bg-gradient-to-r from-white to-gray-50"
          >
            {/* Left Section */}
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center ${b.bg} shadow-sm`}
              >
                {b.icon}
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-[15px] font-semibold text-gray-900">
                    {b.name}
                  </h4>

                  <span className="text-[11px] px-2 py-[3px] rounded-full bg-gray-100 text-gray-500">
                    {b.type}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mt-1">{b.route}</p>

                <p className="text-xs text-gray-400 mt-1">{b.time}</p>
              </div>
            </div>

            {/* Right Section */}
            <div className="text-right">
              <h4 className="text-lg font-bold text-gray-900">{b.amount}</h4>

              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mt-2
                  ${
                    b.status === "Confirmed"
                      ? "bg-green-100 text-green-700"
                      : b.status === "Completed"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                  }
                `}
              >
                {b.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
