"use client";

import { useState } from "react";
import { Search, Pencil, Trash2, Eye, X, User, LayoutDashboard, Plane, Train, Hotel, Car } from "lucide-react";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
};

type BookingItem = {
  id: string;
  from?: string;
  to?: string;
  date: string;
  status: string;
  amount: number;
  details: string;
};

type UserBookings = {
  flights: BookingItem[];
  trains: BookingItem[];
  hotels: BookingItem[];
  cabs: BookingItem[];
};

const mockBookings: Record<number, UserBookings> = {
  1: {
    flights: [
      { id: "FL001", from: "Mumbai", to: "Delhi", date: "12 Apr 2024", status: "Completed", amount: 4500, details: "IndiGo • 6E-204 • Economy" },
      { id: "FL002", from: "Delhi", to: "Bangalore", date: "28 Apr 2024", status: "Upcoming", amount: 5200, details: "Air India • AI-505 • Business" },
      { id: "FL003", from: "Delhi", to: "Bangalore", date: "28 Apr 2024", status: "Upcoming", amount: 5200, details: "Air India • AI-505 • Business" },
    ],
    trains: [
      { id: "TR001", from: "Pune", to: "Mumbai", date: "5 Mar 2024", status: "Completed", amount: 320, details: "Deccan Express • Sleeper" },
    ],
    hotels: [
      { id: "HT001", date: "10 Apr 2024", status: "Completed", amount: 3200, details: "Taj Hotels, Mumbai • 2 Nights • Deluxe Room" },
      { id: "HT002", date: "28 Apr 2024", status: "Upcoming", amount: 4800, details: "ITC Maurya, Delhi • 3 Nights • Suite" },
    ],
    cabs: [
      { id: "CB001", from: "Airport", to: "Hotel", date: "12 Apr 2024", status: "Completed", amount: 650, details: "Sedan • OLA • 24 km" },
    ],
  },
  2: {
    flights: [
      { id: "FL003", from: "Chennai", to: "Hyderabad", date: "2 May 2024", status: "Upcoming", amount: 3100, details: "SpiceJet • SG-101 • Economy" },
    ],
    trains: [],
    hotels: [
      { id: "HT003", date: "2 May 2024", status: "Upcoming", amount: 2600, details: "Novotel, Hyderabad • 1 Night • Standard" },
    ],
    cabs: [
      { id: "CB002", from: "Station", to: "Office", date: "1 Apr 2024", status: "Completed", amount: 280, details: "Mini • Uber • 10 km" },
      { id: "CB003", from: "Office", to: "Airport", date: "2 May 2024", status: "Upcoming", amount: 420, details: "Sedan • OLA • 18 km" },
    ],
  },
  3: {
    flights: [],
    trains: [
      { id: "TR002", from: "Delhi", to: "Agra", date: "15 Mar 2024", status: "Completed", amount: 450, details: "Gatimaan Express • Chair Car" },
      { id: "TR003", from: "Agra", to: "Jaipur", date: "17 Mar 2024", status: "Completed", amount: 380, details: "Intercity Express • Sleeper" },
    ],
    hotels: [
      { id: "HT004", date: "15 Mar 2024", status: "Completed", amount: 1800, details: "Hotel Clark, Agra • 2 Nights • Standard" },
    ],
    cabs: [],
  },
};

const TAB_CONFIG = [
  { key: "flights", label: "Flights", icon: Plane, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200" },
  { key: "trains", label: "Trains", icon: Train, color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-200" },
  { key: "hotels", label: "Hotels", icon: Hotel, color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" },
  { key: "cabs", label: "Cabs", icon: Car, color: "text-green-600", bg: "bg-green-50", border: "border-green-200" },
] as const;
type TabKey = "flights" | "trains" | "hotels" | "cabs";
export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Rahul Sharma", email: "rahul@email.com", role: "User", status: "Active" },
    { id: 2, name: "Priya Verma", email: "priya@email.com", role: "Admin", status: "Active" },
    { id: 3, name: "Amit Singh", email: "amit@email.com", role: "User", status: "Blocked" },
  ]);

  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<"profile" | "summary">("profile");
  const [bookingTab, setBookingTab] = useState<TabKey>("flights");

  const [newUser, setNewUser] = useState({ name: "", email: "", role: "User", status: "Active" });

  const filtered = users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

  const handleDelete = (id: number) => setUsers(users.filter((u) => u.id !== id));
  const handleSave = () => { if (!selectedUser) return; setUsers((p) => p.map((u) => u.id === selectedUser.id ? selectedUser : u)); setSelectedUser(null); };
  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) return;
    setUsers((p) => [...p, { id: Date.now(), ...newUser }]);
    setNewUser({ name: "", email: "", role: "User", status: "Active" });
    setIsAddOpen(false);
  };

  const bookings = viewUser ? (mockBookings[viewUser.id] ?? { flights: [], trains: [], hotels: [], cabs: [] }) : null;
  const currentItems = bookings ? bookings[bookingTab] : [];

  const totalSpend = bookings
    ? Object.values(bookings).flat().reduce((s, b) => s + b.amount, 0)
    : 0;
  const totalBookings = bookings
    ? Object.values(bookings).flat().length
    : 0;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900">Users</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your users here</p>
        </div>
        <button onClick={() => setIsAddOpen(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700">
          + Add User
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow-sm w-[260px]">
        <Search size={16} className="text-gray-400" />
        <input placeholder="Search users..." className="ml-2 outline-none text-sm w-full bg-transparent" onChange={(e) => setSearch(e.target.value)} />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm p-4 space-y-2">
        <div className="grid grid-cols-5 text-xs text-gray-400 px-4 py-2">
          <span>User</span><span>Email</span><span>Role</span><span>Status</span>
          <span className="text-right">Actions</span>
        </div>

        {filtered.map((user) => (
          <div key={user.id} className="grid grid-cols-5 items-center bg-gray-50 px-4 py-3 rounded-xl hover:bg-gray-100 transition">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-indigo-500 text-white rounded-full flex items-center justify-center text-xs font-semibold">
                {user.name[0]}
              </div>
              <p className="text-sm font-medium text-gray-800">{user.name}</p>
            </div>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-sm text-gray-700">{user.role}</p>
            <div>
              <span className={`px-3 py-1 text-xs rounded-full font-medium ${user.status === "Active" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
                {user.status}
              </span>
            </div>
            <div className="flex justify-end gap-2">
              {/* 👁 View */}
              <button onClick={() => { setViewUser(user); setActiveTab("profile"); setBookingTab("flights"); }} className="p-2 hover:bg-indigo-100 text-indigo-500 rounded-lg">
                <Eye size={16} />
              </button>
              {/* ✏ Edit */}
              <button onClick={() => setSelectedUser(user)} className="p-2 hover:bg-gray-200 rounded-lg">
                <Pencil size={16} />
              </button>
              {/* 🗑 Delete */}
              <button onClick={() => handleDelete(user.id)} className="p-2 hover:bg-red-100 text-red-500 rounded-lg">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── View User Modal ── */}
      {viewUser && bookings && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-lg text-gray-900">User Details</h2>
              <button onClick={() => setViewUser(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={18} />
              </button>
            </div>

            {/* Top Tabs: Profile / Summary */}
            <div className="flex gap-1 px-6 pt-4">
              {[
                { key: "profile", label: "Profile", icon: User },
                { key: "summary", label: "Bookings", icon: LayoutDashboard },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === key ? "bg-indigo-600 text-white" : "text-gray-500 hover:bg-gray-100"
                    }`}
                >
                  <Icon size={14} /> {label}
                </button>
              ))}
            </div>

            <div className="overflow-y-auto flex-1 px-6 py-4">

              {/* ── Profile Tab ── */}
              {activeTab === "profile" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-indigo-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                      {viewUser.name[0]}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{viewUser.name}</h3>
                      <p className="text-sm text-gray-500">{viewUser.email}</p>
                    </div>
                  </div>

                  {/* Profile Tab - stats in one line */}
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {[
                      { label: "Role", value: viewUser.role },
                      { label: "Status", value: viewUser.status },
                      { label: "Total Bookings", value: totalBookings },
                      { label: "Total Spend", value: `₹${totalSpend.toLocaleString()}` },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-gray-50 rounded-xl px-4 py-3 border border-gray-100 flex-1 min-w-[110px]">
                        <p className="text-xs text-gray-400 mb-1 whitespace-nowrap">{label}</p>
                        <p className="text-sm font-semibold text-gray-800 whitespace-nowrap">{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Mini booking count per category */}
                  <div className="grid grid-cols-4 gap-2">
                    {TAB_CONFIG.map(({ key, label, icon: Icon, color, bg }) => (
                      <div key={key} className={`${bg} rounded-xl p-3 text-center`}>
                        <Icon size={16} className={`${color} mx-auto mb-1`} />
                        <p className={`text-lg font-bold ${color}`}>{bookings[key].length}</p>
                        <p className="text-[10px] text-gray-500">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Summary / Bookings Tab ── */}
              {activeTab === "summary" && (
                <div className="space-y-3">
                  {/* Sub-tabs */}
                  <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
                    {TAB_CONFIG.map(({ key, label, icon: Icon }) => (
                      <button
                        key={key}
                        onClick={() => setBookingTab(key)}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition ${bookingTab === key ? "bg-white text-gray-800 shadow-sm" : "text-gray-400 hover:text-gray-600"
                          }`}
                      >
                        <Icon size={11} /> {label}
                      </button>
                    ))}
                  </div>

                  {/* Booking Items */}
                  {/* Booking Items - with scroll */}
                  {/* Booking Items - with scroll */}
<div className="space-y-3 max-h-[260px] overflow-y-auto pr-1 scrollbar-thin">
  {currentItems.length === 0 ? (
    <div className="text-center py-10 text-gray-400 text-sm">No bookings found</div>
  ) : (
    currentItems.map((item) => {
      const cfg = TAB_CONFIG.find((t) => t.key === bookingTab)!;
      const Icon = cfg.icon;
      return (
        <div key={item.id} className={`flex items-center justify-between p-4 rounded-xl border ${cfg.border} ${cfg.bg}`}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <Icon size={15} className={cfg.color} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                {item.from && item.to ? `${item.from} → ${item.to}` : item.details.split("•")[0].trim()}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{item.details}</p>
              <p className="text-xs text-gray-400">{item.date}</p>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-sm font-bold ${cfg.color}`}>₹{item.amount.toLocaleString()}</p>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${
              item.status === "Completed" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
            }`}>
              {item.status}
            </span>
          </div>
        </div>
      );
    })
  )}
</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Modal ── */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-96 space-y-4">
            <h2 className="font-semibold text-lg">Edit User</h2>
            <input value={selectedUser.name} onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })} className="w-full border p-2 rounded" />
            <input value={selectedUser.email} onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })} className="w-full border p-2 rounded" />
            <select value={selectedUser.status} onChange={(e) => setSelectedUser({ ...selectedUser, status: e.target.value })} className="w-full border p-2 rounded">
              <option>Active</option><option>Blocked</option>
            </select>
            <div className="flex justify-end gap-3">
              <button onClick={() => setSelectedUser(null)} className="px-4 py-2 bg-gray-100 rounded">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Add User Modal ── */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-96 space-y-4">
            <h2 className="font-semibold text-lg">Add User</h2>
            <input placeholder="Name" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} className="w-full border p-2 rounded" />
            <input placeholder="Email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} className="w-full border p-2 rounded" />
            <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })} className="w-full border p-2 rounded"><option>User</option><option>Admin</option></select>
            <select value={newUser.status} onChange={(e) => setNewUser({ ...newUser, status: e.target.value })} className="w-full border p-2 rounded"><option>Active</option><option>Blocked</option></select>
            <div className="flex justify-end gap-3">
              <button onClick={() => setIsAddOpen(false)} className="px-4 py-2 bg-gray-100 rounded">Cancel</button>
              <button onClick={handleAddUser} className="px-4 py-2 bg-indigo-600 text-white rounded">Add User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}