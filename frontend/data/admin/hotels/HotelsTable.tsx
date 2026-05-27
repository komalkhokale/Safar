"use client";

import {
  CalendarDays,
  BadgeCheck,
  Clock3,
  CircleDashed,
  CreditCard,
  Wallet,
} from "lucide-react";

export default function HotelsTable({ data }: any) {
  const getStatus = (status: string) => {
    switch (status) {
      case "Confirmed":
        return {
          color: "bg-green-50 text-green-600 border border-green-100",
          icon: <BadgeCheck size={14} />,
        };

      case "Pending":
        return {
          color: "bg-yellow-50 text-yellow-600 border border-yellow-100",
          icon: <Clock3 size={14} />,
        };

      default:
        return {
          color: "bg-blue-50 text-blue-600 border border-blue-100",
          icon: <CircleDashed size={14} />,
        };
    }
  };

  return (
    <div
      className="
      bg-white
      rounded-2xl
      border border-slate-200
      shadow-sm
      p-5
    "
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        {/* Left */}
        <div>
          <h2 className="text-[22px] font-bold text-slate-900 tracking-tight">
            Recent Hotel Bookings
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Latest hotel reservation activities
          </p>
        </div>

        {/* Button */}
        <button
          className="
          h-10 px-4
          rounded-xl
          bg-blue-50
          text-blue-600
          text-sm font-medium
          hover:bg-blue-100
          transition-all
        "
        >
          View All
        </button>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[950px]">
          {/* Head */}
          <thead>
            <tr className="border-b border-slate-100">
              <th className="w-[20%] text-left py-4 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                Guest
              </th>

              <th className="w-[15%] text-left py-4 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                Hotel
              </th>

              <th className="w-[14%] text-left py-4 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                Room
              </th>

              <th className="w-[14%] text-left py-4 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                Check In
              </th>

              <th className="w-[10%] text-left py-4 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                Nights
              </th>

              <th className="w-[16%] text-left py-4 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                Payment
              </th>

              <th className="w-[10%] text-left py-4 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                Amount
              </th>

              <th className="w-[12%] text-left py-4 text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                Status
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {data.map((booking: any, i: number) => {
              const status = getStatus(booking.status);

              return (
                <tr
                  key={i}
                  className="
                  border-b border-slate-100
                  hover:bg-slate-50
                  transition-all
                "
                >
                  {/* Guest */}
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      {/* Avatar */}
                      <div
                        className="
                        w-11 h-11
                        rounded-xl
                        bg-blue-50
                        text-blue-600
                        flex items-center justify-center
                        font-semibold text-sm
                      "
                      >
                        {booking.guest
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </div>

                      {/* Info */}
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {booking.guest}
                        </p>

                        <p className="text-xs text-slate-400 mt-1">
                          Premium Customer
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Hotel */}
                  <td className="py-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {booking.hotel}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        {booking.city}
                      </p>
                    </div>
                  </td>

                  {/* Room */}
                  <td className="py-4">
                    <p className="text-sm text-slate-700">{booking.room}</p>
                  </td>

                  {/* Check In */}
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={14} className="text-slate-400" />

                      <span className="text-sm text-slate-700">
                        {booking.checkIn}
                      </span>
                    </div>
                  </td>

                  {/* Nights */}
                  <td className="py-4">
                    <div
                      className="
                      inline-flex
                      items-center justify-center
                      px-3 py-1.5
                      rounded-xl
                      bg-slate-100
                      text-slate-700
                      text-sm font-medium
                    "
                    >
                      {booking.nights} Nights
                    </div>
                  </td>

                  {/* Payment */}
                  <td className="py-4">
                    <div
                      className={`
                      inline-flex items-center gap-2
                      px-3 py-1.5 rounded-xl
                      text-sm font-medium
                      ${
                        booking.payment === "Prepaid"
                          ? "bg-blue-50 text-blue-600 border border-blue-100"
                          : "bg-orange-50 text-orange-600 border border-orange-100"
                      }
                    `}
                    >
                      {booking.payment === "Prepaid" ? (
                        <CreditCard size={14} />
                      ) : (
                        <Wallet size={14} />
                      )}

                      {booking.payment}
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="py-4">
                    <p className="text-sm font-bold text-blue-600">
                      ₹{booking.amount.toLocaleString()}
                    </p>
                  </td>

                  {/* Status */}
                  <td className="py-4">
                    <div
                      className={`
                      inline-flex items-center gap-2
                      px-3 py-1.5 rounded-xl
                      text-sm font-medium
                      ${status.color}
                    `}
                    >
                      {status.icon}

                      {booking.status}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
