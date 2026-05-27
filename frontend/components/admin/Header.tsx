"use client";
import { useRouter } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
const router = useRouter();
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
    };
  }, []);

  return (
    <div className="h-16 bg-white shadow-sm flex items-center justify-between px-6 -mt-10">
      
      {/* Search */}
      <div className="flex items-center gap-3 w-full max-w-md border border-gray-200 rounded-xl px-4 py-2">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full outline-none text-sm"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Notification */}
        <button className="relative">
          <Bell size={20} className="text-gray-600" />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="relative inline-block" ref={ref}>

          {/* Trigger */}
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-3 py-2 hover:bg-gray-50 transition-all duration-200 min-w-[190px]"
          >
            <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-sm font-semibold text-blue-600">
                AU
              </span>
            </div>

            <div className="text-left flex-1">
              <p className="text-sm font-medium text-gray-800">
                Admin User
              </p>

              <p className="text-xs text-gray-500">
                Super Admin
              </p>
            </div>

            <svg
              className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50">

            
              {/* Menu */}
              <div className="py-2">

                <DropdownItem
                  icon={<UserIcon />}
                  label="My Profile"
                />

                
              </div>

              {/* Logout */}
              <div className="border-t border-gray-100 py-2">
                <button  onClick={() => router.push("/")} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                  <LogoutIcon />
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* Dropdown Item */
function DropdownItem({
  icon,
  label,
  badge,
}: {
  icon: React.ReactNode;
  label: string;
  badge?: string;
}) {
  return (
    <button className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
      {icon}

      <span>{label}</span>

      {badge && (
        <span className="ml-auto text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">
          {badge}
        </span>
      )}
    </button>
  );
}

/* Icons */

function UserIcon() {
  return <span>👤</span>;
}

function SettingsIcon() {
  return <span>⚙️</span>;
}

function SwitchIcon() {
  return <span>🔄</span>;
}

function LogoutIcon() {
  return <span>🚪</span>;
}