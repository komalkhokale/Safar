// "use client";

// import { CalendarDays, CreditCard } from "lucide-react";

// import { recentHotelBookings } from "@/data/admin/HotelData";

// export default function RecentBookings() {
//   return (
//     <div
//       className="
//       bg-white
//       rounded-[30px]
//       border border-slate-200
//       shadow-sm
//       overflow-hidden
//     "
//     >
//       {/* Header */}
//       <div className="flex items-start justify-between p-6 border-b border-slate-100">
//         {/* Left */}
//         <div>
//           <h2 className="text-[28px] font-bold text-slate-900">
//             Recent Hotel Bookings
//           </h2>

//           <p className="text-sm text-slate-500 mt-2">
//             Latest reservation activities
//           </p>
//         </div>

//         {/* Button */}
//         <button
//           className="
//           px-5 h-11
//           rounded-2xl
//           bg-blue-50
//           text-blue-600
//           text-sm font-semibold
//           hover:bg-blue-100
//           transition-all
//         "
//         >
//           View All
//         </button>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[1000px]">
//           {/* Head */}
//           <thead>
//             <tr className="border-b border-slate-100">
//               <th className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
//                 Guest
//               </th>

//               <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
//                 Hotel
//               </th>

//               <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
//                 Room
//               </th>

//               <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
//                 Check In
//               </th>

//               <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
//                 Nights
//               </th>

//               <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
//                 Payment
//               </th>

//               <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
//                 Amount
//               </th>

//               <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
//                 Status
//               </th>
//             </tr>
//           </thead>

//           {/* Body */}
//           <tbody>
//             {recentHotelBookings.map((booking: any, i: number) => (
//               <tr
//                 key={i}
//                 className="
//                 border-b border-slate-100
//                 hover:bg-slate-50/70
//                 transition-all
//               "
//               >
//                 {/* Guest */}
//                 <td className="px-6 py-5">
//                   <div className="flex items-center gap-4">
//                     {/* Avatar */}
//                     <div
//                       className="
//                       w-12 h-12
//                       rounded-2xl
//                       bg-blue-100
//                       text-blue-700
//                       flex items-center justify-center
//                       font-bold
//                     "
//                     >
//                       {booking.user
//                         .split(" ")
//                         .map((n: string) => n[0])
//                         .join("")}
//                     </div>

//                     {/* Info */}
//                     <div>
//                       <h4 className="text-[15px] font-semibold text-slate-900">
//                         {booking.user}
//                       </h4>

//                       <p className="text-sm text-slate-500 mt-1">
//                         Premium Customer
//                       </p>
//                     </div>
//                   </div>
//                 </td>

//                 {/* Hotel */}
//                 <td className="px-4 py-5">
//                   <div>
//                     <h4 className="text-[15px] font-semibold text-slate-900">
//                       {booking.hotel}
//                     </h4>

//                     <p className="text-sm text-slate-500 mt-1">
//                       {booking.city}
//                     </p>
//                   </div>
//                 </td>

//                 {/* Room */}
//                 <td className="px-4 py-5 text-[15px] text-slate-700">
//                   {booking.room}
//                 </td>

//                 {/* Check In */}
//                 <td className="px-4 py-5">
//                   <div className="flex items-center gap-2 text-slate-700">
//                     <CalendarDays size={16} className="text-slate-400" />

//                     <span className="text-[15px]">{booking.checkIn}</span>
//                   </div>
//                 </td>

//                 {/* Nights */}
//                 <td className="px-4 py-5">
//                   <div
//                     className="
//                     inline-flex
//                     items-center
//                     px-4 py-2
//                     rounded-xl
//                     bg-slate-100
//                     text-sm font-semibold
//                     text-slate-700
//                   "
//                   >
//                     {booking.nights}
//                   </div>
//                 </td>

//                 {/* Payment */}
//                 <td className="px-4 py-5">
//                   <div
//                     className={`
//                     inline-flex
//                     items-center gap-2
//                     px-4 py-2
//                     rounded-xl
//                     text-sm font-semibold
//                     ${
//                       booking.payment === "Prepaid"
//                         ? "bg-blue-50 text-blue-600"
//                         : "bg-orange-50 text-orange-600"
//                     }
//                   `}
//                   >
//                     <CreditCard size={15} />

//                     {booking.payment}
//                   </div>
//                 </td>

//                 {/* Amount */}
//                 <td className="px-4 py-5">
//                   <span className="text-[17px] font-bold text-blue-600">
//                     ₹{booking.amount}
//                   </span>
//                 </td>

//                 {/* Status */}
//                 <td className="px-4 py-5">
//                   <div
//                     className={`
//                     inline-flex
//                     items-center
//                     px-4 py-2
//                     rounded-xl
//                     text-sm font-semibold
//                     ${
//                       booking.status === "Confirmed"
//                         ? "bg-emerald-50 text-emerald-600"
//                         : booking.status === "Pending"
//                           ? "bg-yellow-50 text-yellow-600"
//                           : "bg-blue-50 text-blue-600"
//                     }
//                   `}
//                   >
//                     {booking.status}
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import {
  CalendarDays,
  BadgeCheck,
  Clock3,
  CircleDashed,
  CreditCard,
  Wallet,
  ArrowUpRight,
  Search,
} from "lucide-react";
import { recentHotelBookings } from "@/data/admin/HotelData";

type Booking = (typeof recentHotelBookings)[number];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { cls: string; icon: React.ReactNode }> = {
    Confirmed: {
      cls: "bg-emerald-50 text-emerald-600 border border-emerald-100",
      icon: <BadgeCheck size={11} />,
    },
    Pending: {
      cls: "bg-amber-50 text-amber-600 border border-amber-100",
      icon: <Clock3 size={11} />,
    },
    Completed: {
      cls: "bg-blue-50 text-blue-600 border border-blue-100",
      icon: <CircleDashed size={11} />,
    },
  };
  const s = map[status] ?? map["Completed"];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium ${s.cls}`}
    >
      {s.icon}
      {status}
    </span>
  );
}

function PaymentBadge({ payment }: { payment: string }) {
  const isPrepaid = payment === "Prepaid";
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium ${
        isPrepaid
          ? "bg-blue-50 text-blue-600 border border-blue-100"
          : "bg-orange-50 text-orange-600 border border-orange-100"
      }`}
    >
      {isPrepaid ? <CreditCard size={11} /> : <Wallet size={11} />}
      {payment}
    </span>
  );
}

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
  return (
    <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
      {initials}
    </div>
  );
}

export default function RecentBookings() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const statuses = ["All", "Confirmed", "Pending", "Completed"];

  const filtered = recentHotelBookings.filter((b) => {
    const matchSearch =
      b.guest.toLowerCase().includes(search.toLowerCase()) ||
      b.hotel.toLowerCase().includes(search.toLowerCase()) ||
      b.city.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-50">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Recent Bookings
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Latest reservation activities
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search
              size={12}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 pl-7 pr-3 text-xs rounded-xl border border-slate-100 bg-slate-50 text-slate-700 placeholder-slate-400 outline-none focus:border-blue-200 focus:bg-white transition-all w-40"
            />
          </div>
          {/* Status filter */}
          <div className="flex items-center gap-1 bg-slate-50 border border-slate-100 rounded-xl p-1">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  statusFilter === s
                    ? "bg-white text-slate-800 shadow-sm border border-slate-100"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1 h-8 px-3 rounded-xl bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors">
            View all <ArrowUpRight size={11} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-50">
              {[
                "Guest",
                "Hotel",
                "Room",
                "Check In",
                "Nights",
                "Payment",
                "Amount",
                "Status",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-slate-400 font-semibold first:pl-5 last:pr-5"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-8 text-center text-sm text-slate-400"
                >
                  No bookings found
                </td>
              </tr>
            ) : (
              filtered.map((booking, i) => (
                <tr
                  key={i}
                  className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors"
                >
                  {/* Guest */}
                  <td className="pl-5 pr-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={booking.guest} />
                      <div>
                        <p className="text-xs font-semibold text-slate-800">
                          {booking.guest}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Premium Customer
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Hotel */}
                  <td className="px-4 py-3">
                    <p className="text-xs font-semibold text-slate-800">
                      {booking.hotel}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {booking.city}
                    </p>
                  </td>

                  {/* Room */}
                  <td className="px-4 py-3">
                    <p className="text-xs text-slate-600">{booking.room}</p>
                  </td>

                  {/* Check In */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <CalendarDays
                        size={11}
                        className="text-slate-400 flex-shrink-0"
                      />
                      <span className="text-xs text-slate-600">
                        {booking.checkIn}
                      </span>
                    </div>
                  </td>

                  {/* Nights */}
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-lg bg-slate-50 border border-slate-100 text-[11px] font-medium text-slate-600">
                      {booking.nights}N
                    </span>
                  </td>

                  {/* Payment */}
                  <td className="px-4 py-3">
                    <PaymentBadge payment={booking.payment} />
                  </td>

                  {/* Amount */}
                  <td className="px-4 py-3">
                    <p className="text-xs font-bold text-blue-600">
                      ₹{booking.amount.toLocaleString()}
                    </p>
                  </td>

                  {/* Status */}
                  <td className="px-4 pr-5 py-3">
                    <StatusBadge status={booking.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-slate-50 flex items-center justify-between">
        <p className="text-[11px] text-slate-400">
          Showing {filtered.length} of {recentHotelBookings.length} bookings
        </p>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              className={`w-6 h-6 rounded-lg text-[11px] font-medium transition-all ${
                p === 1
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}