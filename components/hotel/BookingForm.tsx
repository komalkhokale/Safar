"use client";
// ============================================================
// components/hotel/BookingForm.tsx
// ============================================================

import { useState } from "react";
import { BookingDetails } from "@/data/hotelTypes";

interface BookingFormProps {
    hotel: {
        amenities: { icon: string; label: string }[];
        policies: {
            checkIn: string;
            checkOut: string;
            pets: boolean;
            smoking: boolean;
            parties: boolean;
        };
    };
    initialData?: Partial<BookingDetails>;
    onSubmit: (data: Partial<BookingDetails>) => void;
    isSubmitting?: boolean;
}

export default function BookingForm({
    hotel,
    initialData = {},
    onSubmit,
    isSubmitting = false,
}: BookingFormProps) {
    const [form, setForm] = useState<Partial<BookingDetails>>({
        bedOption: "2 separate beds",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        cardName: "",
        cardNumber: "",
        cardExpiry: "",
        cardCvc: "",
        ...initialData,
    });

    function set(key: keyof BookingDetails, val: string) {
        setForm((prev) => ({ ...prev, [key]: val }));
    }

    function handleSubmit() {
        // Basic validation
        if (!form.firstName || !form.lastName || !form.email || !form.phone) {
            alert("Please fill in all personal details.");
            return;
        }
        if (!form.cardName || !form.cardNumber || !form.cardExpiry || !form.cardCvc) {
            alert("Please fill in all payment details.");
            return;
        }
        onSubmit(form);
    }

    return (
        <div className="space-y-6">
            {/* Step 1: Property amenities */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <h2 className="font-bold text-gray-900 mb-3">Step 1:</h2>
                <p className="text-sm font-semibold text-gray-700 mb-2">Property amenities</p>
                <div className="flex flex-wrap gap-4 mb-4">
                    {hotel.amenities.map((a) => (
                        <span key={a.label} className="flex items-center gap-1.5 text-sm text-gray-600">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {a.label}
                        </span>
                    ))}
                </div>

                <p className="text-xs font-semibold text-gray-600 mb-1">Breakfast included</p>

                <div className="mt-3">
                    <label className="block text-sm text-gray-600 mb-1">Choose bed option</label>
                    <select
                        value={form.bedOption}
                        onChange={(e) => set("bedOption", e.target.value)}
                        className="w-60 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option>2 separate beds</option>
                        <option>1 king size bed</option>
                        <option>1 queen size bed</option>
                    </select>
                </div>
            </section>

            {/* Step 2: Personal data */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <h2 className="font-bold text-gray-900 mb-3">Step 2:</h2>
                <p className="text-sm font-semibold text-gray-700 mb-4">Personal data</p>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">First and Last name</label>
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={form.firstName}
                                onChange={(e) => set("firstName", e.target.value)}
                                placeholder="e.g. Maria"
                                className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="text"
                                value={form.lastName}
                                onChange={(e) => set("lastName", e.target.value)}
                                placeholder="e.g. Loit"
                                className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Email address</label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => set("email", e.target.value)}
                            placeholder="email@email.com"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Phone number</label>
                        <input
                            type="tel"
                            value={form.phone}
                            onChange={(e) => set("phone", e.target.value)}
                            placeholder="+25 001 254 557"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
            </section>

            {/* Step 3: Payment */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <h2 className="font-bold text-gray-900 mb-3">Step 3:</h2>
                <p className="text-sm font-semibold text-gray-700 mb-4">Payment details</p>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Name on card</label>
                        <input
                            type="text"
                            value={form.cardName}
                            onChange={(e) => set("cardName", e.target.value)}
                            placeholder="e.g. Maria Loit"
                            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Card number</label>
                        <input
                            type="text"
                            value={form.cardNumber}
                            onChange={(e) => {
                                const val = e.target.value.replace(/\D/g, "").slice(0, 16);
                                const formatted = val.replace(/(.{4})/g, "$1 ").trim();
                                set("cardNumber", formatted);
                            }}
                            placeholder="•••• •••• •••• ••••"
                            maxLength={19}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                        />
                    </div>

                    <div className="flex gap-3">
                        <div className="flex-1">
                            <label className="block text-sm text-gray-600 mb-1">Valid until</label>
                            <input
                                type="text"
                                value={form.cardExpiry}
                                onChange={(e) => {
                                    let val = e.target.value.replace(/\D/g, "").slice(0, 4);
                                    if (val.length >= 3) val = val.slice(0, 2) + "/" + val.slice(2);
                                    set("cardExpiry", val);
                                }}
                                placeholder="MM/YY"
                                maxLength={5}
                                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="w-28">
                            <label className="block text-sm text-gray-600 mb-1">CVC</label>
                            <input
                                type="text"
                                value={form.cardCvc}
                                onChange={(e) => set("cardCvc", e.target.value.replace(/\D/g, "").slice(0, 3))}
                                placeholder="•••"
                                maxLength={3}
                                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* House rules */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <h2 className="font-bold text-gray-900 mb-3">House rules</h2>
                <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                        <p className="text-xs text-gray-500 font-semibold mb-0.5">Check-in time</p>
                        <p className="text-sm text-gray-800">{hotel.policies.checkIn}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-semibold mb-0.5">Check-out time</p>
                        <p className="text-sm text-gray-800">{hotel.policies.checkOut}</p>
                    </div>
                </div>
                <p className="text-xs text-gray-500 font-semibold mb-2">Serene</p>
                <div className="flex flex-wrap gap-4">
                    {!hotel.policies.pets && (
                        <span className="flex items-center gap-1.5 text-sm text-gray-600">
                            <span className="text-red-500">✕</span> No pets allowed
                        </span>
                    )}
                    {!hotel.policies.smoking && (
                        <span className="flex items-center gap-1.5 text-sm text-gray-600">
                            <span className="text-red-500">✕</span> No smoking
                        </span>
                    )}
                    {!hotel.policies.parties && (
                        <span className="flex items-center gap-1.5 text-sm text-gray-600">
                            <span className="text-red-500">✕</span> No partying
                        </span>
                    )}
                </div>
            </section>
        </div>
    );
}