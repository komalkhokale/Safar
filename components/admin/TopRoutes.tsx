"use client";
import { Plane } from "lucide-react";

const routes = [
  { route: "DEL → BOM", bookings: "1,245 Bookings" },
  { route: "BOM → DEL", bookings: "1,102 Bookings" },
  { route: "DEL → GOI", bookings: "987 Bookings" },
  { route: "BOM → BLR", bookings: "843 Bookings" },
  { route: "DEL → BLR", bookings: "765 Bookings" },
];

export default function TopRoutes() {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm mt-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h3 className="font-semibold">Top Performing Routes</h3>
        <span className="text-blue-500 text-sm cursor-pointer">
          View all routes →
        </span>
      </div>

      {/* Routes */}
      <div className="flex flex-wrap gap-4">
        {routes.map((r, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 hover:bg-white hover:shadow transition"
          >
            <div className="p-2 bg-blue-100 rounded-full">
              <Plane className="text-blue-500" size={16} />
            </div>

            <div>
              <p className="text-sm font-medium">{r.route}</p>
              <p className="text-xs text-gray-500">{r.bookings}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
