'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  Users,
  Briefcase,
  Wallet, 
  ChevronRight,
  ChevronDown,
  HeadphonesIcon,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isProfileOpen, setIsProfileOpen] = useState(true);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  const isActive = (path: string) => pathname === path;
  const isProfileActive = pathname.startsWith('/dashboard/profile');
  const isSupportActive = pathname.startsWith('/dashboard/support');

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
          className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
            pathname === '/dashboard'
              ? 'bg-green-50 text-green-600'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Dashboard</span>
          <ChevronRight size={16} className="ml-auto" />
        </Link>

        {/* Bookings */}
        <Link
          href="/dashboard/bookings"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
            isActive('/dashboard/bookings')
              ? 'bg-green-50 text-green-600'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Briefcase size={20} />
          <span className="font-medium">Bookings</span>
          <ChevronRight size={16} className="ml-auto" />
        </Link>

        {/* Profile (Collapsible) */}
        <div className="mb-2">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isProfileActive
                ? 'bg-green-50 text-green-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <User size={20} />
            <span className="font-medium">Profile</span>
            {isProfileOpen ? (
              <ChevronDown size={16} className="ml-auto" />
            ) : (
              <ChevronRight size={16} className="ml-auto" />
            )}
          </button>

          {isProfileOpen && (
            <div className="ml-6 mt-1 space-y-1">
              <Link
                href="/dashboard/profile/personal"
                className={`block px-4 py-2 rounded-lg text-sm transition-colors ${
                  isActive('/dashboard/profile/personal')
                    ? 'text-green-600 bg-green-50 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Personal
              </Link>
              <Link
                href="/dashboard/profile/payment"
                className={`block px-4 py-2 rounded-lg text-sm transition-colors ${
                  isActive('/dashboard/profile/payment')
                    ? 'text-green-600 bg-green-50 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Payment
              </Link>
            </div>
          )}
        </div>

        {/* Support (Collapsible) */}
        <div className="mb-2">
          <button
            onClick={() => setIsSupportOpen(!isSupportOpen)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isSupportActive
                ? 'bg-green-50 text-green-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <HeadphonesIcon size={20} />
            <span className="font-medium">Support</span>
            {isSupportOpen ? (
              <ChevronDown size={16} className="ml-auto" />
            ) : (
              <ChevronRight size={16} className="ml-auto" />
            )}
          </button>

          {isSupportOpen && (
            <div className="ml-6 mt-1 space-y-1">
              <Link
                href="/dashboard/support/contact"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                  isActive('/dashboard/support/contact')
                    ? 'text-green-600 bg-green-50 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <MessageCircle size={16} />
                Contact
              </Link>
              <Link
                href="/dashboard/support/faq"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                  isActive('/dashboard/support/faq')
                    ? 'text-green-600 bg-green-50 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <HelpCircle size={16} />
                FAQ
              </Link>
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}