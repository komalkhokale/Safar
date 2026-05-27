"use client";

import { useState } from "react";
import { Search } from "lucide-react";

type Booking = {
  id: number; 
  user: string; 
  service: string;
  amount: string;
  status: "Confirmed" | "Pending" | "Cancelled";
};

const initialBookings: Booking[] = [
  {
    id: 1,
    user: "Rahul Sharma",
    service: "Hotel",
    amount: "₹6,499",
    status: "Confirmed",
  },
  {
    id: 2,
    user: "Priya Verma",
    service: "Cab",
    amount: "₹1,299",
    status: "Pending",
  },
  {
    id: 3,
    user: "Amit Singh",
    service: "Flight",
    amount: "₹4,599",
    status: "Cancelled",
  },
  {
    id: 4,
    user: "Neha Jain",
    service: "Hotel",
    amount: "₹8,999",
    status: "Confirmed",
  },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // FILTER + SEARCH
  const filtered = bookings.filter((b) => {
    const matchFilter = filter === "All" || b.status === filter;
    const matchSearch = b.user.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  // STATUS CHANGE
  const handleStatusChange = (id: number, status: Booking["status"]) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b)),
    );
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">Bookings</h1>
          <p className="text-sm text-gray-400">Manage all bookings</p>
        </div>
      </div>

      {/* FILTER + SEARCH */}
      <div className="flex justify-between items-center">
        {/* FILTER TABS */}
        <div className="flex gap-2">
          {["All", "Confirmed", "Pending", "Cancelled"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 text-sm rounded-full border
              ${
                filter === tab
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* SEARCH */}
        <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow-sm w-[260px]">
          <Search size={16} className="text-gray-400" />
          <input
            placeholder="Search bookings..."
            className="ml-2 outline-none text-sm w-full bg-transparent"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm p-4 space-y-2">
        {/* HEAD */}
        <div className="grid grid-cols-5 text-xs text-gray-400 px-4 py-2">
          <span>User</span>
          <span>Service</span>
          <span>Amount</span>
          <span>Status</span>
          <span className="text-right">Update</span>
        </div>

        {/* ROWS */}
        {filtered.map((b) => (
          <div
            key={b.id}
            className="grid grid-cols-5 items-center bg-gray-50 px-4 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            {/* USER */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-indigo-500 text-white rounded-full flex items-center justify-center text-xs font-semibold">
                {b.user[0]}
              </div>
              <p className="text-sm font-medium text-gray-800">{b.user}</p>
            </div>

            {/* SERVICE */}
            <p className="text-sm text-gray-600">{b.service}</p>

            {/* AMOUNT */}
            <p className="text-sm font-medium">{b.amount}</p>

            {/* STATUS BADGE */}
            <div>
              <span
                className={`px-3 py-1 text-xs rounded-full font-medium
                ${
                  b.status === "Confirmed"
                    ? "bg-green-100 text-green-600"
                    : b.status === "Pending"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-600"
                }`}
              >
                {b.status}
              </span>
            </div>

            {/* STATUS CONTROL */}
            <div className="flex justify-end">
              <select
                value={b.status}
                onChange={(e) =>
                  handleStatusChange(b.id, e.target.value as Booking["status"])
                }
                className="text-xs border px-2 py-1 rounded-md bg-white"
              >
                <option>Confirmed</option>
                <option>Pending</option>
                <option>Cancelled</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
