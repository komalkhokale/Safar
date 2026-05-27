
"use client";

import {
  MapPin,
  Building2,
  TrendingUp,
  BedDouble,
  ArrowUpRight,
} from "lucide-react";
import { topHotels, topSellingCity } from "@/data/admin/HotelData";

function OccupancyBar({ value }: { value: number }) {
  return (
    <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden mt-1.5">
      <div
        className="h-full rounded-full bg-emerald-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export default function TopSelling() {
  return (
    <div className="space-y-3">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-[#080e1e] p-5">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 75% -10%, rgba(56,97,251,0.45) 0%, transparent 65%), radial-gradient(ellipse 40% 35% at 100% 90%, rgba(99,61,255,0.18) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-semibold uppercase tracking-widest">
                <TrendingUp size={9} />
                Top Performing City
              </div>
              <h1 className="text-2xl font-bold text-white mt-2.5 tracking-tight leading-none">
                {topSellingCity.city}
              </h1>
              <p className="text-xs text-white/40 mt-1">
                Highest hotel booking performance
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 flex-shrink-0">
              <MapPin size={16} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-0 mt-4 border-t border-white/[0.07]">
            {[
              {
                label: "Bookings",
                value: topSellingCity.bookings.toLocaleString(),
              },
              {
                label: "Revenue",
                value: `₹${(topSellingCity.revenue / 100000).toFixed(1)}L`,
              },
              { label: "Growth", value: topSellingCity.growth, green: true },
            ].map((s, i) => (
              <div
                key={i}
                className={`pt-3 ${i !== 0 ? "pl-4 border-l border-white/[0.07]" : ""} ${i !== 2 ? "pr-4" : ""}`}
              >
                <p className="text-[9px] uppercase tracking-[0.15em] text-white/30 font-medium">
                  {s.label}
                </p>
                <p
                  className={`text-lg font-bold mt-1 leading-none tracking-tight ${
                    s.green ? "text-emerald-400" : "text-white"
                  }`}
                >
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hotels label */}
      <div className="flex items-center justify-between px-0.5">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
          Top Hotels
        </p>
        <button className="flex items-center gap-1 text-xs text-blue-600 font-medium hover:text-blue-700 transition-colors">
          View all <ArrowUpRight size={11} />
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {topHotels.map((hotel, i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-2xl p-4 hover:border-slate-200 hover:shadow-sm transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="relative flex-shrink-0">
                  <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                    <Building2 size={13} />
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-blue-600 text-white text-[9px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 leading-tight truncate">
                    {hotel.name}
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={9} className="text-slate-400 flex-shrink-0" />
                    <p className="text-[11px] text-slate-400 truncate">
                      {hotel.city}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="text-[9px] uppercase tracking-widest text-slate-400">
                  Rev
                </p>
                <p className="text-xs font-bold text-blue-600 mt-0.5">
                  ₹{(hotel.revenue / 100000).toFixed(1)}L
                </p>
              </div>
            </div>

            <div className="border-t border-slate-50 my-3" />

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-50 rounded-xl p-2.5">
                <div className="flex items-center gap-1 text-slate-400">
                  <BedDouble size={10} />
                  <span className="text-[10px] font-medium uppercase tracking-wide">
                    Bookings
                  </span>
                </div>
                <p className="text-base font-bold text-slate-800 mt-1 leading-none">
                  {hotel.bookings.toLocaleString()}
                </p>
              </div>
              <div className="bg-emerald-50 rounded-xl p-2.5">
                <div className="flex items-center gap-1 text-emerald-600">
                  <TrendingUp size={10} />
                  <span className="text-[10px] font-medium uppercase tracking-wide">
                    Occupancy
                  </span>
                </div>
                <p className="text-base font-bold text-emerald-700 mt-1 leading-none">
                  {hotel.occupancy}%
                </p>
                <OccupancyBar value={hotel.occupancy} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}