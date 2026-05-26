"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Hotel,
  Plane,
  Car,
  CreditCard,
  ClipboardList,
} from "lucide-react";

const menu = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "Users", path: "/admin/users", icon: Users },
  { name: "Bookings", path: "/admin/bookings", icon: ClipboardList },
  { name: "Hotels", path: "/admin/hotels", icon: Hotel },
  { name: "Flights", path: "/admin/flights", icon: Plane },
  { name: "Cabs", path: "/admin/cabs", icon: Car },
  { name: "Payments", path: "/admin/payments", icon: CreditCard },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-[#0f172a] via-[#020617] to-black text-white flex flex-col justify-between px-5 py-6">
      {/* TOP */}
      <div>
        {/* LOGO */}
        <h2 className="text-lg font-semibold mb-10 tracking-wide">
          Cognexia Safar
        </h2>

        {/* MENU */}
        <ul className="space-y-2">
          {menu.map((item, i) => {
            const Icon = item.icon;
           const active = pathname.startsWith(item.path);

            return (
              <li key={i}>
                <Link
                  href={item.path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-200
                  ${
                    active
                      ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* BOTTOM PROFILE */}
      <div className="bg-white/5 p-3 rounded-xl flex items-center gap-3">
        <div className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-sm font-semibold">
          A
        </div>

        <div className="text-xs leading-tight">
          <p className="font-medium text-white">Admin User</p>
          <p className="text-gray-400">Super Admin</p>
        </div>
      </div>
    </div>
  );
}
