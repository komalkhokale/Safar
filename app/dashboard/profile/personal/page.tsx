// app/profile/page.tsx  (किंवा जिथे हवं तिथे)

"use client";
import { useState } from "react";

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  address: string;
}

const DUMMY_DATA: ProfileData = {
  firstName: "Shubham",
  lastName: "Raut",
  email: "shubhamraut6696@gmail.com",
  phone: "+91 98765 43210",
  dob: "",
  address: "",
};

function formatDate(val: string) {
  if (!val) return "";
  const d = new Date(val);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getInitials(firstName: string, lastName: string) {
  return [firstName[0], lastName[0]].filter(Boolean).join("").toUpperCase() || "?";
}

export default function PersonalInfoPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState<ProfileData>(DUMMY_DATA);
  const [draft, setDraft] = useState<ProfileData>(DUMMY_DATA);

  const handleEdit = () => {
    setDraft(saved); // reset draft to latest saved on open
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = () => {
    setSaved(draft);
    setIsEditing(false);
  };

  const update = (field: keyof ProfileData) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setDraft((prev) => ({ ...prev, [field]: e.target.value }));

  const data = isEditing ? draft : saved;

  return (
    <div className="min-h-screen p-8 font-sans">
      <div className="max-w-xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-7">
          <h1 className="text-2xl font-serif text-gray-900 tracking-tight">
            My Personal Info
          </h1>
          {isEditing ? (
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 text-gray-500 text-sm font-medium hover:bg-gray-100 transition"
            >
              Cancel
            </button>
          ) : (
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition"
            >
              <PencilIcon />
              Edit Profile
            </button>
          )}
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

          

          {/* Fields */}
          <div className="px-7 py-6 flex flex-col gap-5">

            {/* Name Row */}
            <div className="grid grid-cols-2 gap-4">
              <Field label="First Name">
                {isEditing ? (
                  <Input value={draft.firstName} onChange={update("firstName")} placeholder="First name" />
                ) : (
                  <Value val={saved.firstName} />
                )}
              </Field>
              <Field label="Last Name">
                {isEditing ? (
                  <Input value={draft.lastName} onChange={update("lastName")} placeholder="Last name" />
                ) : (
                  <Value val={saved.lastName} />
                )}
              </Field>
            </div>

            <Field label="Email Address">
              {isEditing ? (
                <Input type="email" value={draft.email} onChange={update("email")} placeholder="Email address" />
              ) : (
                <Value val={saved.email} />
              )}
            </Field>

            <Field label="Phone Number">
              {isEditing ? (
                <Input type="tel" value={draft.phone} onChange={update("phone")} placeholder="+91 XXXXX XXXXX" />
              ) : (
                <Value val={saved.phone} />
              )}
            </Field>

            <Field label="Date of Birth">
              {isEditing ? (
                <Input type="date" value={draft.dob} onChange={update("dob")} />
              ) : (
                <Value val={formatDate(saved.dob)} />
              )}
            </Field>

            <Field label="Address">
              {isEditing ? (
                <Input value={draft.address} onChange={update("address")} placeholder="Enter your address" />
              ) : (
                <Value val={saved.address} />
              )}
            </Field>
          </div>

          {/* Save Button */}
          {isEditing && (
            <div className="px-7 pb-6">
              <button
                onClick={handleSave}
                className="w-full py-3 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Small reusable pieces ----

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
        {label}
      </label>
      {children}
    </div>
  );
}

function Value({ val }: { val: string }) {
  return (
    <div className={`text-sm py-2.5 border-b border-gray-100 min-h-[40px] flex items-center ${val ? "text-gray-900" : "text-gray-300 italic"}`}>
      {val || "Not provided"}
    </div>
  );
}

function Input({ type = "text", value, onChange, placeholder }: {
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="text-sm px-3.5 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:border-amber-400 focus:bg-white transition w-full"
    />
  );
}

function PencilIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  );
}