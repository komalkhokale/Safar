'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  Users,
  Briefcase,
  Wallet,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isProfileOpen, setIsProfileOpen] = useState(true);

  const isActive = (path: string) => pathname === path;
  const isProfileActive = pathname.startsWith('/dashboard/profile');

  return (
    <aside className="w-64 bg-white border-r border-gray-200 fixed left-0 h-screen overflow-y-auto">
      {/* Profile Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full border-2 border-green-600 flex items-center justify-center bg-white">
            <span className="text-green-600 font-semibold text-lg">SR</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Shubham Raut</h3>
            <p className="text-sm text-gray-500">shubhamraut6696@gmail.com</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        {/* Dashboard */}
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${isActive('/dashboard')
              ? 'bg-green-50 text-green-600'
              : 'text-gray-700 hover:bg-gray-50'
            }`}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Dashboard</span>
          <ChevronRight size={16} className="ml-auto" />
        </Link>

        {/* My Profile */}
        <div className="mb-2">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isProfileActive
                ? 'bg-green-50 text-green-600'
                : 'text-gray-700 hover:bg-gray-50'
              }`}
          >
            <User size={20} />
            <span className="font-medium">My Profile</span>
          </button>

          {isProfileOpen && (
            <div className="ml-6 mt-1 space-y-1">
              <Link
                href="/dashboard/profile/personal-info"
                className={`block px-4 py-2 rounded-lg text-sm transition-colors ${isActive('/dashboard/profile/personal-info')
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-600 hover:bg-gray-50'
                  }`}
              >
                My Personal Info
              </Link>
              <Link
                href="/dashboard/profile/payment-method"
                className={`block px-4 py-2 rounded-lg text-sm transition-colors ${isActive('/dashboard/profile/payment-method')
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-600 hover:bg-gray-50'
                  }`}
              >
                Preferred Payment Method
              </Link>
            </div>
          )}
        </div>

        {/* Add/Edit Traveller */}
        <Link
          href="/dashboard/traveller"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${isActive('/dashboard/traveller')
              ? 'bg-green-50 text-green-600'
              : 'text-gray-700 hover:bg-gray-50'
            }`}
        >
          <Users size={20} />
          <span className="font-medium">Add/Edit Traveller</span>
        </Link>

        {/* My Trips */}
        <Link
          href="/dashboard/my-trips"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${isActive('/dashboard/my-trips')
              ? 'bg-green-50 text-green-600'
              : 'text-gray-700 hover:bg-gray-50'
            }`}
        >
          <Briefcase size={20} />
          <span className="font-medium">My Trips</span>
        </Link>

        {/* Wallet */}
        <Link
          href="/dashboard/wallet"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${isActive('/dashboard/wallet')
              ? 'bg-green-50 text-green-600'
              : 'text-gray-700 hover:bg-gray-50'
            }`}
        >
          <Wallet size={20} />
          <span className="font-medium">Wallet</span>
        </Link>
      </nav>
    </aside>
  );
}