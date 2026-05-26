"use client";

import { useEffect, useMemo, useState } from "react";
import { Calendar, MapPin, Users, Info, Plane, Hotel, Train, Car, ChevronDown } from "lucide-react";
import { cancelBooking, getMyBookings, getToken } from "@/src/api";
import { useRouter } from "next/navigation";

type StatusType = "pending" | "confirmed" | "cancelled";
type BookingType = "hotel" | "flight" | "train" | "bus" | "cab" | "holiday";

interface Booking {
  id: string;
  bookingType: BookingType;
  status: StatusType;
  referenceId: string;
  totalAmount: number;
  bookedAt: string;
}

const STATUS_TABS: { key: StatusType; label: string }[] = [
  { key: "pending", label: "Pending" },
  { key: "confirmed", label: "Confirmed" },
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
  bus: "Bus",
  cab: "Cab",
  holiday: "Holiday",
};

const statusStyles: Record<StatusType, string> = {
  pending: "bg-blue-100 text-blue-700",
  confirmed: "bg-gray-100 text-gray-600",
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
  bus: Car,
  cab: Car,
  holiday: Hotel,
};

function TypeDropdown({
  activeType,
  onChange,
}: {
  activeType: BookingType | "all";
  onChange: (type: BookingType | "all") => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = TYPE_OPTIONS.find((o) => o.key === activeType)!;
  const SelectedIcon = selected.Icon;

  return (
    <div className="relative">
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

function BookingCard({
  booking,
  onCancel,
}: {
  booking: Booking;
  onCancel: (id: string) => void;
}) {
  const TypeIcon = typeIcons[booking.bookingType];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all duration-150">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <TypeIcon size={15} className="text-gray-400" />
            <h3 className="text-base font-semibold text-gray-900">{TYPE_LABELS[booking.bookingType]} Booking</h3>
          </div>
          <p className="text-xs text-gray-400">
            ID: {booking.id} · Ref: {booking.referenceId}
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2.5 text-gray-500">
          <Calendar size={14} />
          <span className="text-sm">{new Date(booking.bookedAt).toLocaleString("en-IN")}</span>
        </div>
        <div className="flex items-center gap-2.5 text-gray-500">
          <MapPin size={14} />
          <span className="text-sm">{booking.referenceId}</span>
        </div>
        <div className="flex items-center gap-2.5 text-gray-500">
          <Users size={14} />
          <span className="text-sm">{TYPE_LABELS[booking.bookingType]}</span>
        </div>
        <div className="flex items-center gap-2.5 text-gray-500">
          <Info size={14} />
          <span className="text-sm">Status: {booking.status}</span>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-400">Total Amount</p>
          <p className="text-xl font-bold text-gray-900">₹{booking.totalAmount}</p>
        </div>
        {booking.status !== "cancelled" ? (
          <button
            onClick={() => onCancel(booking.id)}
            className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 active:scale-95 transition-all duration-150"
          >
            Cancel Booking
          </button>
        ) : null}
      </div>
    </div>
  );
}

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

export default function TravelBookings() {
  const router = useRouter();
  const [activeStatus, setActiveStatus] = useState<StatusType>("pending");
  const [activeType, setActiveType] = useState<BookingType | "all">("all");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getToken()) {
      router.replace("/auth");
      return;
    }

    let active = true;

    const loadBookings = async () => {
      try {
        const data = await getMyBookings<Booking[]>();
        if (!active) return;
        setBookings(data);
        if (data.some((booking) => booking.status === "confirmed")) {
          setActiveStatus("confirmed");
        }
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load bookings.");
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadBookings();

    return () => {
      active = false;
    };
  }, [router]);

  const filtered = useMemo(
    () =>
      bookings.filter(
        (b) =>
          b.status === activeStatus &&
          (activeType === "all" || b.bookingType === activeType)
      ),
    [activeStatus, activeType, bookings]
  );

  const handleCancel = async (id: string) => {
    try {
      const updated = await cancelBooking<Booking>(id);
      setBookings((current) => current.map((booking) => (booking.id === id ? updated : booking)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to cancel booking.");
    }
  };

  return (
    <div className="max-w-2xl px-2 py-6">
      <div className="flex items-center justify-between border-b border-gray-200 mb-6">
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

        <div className="pb-1">
          <TypeDropdown activeType={activeType} onChange={setActiveType} />
        </div>
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      {loading ? (
        <div className="text-sm text-gray-500">Loading bookings...</div>
      ) : filtered.length === 0 ? (
        <EmptyState type={activeType} status={activeStatus} />
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
