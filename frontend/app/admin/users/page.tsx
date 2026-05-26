"use client";

import { useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@email.com",
      role: "User",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@email.com",
      role: "Admin",
      status: "Active",
    },
    { 
      id: 3,
      name: "Amit Singh",
      email: "amit@email.com",
      role: "User",
      status: "Blocked",
    },
  ]);

  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "User",
    status: "Active",
  });

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()),
  );

  // DELETE
  const handleDelete = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // EDIT SAVE
  const handleSave = () => {
    if (!selectedUser) return;

    setUsers((prev) =>
      prev.map((u) => (u.id === selectedUser.id ? selectedUser : u)),
    );

    setSelectedUser(null);
  };

  // ADD USER
  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) return;

    const newEntry: User = {
      id: Date.now(),
      ...newUser,
    };

    setUsers((prev) => [...prev, newEntry]);

    setNewUser({
      name: "",
      email: "",
      role: "User",
      status: "Active",
    });

    setIsAddOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">Users</h1>
          <p className="text-sm text-gray-400">Manage your users here</p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
        >
          + Add User
        </button>
      </div>

      {/* SEARCH */}
      <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow-sm w-[260px]">
        <Search size={16} className="text-gray-400" />
        <input
          placeholder="Search users..."
          className="ml-2 outline-none text-sm w-full bg-transparent"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm p-4 space-y-2">
        <div className="grid grid-cols-5 text-xs text-gray-400 px-4 py-2">
          <span>User</span>
          <span>Email</span>
          <span>Role</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>

        {filtered.map((user) => (
          <div
            key={user.id}
            className="grid grid-cols-5 items-center bg-gray-50 px-4 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-indigo-500 text-white rounded-full flex items-center justify-center text-xs font-semibold">
                {user.name[0]}
              </div>
              <p className="text-sm font-medium text-gray-800">{user.name}</p>
            </div>

            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-sm text-gray-700">{user.role}</p>

            <div>
              <span
                className={`px-3 py-1 text-xs rounded-full font-medium
                ${
                  user.status === "Active"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {user.status}
              </span>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSelectedUser(user)}
                className="p-2 hover:bg-gray-200 rounded-lg"
              >
                <Pencil size={16} />
              </button>

              <button
                onClick={() => handleDelete(user.id)}
                className="p-2 hover:bg-red-100 text-red-500 rounded-lg"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96 space-y-4">
            <h2 className="font-semibold text-lg">Edit User</h2>

            <input
              value={selectedUser.name}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, name: e.target.value })
              }
              className="w-full border p-2 rounded"
            />

            <input
              value={selectedUser.email}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, email: e.target.value })
              }
              className="w-full border p-2 rounded"
            />

            <select
              value={selectedUser.status}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, status: e.target.value })
              }
              className="w-full border p-2 rounded"
            >
              <option>Active</option>
              <option>Blocked</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 bg-gray-100 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="px-4 py-2 bg-indigo-600 text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD USER MODAL */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96 space-y-4">
            <h2 className="font-semibold text-lg">Add User</h2>

            <input
              placeholder="Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              className="w-full border p-2 rounded"
            />

            <input
              placeholder="Email"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
              className="w-full border p-2 rounded"
            />

            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              className="w-full border p-2 rounded"
            >
              <option>User</option>
              <option>Admin</option>
            </select>

            <select
              value={newUser.status}
              onChange={(e) =>
                setNewUser({ ...newUser, status: e.target.value })
              }
              className="w-full border p-2 rounded"
            >
              <option>Active</option>
              <option>Blocked</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsAddOpen(false)}
                className="px-4 py-2 bg-gray-100 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleAddUser}
                className="px-4 py-2 bg-indigo-600 text-white rounded"
              >
                Add User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
