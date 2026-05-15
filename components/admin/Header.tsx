"use client";
import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <div className="h-16 bg-white shadow-sm flex items-center justify-between px-6">
      <div className="flex items-center gap-3 w-full max-w-md">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full outline-none text-sm"
        />
      </div>

      <div className="flex items-center gap-5">
        <Bell />

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-full" />
          <div>
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-gray-500">Super Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}
