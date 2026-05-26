"use client";

import { useMemo, useState } from "react";

import Image from "next/image";

import {
  Plane,
  Hotel,
  Train,
  Car,
  Calendar,
  Download,
  RotateCcw,
  ChevronRight,
  Search,
  MapPin,
  Clock3,
} from "lucide-react";

const bookings = [
  {
    id: 1,
    type: "flight",
    title: "Mumbai → Dubai",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
    travelDate: "22 May 2026",
    bookingDate: "15 May 2026",
    price: 48999,
    status: "Completed",
    location: "Dubai",
    airline: "Emirates",
    ticket: "EK-203",
  },

  {
    id: 2,
    type: "hotel",
    title: "Taj Resort & Spa",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    travelDate: "12 Apr 2026",
    bookingDate: "03 Apr 2026",
    price: 22499,
    status: "Upcoming",
    location: "Goa",
    hotel: "Ocean View Room",
  },

  {
    id: 3,
    type: "train",
    title: "Delhi → Manali",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3",
    travelDate: "08 Mar 2026",
    bookingDate: "02 Mar 2026",
    price: 3299,
    status: "Cancelled",
    location: "Manali",
    train: "Rajdhani Express",
  },

  {
    id: 4,
    type: "cab",
    title: "Airport Pickup",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b",
    travelDate: "17 Feb 2026",
    bookingDate: "15 Feb 2026",
    price: 1499,
    status: "Completed",
    location: "Mumbai",
    cab: "SUV Premium",
  },

  {
    id: 5,
    type: "flight",
    title: "Bangalore → Singapore",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764ce7",
    travelDate: "30 Jun 2026",
    bookingDate: "11 Jun 2026",
    price: 63999,
    status: "Upcoming",
    location: "Singapore",
    airline: "Singapore Airlines",
    ticket: "SQ-421",
  },

  {
    id: 6,
    type: "hotel",
    title: "Le Meridian Phuket",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    travelDate: "11 Jan 2026",
    bookingDate: "02 Jan 2026",
    price: 31200,
    status: "Completed",
    location: "Thailand",
    hotel: "Luxury Suite",
  },
];

export default function BookingHistoryPage() {
  const [search, setSearch] = useState("");

  const [selectedType, setSelectedType] = useState("all");

  const [selectedStatus, setSelectedStatus] = useState("all");

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        booking.title.toLowerCase().includes(search.toLowerCase()) ||
        booking.location.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        selectedType === "all" || booking.type === selectedType;

      const matchesStatus =
        selectedStatus === "all" ||
        booking.status.toLowerCase() === selectedStatus;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [search, selectedType, selectedStatus]);

  return (
    <div className="min-h-screen bg-[#f4f7fb]">
      {/* HEADER */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* LEFT */}
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Booking History
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Track all your trips, hotels, flights & bookings
              </p>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* SEARCH */}
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 sm:w-[260px]"
                />
              </div>

              {/* TYPE */}
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 outline-none"
              >
                <option value="all">All Types</option>

                <option value="flight">Flights</option>

                <option value="hotel">Hotels</option>

                <option value="train">Trains</option>

                <option value="cab">Cabs</option>
              </select>

              {/* STATUS */}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 outline-none"
              >
                <option value="all">All Status</option>

                <option value="upcoming">Upcoming</option>

                <option value="completed">Completed</option>

                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        {/* GRID */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 2xl:grid-cols-3">
          {filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-lg"
            >
              {/* IMAGE */}
              <div className="relative h-[220px] overflow-hidden">
                <Image
                  src={booking.image}
                  alt={booking.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* TOP */}
                <div className="absolute left-4 right-4 top-4 flex items-start justify-between">
                  {/* TYPE */}
                  <div className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold capitalize text-slate-900 backdrop-blur">
                    {booking.type}
                  </div>

                  {/* ICON */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 backdrop-blur">
                    {booking.type === "flight" && (
                      <Plane size={20} className="text-blue-600" />
                    )}

                    {booking.type === "hotel" && (
                      <Hotel size={20} className="text-orange-500" />
                    )}

                    {booking.type === "train" && (
                      <Train size={20} className="text-violet-600" />
                    )}

                    {booking.type === "cab" && (
                      <Car size={20} className="text-cyan-600" />
                    )}
                  </div>
                </div>

                {/* BOTTOM */}
                <div className="absolute bottom-4 left-4 right-4">
                  {/* STATUS */}
                  <div
                    className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold
                    ${
                      booking.status === "Upcoming"
                        ? "bg-emerald-500 text-white"
                        : booking.status === "Completed"
                          ? "bg-blue-500 text-white"
                          : "bg-red-500 text-white"
                    }`}
                  >
                    {booking.status}
                  </div>

                  {/* TITLE */}
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
                    {booking.title}
                  </h2>

                  {/* META */}
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-white/90">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={14} />

                      {booking.location}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} />

                      {booking.travelDate}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Clock3 size={14} />

                      {booking.bookingDate}
                    </div>
                  </div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-5">
                {/* TOP */}
                <div className="flex items-start justify-between gap-5">
                  {/* LEFT */}
                  <div className="grid flex-1 grid-cols-2 gap-3">
                    {booking.airline && (
                      <InfoCard title="Airline" value={booking.airline} />
                    )}

                    {booking.ticket && (
                      <InfoCard title="Ticket" value={booking.ticket} />
                    )}

                    {booking.hotel && (
                      <InfoCard title="Room" value={booking.hotel} />
                    )}

                    {booking.train && (
                      <InfoCard title="Train" value={booking.train} />
                    )}

                    {booking.cab && (
                      <InfoCard title="Cab" value={booking.cab} />
                    )}
                  </div>

                  {/* PRICE */}
                  <div className="min-w-[120px] text-right">
                    <div className="text-3xl font-bold tracking-tight text-slate-900">
                      ₹{booking.price.toLocaleString("en-IN")}
                    </div>

                    <div className="mt-1 text-xs text-slate-400">
                      Total Paid
                    </div>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  {/* DETAILS */}
                  <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900">
                    View Details
                    <ChevronRight size={15} />
                  </button>

                  {/* BUTTONS */}
                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                      <Download size={15} />
                      Invoice
                    </button>

                    {booking.status === "Completed" && (
                      <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700">
                        <RotateCcw size={15} />
                        Rebook
                      </button>
                    )}

                    {booking.status === "Upcoming" && (
                      <button className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100">
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* EMPTY */}
          {filteredBookings.length === 0 && (
            <div className="col-span-full rounded-3xl bg-white p-16 text-center shadow-sm">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-100">
                <Plane size={38} className="text-slate-400" />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                No bookings found
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Try changing filters or search.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
      <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </div>

      <div className="mt-1 text-sm font-medium text-slate-800">{value}</div>
    </div>
  );
}
