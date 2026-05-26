"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUserProfile, updateUserProfile } from "@/src/api";
import { isLoggedIn } from "@/lib/auth";
import { useCurrentUser } from "@/lib/use-current-user";

type Gender = "male" | "female";

interface ProfileForm {
  firstName: string;
  surname: string;
  gender: Gender;
  nationality: string;
  dateOfBirth: string;
  emailAddress: string;
  countryCode: string;
  phoneNumber: string;
}

interface ProfileResponse {
  firstName?: string | null;
  lastName?: string | null;
  dob?: string | null;
  email?: string | null;
  phone?: string | null;
}

const NATIONALITIES = [
  "India",
  "United States",
  "United Kingdom",
  "Australia",
  "Canada",
  "Germany",
  "France",
  "Singapore",
  "UAE",
  "Other",
];

const COUNTRY_CODES = [
  { code: "+91", country: "IN" },
  { code: "+1", country: "US" },
  { code: "+44", country: "UK" },
  { code: "+61", country: "AU" },
  { code: "+65", country: "SG" },
  { code: "+971", country: "UAE" },
];

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-blue-500"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string) {
  return /^\d{7,15}$/.test(phone);
}

function Page() {

  const router = useRouter();
  const { refresh } = useCurrentUser();
  const [form, setForm] = useState<ProfileForm>({
    firstName: "",
    surname: "",
    gender: "male",
    nationality: "India",
    dateOfBirth: "",
    emailAddress: "",
    countryCode: "+91",
    phoneNumber: "",
  });
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/auth");
      return;
    }

    let active = true;

    const loadProfile = async () => {
      try {
        const response = await getUserProfile<ProfileResponse>();

        if (!active) return;

        const phone = response.phone ?? "";
        const matchedCode =
          COUNTRY_CODES.find((item) => phone.startsWith(item.code))?.code ?? "+91";
        const normalizedPhone = phone.startsWith(matchedCode)
          ? phone.slice(matchedCode.length)
          : phone;

        setForm((prev) => ({
          ...prev,
          firstName: response.firstName ?? "",
          surname: response.lastName ?? "",
          dateOfBirth: response.dob ?? "",
          emailAddress: response.email ?? "",
          countryCode: matchedCode,
          phoneNumber: normalizedPhone,
        }));
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load profile.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadProfile();

    return () => {
      active = false;
    };
  }, [router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setSaved(false);
    setError("");
  };

  const handleGender = (gender: Gender) => {
    setForm((prev) => ({ ...prev, gender }));
    setSaved(false);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await updateUserProfile({
        firstName: form.firstName,
        lastName: form.surname,
        email: form.emailAddress,
        phone: form.phoneNumber,
        dob: form.dateOfBirth || null,
        address: "",
      });

      await refresh();
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const firstNameValid = form.firstName.trim().length > 0;
  const surnameValid = form.surname.trim().length > 0;
  const dobValid = form.dateOfBirth.trim().length > 0;
  const emailValid = isValidEmail(form.emailAddress);
  const phoneValid = isValidPhone(form.phoneNumber);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden p-10 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-gray-200 border-t-blue-500 animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 pt-6 pb-2">
              <h1 className="text-xl font-semibold text-gray-900">
                Personal Info
              </h1>
            </div>

            <div className="px-6 py-4">
              <h2 className="text-base font-semibold text-gray-800 mb-1">
                Personal Details
              </h2>
              <p className="text-xs text-gray-500 mb-5">
                *All fields are mandatory. Enter exactly as they appear in
                passport/ID to avoid check-in complications.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    First Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent pr-9"
                    />
                    {firstNameValid && (
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2">
                        <CheckIcon />
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Surname (Last Name)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="surname"
                      value={form.surname}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent pr-9"
                    />
                    {surnameValid && (
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2">
                        <CheckIcon />
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs text-gray-500 mb-2">
                  Gender
                </label>
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <button
                      type="button"
                      onClick={() => handleGender("male")}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        form.gender === "male"
                          ? "border-blue-500"
                          : "border-gray-400"
                      }`}
                    >
                      {form.gender === "male" && (
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 block" />
                      )}
                    </button>
                    <span className="text-sm text-gray-800">Male</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <button
                      type="button"
                      onClick={() => handleGender("female")}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        form.gender === "female"
                          ? "border-blue-500"
                          : "border-gray-400"
                      }`}
                    >
                      {form.gender === "female" && (
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 block" />
                      )}
                    </button>
                    <span className="text-sm text-gray-800">Female</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Nationality
                  </label>
                  <div className="relative">
                    <select
                      name="nationality"
                      value={form.nationality}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent appearance-none pr-8 bg-white"
                    >
                      {NATIONALITIES.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Date Of Birth
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="dateOfBirth"
                      value={form.dateOfBirth}
                      onChange={handleChange}
                      placeholder="DD/MM/YYYY"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent pr-9"
                    />
                    {dobValid && (
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2">
                        <CheckIcon />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 mx-0" />

            <div className="px-6 py-4">
              <h2 className="text-base font-semibold text-gray-800 mb-1">
                Contact Information
              </h2>
              <p className="text-xs text-gray-500 mb-5">
                All fields are mandatory. Filling out your contact information
                for a smoother booking experience.
              </p>

              <div className="flex flex-row gap-3 items-end">
                <div className="flex-1">
                  <label className="block text-xs text-gray-500 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      name="emailAddress"
                      value={form.emailAddress}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent pr-9"
                    />
                    {emailValid && (
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2">
                        <CheckIcon />
                      </span>
                    )}
                  </div>
                </div>

                <div className="w-24 shrink-0">
                  <label className="block text-xs text-gray-500 mb-1">
                    Country Code
                  </label>
                  <div className="relative">
                    <select
                      name="countryCode"
                      value={form.countryCode}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent appearance-none pr-8 bg-white"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="flex-1">
                  <label className="block text-xs text-gray-500 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={form.phoneNumber}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent pr-9"
                    />
                    {phoneValid && (
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2">
                        <CheckIcon />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold text-sm px-6 py-2.5 rounded-lg transition-colors duration-150 shadow-sm disabled:opacity-70"
              >
                {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
              </button>
            </div>
            {error && (
              <div className="px-6 pb-4">
                <p className="text-sm text-red-500">{error}</p>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Page;
