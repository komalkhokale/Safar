"use client";

import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ProfileForm {
  fullName: string;
  email: string;
  phone: string;
  timezone: string;
}

interface SecurityForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  twoFactor: boolean;
  sessionTimeout: string;
  loginAlerts: boolean;
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-[22px] w-[38px] shrink-0 cursor-pointer rounded-full border-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
        checked ? "bg-blue-500" : "bg-gray-200"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-[16px] w-[16px] rounded-full bg-white shadow transition-transform duration-200 mt-[3px] ${
          checked ? "translate-x-[19px]" : "translate-x-[3px]"
        }`}
      />
    </button>
  );
}

function FieldRow({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 last:pb-0 gap-4">
      <div className="min-w-0">
        <p className="text-sm text-gray-800">{label}</p>
        {hint && <p className="text-xs text-gray-400 mt-0.5">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 mb-4">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-4">
        {title}
      </p>
      {children}
    </div>
  );
}

const inputClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-gray-50 text-gray-800 w-52 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors";

const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-gray-50 text-gray-800 w-52 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors";

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ProfileSecuritySettings() {
  const [activeTab, setActiveTab] = useState<"profile" | "security">("profile");
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState<ProfileForm>({
    fullName: "Admin Safar",
    email: "admin@cognexiasafar.com",
    phone: "+91 98765 43210",
    timezone: "IST",
  });

  const [security, setSecurity] = useState<SecurityForm>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactor: true,
    sessionTimeout: "1h",
    loginAlerts: true,
  });

  const [errors, setErrors] = useState<Partial<SecurityForm & ProfileForm>>({});

  const validateSecurity = () => {
    const newErrors: Partial<SecurityForm> = {};
    if (security.newPassword && security.newPassword.length < 8) {
      newErrors.newPassword = "Minimum 8 characters required";
    }
    if (
      security.newPassword &&
      security.newPassword !== security.confirmPassword
    ) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (activeTab === "security" && !validateSecurity()) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex items-start py-4 px-4">
      <div className="w-full max-w-2xl">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-gray-900">Settings</h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage your profile and account security
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 bg-white border border-gray-100 rounded-xl p-1 mb-5 w-fit">
          {(["profile", "security"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 text-sm rounded-lg font-medium capitalize transition-colors ${
                activeTab === tab
                  ? "bg-blue-500 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab === "profile" ? "👤 Profile" : "🔒 Security"}
            </button>
          ))}
        </div>

        {/* ── Profile Tab ─────────────────────────────────────────────────── */}
        {activeTab === "profile" && (
          <div>
            {/* Avatar row */}
            <div className="bg-white border border-gray-100 rounded-xl p-5 mb-4 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-lg shrink-0">
                AS
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {profile.fullName}
                </p>
                <p className="text-xs text-gray-400">{profile.email}</p>
                <span className="mt-1 inline-block text-[11px] font-medium bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                  Super admin
                </span>
              </div>
            </div>

            <SectionCard title="Personal information">
              <FieldRow label="Full name">
                <input
                  className={inputClass}
                  value={profile.fullName}
                  onChange={(e) =>
                    setProfile({ ...profile, fullName: e.target.value })
                  }
                />
              </FieldRow>
              <FieldRow label="Email address">
                <input
                  className={inputClass}
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                />
              </FieldRow>
              <FieldRow label="Phone number">
                <input
                  className={inputClass}
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                />
              </FieldRow>
            <div className="flex items-center gap-3 mt-2">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 active:scale-95 text-white text-sm font-medium rounded-xl transition-all"
          >
            Save changes
          </button>
          {saved && (
            <span className="text-sm text-green-600 font-medium animate-fade-in">
              ✓ Saved successfully
            </span>
          )}
        </div>
            </SectionCard>
          </div>
        )}

        {/* ── Security Tab ─────────────────────────────────────────────────── */}
        {activeTab === "security" && (
          <div>
            <SectionCard title="Change password">
              <FieldRow label="Current password">
                <input
                  className={inputClass}
                  type="password"
                  placeholder="••••••••"
                  value={security.currentPassword}
                  onChange={(e) =>
                    setSecurity({ ...security, currentPassword: e.target.value })
                  }
                />
              </FieldRow>
              <FieldRow label="New password">
                <div>
                  <input
                    className={`${inputClass} ${
                      errors.newPassword ? "border-red-400" : ""
                    }`}
                    type="password"
                    placeholder="Min 8 characters"
                    value={security.newPassword}
                    onChange={(e) => {
                      setSecurity({ ...security, newPassword: e.target.value });
                      setErrors({ ...errors, newPassword: undefined });
                    }}
                  />
                  {errors.newPassword && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.newPassword}
                    </p>
                  )}
                </div>
              </FieldRow>
              <FieldRow label="Confirm new password">
                <div>
                  <input
                    className={`${inputClass} ${
                      errors.confirmPassword ? "border-red-400" : ""
                    }`}
                    type="password"
                    placeholder="Repeat password"
                    value={security.confirmPassword}
                    onChange={(e) => {
                      setSecurity({
                        ...security,
                        confirmPassword: e.target.value,
                      });
                      setErrors({ ...errors, confirmPassword: undefined });
                    }}
                  />
                  {errors.confirmPassword && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </FieldRow>
              <div className="flex items-center gap-3 mt-2">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 active:scale-95 text-white text-sm font-medium rounded-xl transition-all"
          >
            Save changes
          </button>
          {saved && (
            <span className="text-sm text-green-600 font-medium animate-fade-in">
              ✓ Saved successfully
            </span>
          )}
        </div>
            </SectionCard>

          
          </div>
        )}

        {/* Save button */}
        
      </div>
    </div>
  );
}