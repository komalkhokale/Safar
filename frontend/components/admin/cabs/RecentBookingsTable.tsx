"use client";

import React, { useState, useMemo } from "react";
import {
  PlaneTakeoff,
  MapPin,
  Map,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Search,
  ArrowUpDown,
  Eye,
  Phone,
  Ban,
  CheckCircle2,
  Clock3,
} from "lucide-react";

type BookingType = "airport" | "outstation" | "local";
type BookingStatus = "completed" | "on_trip" | "cancelled" | "scheduled";

interface Booking {
  id: string;
  customer: string;
  phone: string;
  driver: string;
  driverPhone: string;
  type: BookingType;
  pickup: string;
  drop: string;
  fare: number;
  status: BookingStatus;
  time: string;
  date: string;
  distance: string;
  cancelledBy?: "driver" | "customer";
}

const ALL_BOOKINGS: Booking[] = [
  {
    id: "CB-1042",
    customer: "Arjun Mehta",
    phone: "+91 98765 43210",
    driver: "Rajesh K.",
    driverPhone: "+91 91234 56789",
    type: "airport",
    pickup: "Andheri West",
    drop: "Mumbai Airport",
    fare: 580,
    status: "completed",
    time: "10:30 AM",
    date: "Today",
    distance: "14.2 km",
  },
  {
    id: "CB-1041",
    customer: "Sneha Patil",
    phone: "+91 87654 32109",
    driver: "Amit S.",
    driverPhone: "+91 92345 67890",
    type: "local",
    pickup: "Bandra",
    drop: "Powai",
    fare: 320,
    status: "on_trip",
    time: "11:15 AM",
    date: "Today",
    distance: "18.5 km",
  },
  {
    id: "CB-1040",
    customer: "Vikas Sharma",
    phone: "+91 76543 21098",
    driver: "Priya M.",
    driverPhone: "+91 93456 78901",
    type: "outstation",
    pickup: "Dadar",
    drop: "Pune",
    fare: 1850,
    status: "scheduled",
    time: "12:00 PM",
    date: "Today",
    distance: "148 km",
  },
  {
    id: "CB-1039",
    customer: "Pooja Nair",
    phone: "+91 65432 10987",
    driver: "—",
    driverPhone: "—",
    type: "local",
    pickup: "Thane",
    drop: "Mulund",
    fare: 210,
    status: "cancelled",
    time: "09:45 AM",
    date: "Today",
    distance: "8.1 km",
    cancelledBy: "customer",
  },
  {
    id: "CB-1038",
    customer: "Rahul Gupta",
    phone: "+91 54321 09876",
    driver: "Suresh T.",
    driverPhone: "+91 94567 89012",
    type: "airport",
    pickup: "Vile Parle",
    drop: "Mumbai Airport",
    fare: 450,
    status: "completed",
    time: "08:20 AM",
    date: "Today",
    distance: "9.8 km",
  },
  {
    id: "CB-1037",
    customer: "Deepika Rao",
    phone: "+91 43210 98765",
    driver: "Meera P.",
    driverPhone: "+91 95678 90123",
    type: "outstation",
    pickup: "Goregaon",
    drop: "Nashik",
    fare: 2200,
    status: "on_trip",
    time: "07:00 AM",
    date: "Today",
    distance: "165 km",
  },
  {
    id: "CB-1036",
    customer: "Karan Joshi",
    phone: "+91 32109 87654",
    driver: "Karan V.",
    driverPhone: "+91 96789 01234",
    type: "local",
    pickup: "Kurla",
    drop: "Lower Parel",
    fare: 280,
    status: "completed",
    time: "06:45 AM",
    date: "Today",
    distance: "12.3 km",
  },
  {
    id: "CB-1035",
    customer: "Nisha Verma",
    phone: "+91 21098 76543",
    driver: "—",
    driverPhone: "—",
    type: "airport",
    pickup: "Borivali",
    drop: "Mumbai Airport",
    fare: 620,
    status: "cancelled",
    time: "Yesterday",
    date: "Yesterday",
    distance: "32.5 km",
    cancelledBy: "driver",
  },
  {
    id: "CB-1034",
    customer: "Ramesh Iyer",
    phone: "+91 10987 65432",
    driver: "Rajesh K.",
    driverPhone: "+91 91234 56789",
    type: "outstation",
    pickup: "Worli",
    drop: "Lonavala",
    fare: 1500,
    status: "completed",
    time: "05:30 PM",
    date: "Yesterday",
    distance: "83 km",
  },
  {
    id: "CB-1033",
    customer: "Anjali Singh",
    phone: "+91 09876 54321",
    driver: "Amit S.",
    driverPhone: "+91 92345 67890",
    type: "local",
    pickup: "Malad",
    drop: "Andheri",
    fare: 180,
    status: "completed",
    time: "04:00 PM",
    date: "Yesterday",
    distance: "7.5 km",
  },
];

const TYPE_CONFIG = {
  airport: {
    icon: PlaneTakeoff,
    label: "Airport",
    color: "text-blue-600 bg-blue-50 border-blue-100",
  },
  outstation: {
    icon: MapPin,
    label: "Outstation",
    color: "text-violet-600 bg-violet-50 border-violet-100",
  },
  local: {
    icon: Map,
    label: "Local",
    color: "text-amber-600 bg-amber-50 border-amber-100",
  },
};

const STATUS_CONFIG = {
  completed: {
    label: "Completed",
    color: "text-emerald-700 bg-emerald-50 border-emerald-100",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
  },
  on_trip: {
    label: "On Trip",
    color: "text-blue-700 bg-blue-50 border-blue-100",
    icon: Clock3,
    iconColor: "text-blue-500",
  },
  cancelled: {
    label: "Cancelled",
    color: "text-red-700 bg-red-50 border-red-100",
    icon: Ban,
    iconColor: "text-red-500",
  },
  scheduled: {
    label: "Scheduled",
    color: "text-amber-700 bg-amber-50 border-amber-100",
    icon: Clock3,
    iconColor: "text-amber-500",
  },
};

const PAGE_SIZE = 7;

export default function RecentBookingsTable() {
  const [typeFilter, setTypeFilter] = useState<"all" | BookingType>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>(
    "all",
  );
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = useMemo(() => {
    let data = [...ALL_BOOKINGS];
    if (typeFilter !== "all") data = data.filter((b) => b.type === typeFilter);
    if (statusFilter !== "all")
      data = data.filter((b) => b.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (b) =>
          b.customer.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q) ||
          b.driver.toLowerCase().includes(q) ||
          b.pickup.toLowerCase().includes(q) ||
          b.drop.toLowerCase().includes(q),
      );
    }
    data.sort((a, b) =>
      sortDir === "desc" ? b.fare - a.fare : a.fare - b.fare,
    );
    return data;
  }, [typeFilter, statusFilter, search, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handlePageChange = (p: number) => {
    setPage(Math.max(1, Math.min(p, totalPages)));
    setExpandedRow(null);
  };

  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 overflow-hidden w-full">
      {/* ── Header ── */}
      <div className="px-6 pt-5 pb-4 border-b border-gray-100">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-gray-900">
              Recent Bookings
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              {filtered.length} bookings found
            </p>
          </div>
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ID, customer, driver…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-8 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent w-64 transition-all"
            />
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 items-center">
          {/* Type filter */}
          <div className="flex rounded-xl bg-gray-100 p-1 gap-0.5">
            {(["all", "airport", "outstation", "local"] as const).map((f) => (
              <button
                key={f}
                onClick={() => {
                  setTypeFilter(f);
                  setPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                  typeFilter === f
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {f === "all"
                  ? "All Types"
                  : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* Status filter */}
          <div className="flex rounded-xl bg-gray-100 p-1 gap-0.5">
            {(
              ["all", "completed", "on_trip", "cancelled", "scheduled"] as const
            ).map((f) => (
              <button
                key={f}
                onClick={() => {
                  setStatusFilter(f);
                  setPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                  statusFilter === f
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {f === "all" ? "All Status" : f.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[900px]">
          <thead>
            <tr className="bg-gray-50/70 border-b border-gray-100">
              <th className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-400 w-28">
                Booking ID
              </th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Customer
              </th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Driver
              </th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Type
              </th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Route
              </th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-400">
                <button
                  className="flex items-center gap-1 hover:text-gray-700 transition-colors"
                  onClick={() =>
                    setSortDir(sortDir === "desc" ? "asc" : "desc")
                  }
                >
                  Fare <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Status
              </th>
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-400">
                Time
              </th>
              <th className="px-4 py-3 w-10" />
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-6 py-16 text-center text-sm text-gray-400"
                >
                  No bookings match your filters.
                </td>
              </tr>
            )}
            {paginated.map((booking) => {
              const type = TYPE_CONFIG[booking.type];
              const status = STATUS_CONFIG[booking.status];
              const TypeIcon = type.icon;
              const StatusIcon = status.icon;
              const isExpanded = expandedRow === booking.id;

              return (
                <React.Fragment key={booking.id}>
                  <tr
                    className={`border-b border-gray-50 transition-colors cursor-pointer
                      ${isExpanded ? "bg-blue-50/40" : "hover:bg-gray-50/60"}`}
                    onClick={() =>
                      setExpandedRow(isExpanded ? null : booking.id)
                    }
                  >
                    {/* Booking ID */}
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-xs font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md">
                        {booking.id}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                          {booking.customer
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-gray-800 leading-tight">
                            {booking.customer}
                          </p>
                          <p className="text-[10px] text-gray-400">
                            {booking.phone}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Driver */}
                    <td className="px-4 py-3.5">
                      <p className="text-xs font-medium text-gray-700">
                        {booking.driver}
                      </p>
                      {booking.driverPhone !== "—" && (
                        <p className="text-[10px] text-gray-400">
                          {booking.driverPhone}
                        </p>
                      )}
                    </td>

                    {/* Type */}
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${type.color}`}
                      >
                        <TypeIcon className="h-3 w-3" />
                        {type.label}
                      </span>
                    </td>

                    {/* Route */}
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5 text-[11px] text-gray-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                          <span className="truncate max-w-[90px]">
                            {booking.pickup}
                          </span>
                        </div>
                        <div className="ml-[7px] border-l border-dashed border-gray-200 h-2" />
                        <div className="flex items-center gap-1.5 text-[11px] text-gray-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0" />
                          <span className="truncate max-w-[90px]">
                            {booking.drop}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Fare */}
                    <td className="px-4 py-3.5">
                      <span className="text-sm font-bold text-gray-900">
                        ₹{booking.fare.toLocaleString()}
                      </span>
                      <p className="text-[10px] text-gray-400">
                        {booking.distance}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${status.color}`}
                      >
                        <StatusIcon className={`h-3 w-3 ${status.iconColor}`} />
                        {status.label}
                      </span>
                      {booking.status === "cancelled" &&
                        booking.cancelledBy && (
                          <p className="text-[10px] text-gray-400 mt-0.5 ml-0.5">
                            by {booking.cancelledBy}
                          </p>
                        )}
                    </td>

                    {/* Time */}
                    <td className="px-4 py-3.5">
                      <p className="text-xs font-medium text-gray-700">
                        {booking.time}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {booking.date}
                      </p>
                    </td>

                    {/* Action */}
                    <td
                      className="px-4 py-3.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>

                  {/* Expanded detail row */}
                  {isExpanded && (
                    <tr className="bg-blue-50/30 border-b border-blue-100">
                      <td colSpan={9} className="px-5 py-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="bg-white rounded-xl p-3 ring-1 ring-gray-100">
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
                              Customer Contact
                            </p>
                            <div className="flex items-center gap-2">
                              <Phone className="h-3.5 w-3.5 text-blue-500" />
                              <span className="text-xs font-semibold text-gray-800">
                                {booking.phone}
                              </span>
                            </div>
                          </div>
                          <div className="bg-white rounded-xl p-3 ring-1 ring-gray-100">
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
                              Driver Contact
                            </p>
                            <div className="flex items-center gap-2">
                              <Phone className="h-3.5 w-3.5 text-emerald-500" />
                              <span className="text-xs font-semibold text-gray-800">
                                {booking.driverPhone}
                              </span>
                            </div>
                          </div>
                          <div className="bg-white rounded-xl p-3 ring-1 ring-gray-100">
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
                              Distance
                            </p>
                            <span className="text-sm font-bold text-gray-900">
                              {booking.distance}
                            </span>
                          </div>
                          <div className="bg-white rounded-xl p-3 ring-1 ring-gray-100">
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
                              Trip Type
                            </p>
                            <span className="text-xs font-bold text-gray-800 capitalize">
                              {booking.type}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <button className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors">
                            <Eye className="h-3.5 w-3.5" /> View Details
                          </button>
                          {booking.status === "on_trip" && (
                            <button className="flex items-center gap-1.5 rounded-lg bg-red-50 border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors">
                              <Ban className="h-3.5 w-3.5" /> Cancel Trip
                            </button>
                          )}
                          {booking.driver !== "—" && (
                            <button className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-200 transition-colors">
                              <Phone className="h-3.5 w-3.5" /> Call Driver
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-6 py-4">
        <div className="text-xs text-gray-400">
          Showing{" "}
          <span className="font-semibold text-gray-700">
            {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–
            {Math.min(page * PAGE_SIZE, filtered.length)}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-700">{filtered.length}</span>{" "}
          bookings
          {search && ` · filtered from ${ALL_BOOKINGS.length} total`}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => handlePageChange(p)}
              className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold transition-all ${
                p === page
                  ? "bg-gray-900 text-white shadow-sm"
                  : "border border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
