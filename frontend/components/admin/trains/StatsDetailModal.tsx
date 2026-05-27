"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface ClassData {
  class: string;
  bookings: number;
}

interface StatsDetailModalProps {
  title: string;
  open: boolean;
  onClose: () => void;

  details: {
    tatkal: number;
    waitlist: number;
    rac: number;
    confirmed: number;
    cancellations: number;
    refunds: number;
    classData: ClassData[];
  };
}

export default function StatsDetailModal({
  title,
  open,
  onClose,
  details,
}: StatsDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (open) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-black/40
      p-4
    "
    >
      <div
        className="
        w-full max-w-xl
        bg-white
        rounded-3xl
        shadow-2xl
        border border-slate-200
        p-6
        relative
      "
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="
          absolute top-5 right-5
          w-9 h-9
          rounded-full
          bg-slate-100
          hover:bg-slate-200
          flex items-center justify-center
        "
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>

          <p className="text-sm text-slate-500 mt-1">
            Detailed railway booking analytics
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-xs text-slate-500">Tatkal</p>

            <h3 className="text-2xl font-bold mt-1">{details.tatkal}</h3>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-xs text-slate-500">Waitlist</p>

            <h3 className="text-2xl font-bold mt-1">{details.waitlist}</h3>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-xs text-slate-500">RAC Tickets</p>

            <h3 className="text-2xl font-bold mt-1">{details.rac}</h3>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-xs text-slate-500">Confirmed</p>

            <h3 className="text-2xl font-bold mt-1">{details.confirmed}</h3>
          </div>
        </div>

        {/* Class Wise */}
        <div className="mt-7">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">
              Class Wise Booking
            </h3>

            <span
              className="
              text-xs font-medium
              px-3 py-1
              rounded-full
              bg-blue-50
              text-blue-600
            "
            >
              Live Data
            </span>
          </div>

          <div className="space-y-4">
            {details.classData.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-slate-700">
                    {item.class}
                  </p>

                  <p className="text-sm font-semibold text-slate-900">
                    {item.bookings}
                  </p>
                </div>

                <div
                  className="
                    h-2 rounded-full
                    bg-slate-100
                    overflow-hidden
                  "
                >
                  <div
                    className="
                      h-full rounded-full
                      bg-blue-600
                    "
                    style={{
                      width: `${item.bookings / 10}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="
            h-11 px-5
            rounded-2xl
            bg-blue-600
            hover:bg-blue-700
            text-white
            text-sm font-semibold
            transition-all
          "
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
