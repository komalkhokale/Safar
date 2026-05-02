"use client";

import { useState, useRef, useEffect } from "react";
import { Calendar, MapPin, Users, Info, Plane, Hotel, Train, Car, ChevronDown } from "lucide-react";
import BoardingPass from "@/components/flight/BoardingPass";
// ─── Types ────────────────────────────────────────────────────────────────────

type StatusType = "upcoming" | "completed" | "cancelled";
type BookingType = "hotel" | "flight" | "train" | "cab";

interface Booking {
  id: string;
  type: BookingType;
  status: StatusType;
  title: string;
  sub: string;
  date: string;
  detail: string;
  extra: string;
  amount: string;
}

const BOOKINGS: Booking[] = [
  {
    id: "MUM2024001",
    type: "hotel",
    status: "upcoming",
    title: "Mumbai to Goa",
    sub: "Beach Resort, North Goa",
    date: "25 Dec – 28 Dec 2024",
    detail: "2 Adults · 3 Nights",
    extra: "Deluxe Sea View Room",
    amount: "₹15,000",
  },
  {
    id: "DEL2024002",
    type: "flight",
    status: "upcoming",
    title: "Delhi → Mumbai",
    sub: "IndiGo 6E-204",
    date: "30 Dec 2024 · 06:15 AM",
    detail: "1 Adult · Economy",
    extra: "Terminal 3, Gate B22",
    amount: "₹4,500",
  },
  {
    id: "MUM2024003",
    type: "train",
    status: "upcoming",
    title: "Mumbai → Pune",
    sub: "Deccan Queen Express",
    date: "2 Jan 2025 · 07:15 AM",
    detail: "2 Adults · Sleeper",
    extra: "Coach B4 · Seat 32, 33",
    amount: "₹980",
  },
  {
    id: "BLR2024004",
    type: "cab",
    status: "upcoming",
    title: "Airport → Hotel",
    sub: "Bengaluru Airport to MG Road",
    date: "5 Jan 2025 · 02:30 PM",
    detail: "1 Person · Sedan",
    extra: "OLA Prime · AC",
    amount: "₹650",
  },
  {
    id: "MUM2023010",
    type: "hotel",
    status: "completed",
    title: "Mumbai Stay",
    sub: "Hotel Taj Mahal Palace",
    date: "10 Nov – 12 Nov 2023",
    detail: "2 Adults · 2 Nights",
    extra: "Superior Room",
    amount: "₹22,000",
  },
  {
    id: "GOA2023011",
    type: "flight",
    status: "completed",
    title: "Goa → Mumbai",
    sub: "Air India AI-853",
    date: "15 Nov 2023 · 11:45 AM",
    detail: "2 Adults · Economy",
    extra: "Terminal 1, Gate 8",
    amount: "₹7,200",
  },
  {
    id: "MUM2023015",
    type: "train",
    status: "cancelled",
    title: "Mumbai → Surat",
    sub: "Shatabdi Express",
    date: "20 Oct 2023",
    detail: "1 Adult · Chair Car",
    extra: "Refund processed",
    amount: "₹1,100",
  },
  {
    id: "DEL2023016",
    type: "cab",
    status: "cancelled",
    title: "Connaught Place → IGI",
    sub: "Delhi City to Airport",
    date: "18 Oct 2023",
    detail: "1 Person · Hatchback",
    extra: "Cancelled by user",
    amount: "₹480",
  },
];

const STATUS_TABS: { key: StatusType; label: string }[] = [
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
];

const TYPE_OPTIONS: { key: BookingType | "all"; label: string; Icon: React.ElementType }[] = [
  { key: "all", label: "All", Icon: () => <span className="text-sm">☰</span> },
  { key: "hotel", label: "Hotels", Icon: Hotel },
  { key: "flight", label: "Flights", Icon: Plane },
  { key: "train", label: "Trains", Icon: Train },
  { key: "cab", label: "Cabs", Icon: Car },
];

const TYPE_LABELS: Record<BookingType, string> = {
  hotel: "Hotel",
  flight: "Flight",
  train: "Train",
  cab: "Cab",
};

const statusStyles: Record<StatusType, string> = {
  upcoming: "bg-blue-100 text-blue-700",
  completed: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-100 text-red-600",
};

function StatusBadge({ status }: { status: StatusType }) {
  return (
    <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${statusStyles[status]}`}>
      {status}
    </span>
  );
}

const typeIcons: Record<BookingType, React.ElementType> = {
  hotel: Hotel,
  flight: Plane,
  train: Train,
  cab: Car,
};

function TypeDropdown({
  activeType,
  onChange,
}: {
  activeType: BookingType | "all";
  onChange: (type: BookingType | "all") => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selected = TYPE_OPTIONS.find((o) => o.key === activeType)!;
  const SelectedIcon = selected.Icon;

  return (
    <div className="relative" ref={ref}>
      {/* Trigger Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:text-gray-800 transition-all duration-150"
      >
        <SelectedIcon size={14} />
        <span>{selected.label}</span>
        <ChevronDown
          size={14}
          className={`ml-0.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute right-0 mt-1.5 w-40 bg-white border border-gray-200 rounded-xl shadow-lg z-50 py-1 overflow-hidden">
          {TYPE_OPTIONS.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => {
                onChange(key);
                setOpen(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm transition-colors duration-100 ${
                activeType === key
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Booking Card ─────────────────────────────────────────────────────────────

function BookingCard({
  booking,
  onViewDetails,
}: {
  booking: Booking;
  onViewDetails: (id: string) => void;
}) {
  const TypeIcon = typeIcons[booking.type];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all duration-150">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <TypeIcon size={15} className="text-gray-400" />
            <h3 className="text-base font-semibold text-gray-900">{booking.title}</h3>
          </div>
          <p className="text-xs text-gray-400">
            ID: {booking.id} · {TYPE_LABELS[booking.type]}
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2.5 text-gray-500">
          <Calendar size={14} />
          <span className="text-sm">{booking.date}</span>
        </div>
        <div className="flex items-center gap-2.5 text-gray-500">
          <MapPin size={14} />
          <span className="text-sm">{booking.sub}</span>
        </div>
        <div className="flex items-center gap-2.5 text-gray-500">
          <Users size={14} />
          <span className="text-sm">{booking.detail}</span>
        </div>
        <div className="flex items-center gap-2.5 text-gray-500">
          <Info size={14} />
          <span className="text-sm">{booking.extra}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-400">Total Amount</p>
          <p className="text-xl font-bold text-gray-900">{booking.amount}</p>
        </div>
        <button
          onClick={() => onViewDetails(booking.id)}
          className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 active:scale-95 transition-all duration-150"
        >
          View Details
        </button>
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ type, status }: { type: string; status: string }) {
  const Icon = type === "all" ? Calendar : typeIcons[type as BookingType] ?? Calendar;
  const label =
    type === "all"
      ? "bookings"
      : `${TYPE_LABELS[type as BookingType]?.toLowerCase()} bookings`;

  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
      <Icon size={36} strokeWidth={1.2} className="mb-3" />
      <p className="text-sm">
        No {status} {label}
      </p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function TravelBookings() {
  const [activeStatus, setActiveStatus] = useState<StatusType>("upcoming");
  const [activeType, setActiveType] = useState<BookingType | "all">("all");

  const filtered = BOOKINGS.filter(
    (b) =>
      b.status === activeStatus &&
      (activeType === "all" || b.type === activeType)
  );

  function handleViewDetails(id: string) {
    // Replace with your navigation / modal logic
    console.log("View details for:", id);
  }

  return (
    <div className="max-w-2xl px-2 py-6">

      {/* Status Tabs + Dropdown — same row */}
      <div className="flex items-center justify-between border-b border-gray-200 mb-6">
        {/* Left: Status Tabs */}
        <div className="flex gap-0">
          {STATUS_TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveStatus(key)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors duration-150 ${
                activeStatus === key
                  ? "text-blue-600 border-blue-600"
                  : "text-gray-500 border-transparent hover:text-gray-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right: Type Dropdown */}
        <div className="pb-1">
          <TypeDropdown activeType={activeType} onChange={setActiveType} />
        </div>
      </div>

      {/* Booking List */}
      {filtered.length === 0 ? (
        <EmptyState type={activeType} status={activeStatus} />
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
}