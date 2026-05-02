"use client";

import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <div className="bg-white px-6 py-4 flex justify-between items-center rounded-xl shadow-sm">
      {/* LEFT */}
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        {/* SEARCH */}
        <div className="flex items-center bg-gray-100 px-4 py-2 rounded-xl w-[220px]">
          <Search size={16} className="text-gray-400" />
          <input
            placeholder="Search..."
            className="bg-transparent outline-none ml-2 text-sm w-full"
          />
        </div>

        {/* BELL */}
        <div className="bg-gray-100 p-2 rounded-full cursor-pointer hover:bg-gray-200 transition">
          <Bell size={18} className="text-gray-600" />
        </div>

        {/* PROFILE */}
        <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-xl">
          <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
            A
          </div>

          <div className="text-xs leading-tight">
            <p className="font-medium text-gray-800">Admin</p>
            <p className="text-gray-400">Super Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}
