"use client";

import {
  LayoutDashboard,
  Plane,
  Hotel,
  Train,
  Car,
  Users,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  return (
    <div
      className="w-64 fixed h-screen flex flex-col justify-between 
    bg-gradient-to-b from-[#0B2A3C] to-[#0F3A52] text-white shadow-lg"
    >
      {/* Top */}
      <div>
        {/* Logo */}
        <div className="px-6 py-5 border-b border-white/10">
          <h1 className="text-lg font-semibold tracking-tight">
            Cognexia Safar
          </h1>
          <p className="text-xs text-white/60 mt-1">Travel Admin Panel</p>
        </div>

        {/* Menu */}
        <nav className="mt-5 px-3 space-y-1">
          <MenuItem
            icon={<LayoutDashboard size={18} />}
            label="Dashboard"
            href="/admin"
          />
          <MenuItem
            icon={<Plane size={18} />}
            label="Flights"
            href="/admin/flights"
          />
          <MenuItem
            icon={<Hotel size={18} />}
            label="Hotels"
            href="/admin/hotels"
          />
          <MenuItem
            icon={<Train size={18} />}
            label="Trains"
            href="/admin/trains"
          />
          <MenuItem icon={<Car size={18} />} label="Cabs" href="/admin/cabs" />

          <MenuItem 
          label="Payments"
          icon={<Plane size={18} />}
          href="/admin/payments"
          />
          <MenuItem
            icon={<Users size={18} />}
            label="Users"
            href="/admin/users"
          />
          <MenuItem
            icon={<Settings size={18} />}
            label="Settings"
            href="/admin/settings"
          />
        </nav>
      </div>

      {/* Bottom User */}
      <div className="p-4">
        <div className="flex items-center gap-3 bg-white/10 hover:bg-white/15 transition px-3 py-3 rounded-xl cursor-pointer">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-sm font-semibold">
            A
          </div>

          {/* Info */}
          <div>
            <p className="text-sm font-medium leading-none">Admin User</p>
            <p className="text-xs text-white/60 mt-1">Super Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Menu Item */
function MenuItem({ icon, label, href = "#" }: any) {
  const pathname = usePathname();

  const active =
    href === "/admin"
      ? pathname === "/admin"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200
      ${
        active
          ? "bg-white/15 text-white shadow-inner"
          : "text-white/70 hover:text-white hover:bg-white/10"
      }`}
    >
      <span className="flex items-center">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}
 