"use client";

import { Ticket, Train } from "lucide-react";

import { recentTrainBookings } from "@/data/admin/TrainData";

export default function TrainBookingsTable() {
  return (
    <div
      className="
      bg-white
      rounded-[30px]
      border border-slate-200
      shadow-sm
      overflow-hidden
    "
    >
      {/* Header */}
      <div className="flex items-start justify-between p-6 border-b border-slate-100">
        {/* Left */}
        <div>
          <h2 className="text-[28px] font-bold text-slate-900">
            Recent Train Bookings
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            Latest train reservation activities
          </p>
        </div>

        {/* Button */}
        <button
          className="
          px-5 h-11
          rounded-2xl
          bg-blue-50
          text-blue-600
          text-sm font-semibold
          hover:bg-blue-100
          transition-all
        "
        >
          View All
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px]">
          {/* Head */}
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Passenger
              </th>

              <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Train
              </th>

              <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Route
              </th>

              <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Seat
              </th>

              <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Amount
              </th>

              <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Status
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {recentTrainBookings.map((booking: any, i: number) => (
              <tr
                key={i}
                className="
                border-b border-slate-100
                hover:bg-slate-50/70
                transition-all
              "
              >
                {/* Passenger */}
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div
                      className="
                      w-11 h-11
                      rounded-2xl
                      bg-blue-100
                      text-blue-700
                      flex items-center justify-center
                      font-bold text-sm
                    "
                    >
                      {booking.user
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </div>

                    {/* Info */}
                    <div>
                      <h4 className="text-[15px] font-semibold text-slate-900">
                        {booking.user}
                      </h4>

                      <p className="text-sm text-slate-500 mt-1">Passenger</p>
                    </div>
                  </div>
                </td>

                {/* Train */}
                <td className="px-4 py-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="
                      w-10 h-10
                      rounded-xl
                      bg-blue-50
                      text-blue-600
                      flex items-center justify-center
                    "
                    >
                      <Train size={16} />
                    </div>

                    <div>
                      <h4 className="text-[15px] font-semibold text-slate-900">
                        {booking.train}
                      </h4>
                    </div>
                  </div>
                </td>

                {/* Route */}
                <td className="px-4 py-5 text-[14px] text-slate-700">
                  {booking.route}
                </td>

                {/* Seat */}
                <td className="px-4 py-5">
                  <div
                    className="
                    inline-flex
                    items-center gap-2
                    px-4 py-2
                    rounded-xl
                    bg-slate-100
                    text-sm font-semibold
                    text-slate-700
                  "
                  >
                    <Ticket size={14} />

                    {booking.seat}
                  </div>
                </td>

                {/* Amount */}
                <td className="px-4 py-5">
                  <span className="text-[17px] font-bold text-blue-600">
                    ₹{booking.amount}
                  </span>
                </td>

                {/* Status */}
                <td className="px-4 py-5">
                  <div
                    className={`
                    inline-flex
                    items-center
                    px-4 py-2
                    rounded-xl
                    text-sm font-semibold
                    ${
                      booking.status === "Confirmed"
                        ? "bg-emerald-50 text-emerald-600"
                        : booking.status === "Waiting"
                          ? "bg-yellow-50 text-yellow-600"
                          : "bg-red-50 text-red-600"
                    }
                  `}
                  >
                    {booking.status}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
