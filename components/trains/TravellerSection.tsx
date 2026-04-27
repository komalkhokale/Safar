"use client";

import { CirclePlus, Trash2 } from "lucide-react";
import { BERTH_OPTIONS, FOOD_OPTIONS } from "./constants";

export interface TravellerForm {
    id: number;
    fullName: string;
    age: string;
    gender: string;
    berthPreference: string;
    foodPreference: string;
}

interface TravellerSectionProps {
    travellers: TravellerForm[];
    travellerCount: number;
    validationErrors: Record<number, string>;
    globalError?: string;
    onAdd: () => void;
    onRemove: (id: number) => void;
    onUpdate: (id: number, field: keyof TravellerForm, value: string) => void;
}

export default function TravellerSection({
    travellers,
    travellerCount,
    validationErrors,
    globalError,
    onAdd,
    onRemove,
    onUpdate,
}: TravellerSectionProps) {
    const slotsRemaining = Math.max(travellerCount - travellers.length, 0);

    return (
        <div className="space-y-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.05)] sm:p-6">
            {/* Title */}
            <div>
                <h3 className="text-[1.85rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                    Add Travellers &amp; Preferences
                </h3>
                {globalError && (
                    <p className="mt-3 inline-flex rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                        {globalError}
                    </p>
                )}
            </div>

            {/* Add traveller button */}
            <button
                type="button"
                onClick={onAdd}
                className="flex w-full items-center gap-3 rounded-2xl border border-slate-300 px-5 py-4 text-left text-[1.02rem] font-semibold text-[#1681FF] transition hover:border-[#1681FF]/40 hover:bg-blue-50"
            >
                <CirclePlus className="h-5 w-5" />
                ADD TRAVELLER
            </button>

            {/* Login to load saved passengers */}
            <div className="rounded-2xl bg-[#FFF2D8] px-5 py-4 text-sm text-slate-700">
                <div className="flex items-center justify-between gap-3">
                    <span>Login to see saved passenger list</span>
                    <button type="button" className="font-semibold text-slate-900">
                        Login
                    </button>
                </div>
            </div>

            {/* Slots remaining */}
            {slotsRemaining > 0 && (
                <p className="text-sm text-slate-500">
                    Traveller slots remaining for this booking: {slotsRemaining}
                </p>
            )}

            {/* Traveller rows */}
            <div className="space-y-4">
                {travellers.map((traveller, index) => (
                    <div
                        key={traveller.id}
                        className="rounded-3xl border border-slate-200 p-4 sm:p-5"
                    >
                        {/* Row header */}
                        <div className="flex items-center justify-between gap-3">
                            <h4 className="text-lg font-semibold text-slate-950">
                                Traveller {index + 1}
                            </h4>
                            <button
                                type="button"
                                onClick={() => onRemove(traveller.id)}
                                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 hover:border-red-200 hover:text-red-500"
                            >
                                <Trash2 className="h-4 w-4" />
                                Remove
                            </button>
                        </div>

                        {/* Fields */}
                        <div className="mt-4 grid gap-4 md:grid-cols-2">
                            {/* Full name */}
                            <label className="block">
                                <span className="mb-2 block text-sm font-medium text-slate-700">Full name</span>
                                <input
                                    value={traveller.fullName}
                                    onChange={(e) => onUpdate(traveller.id, "fullName", e.target.value)}
                                    className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                                    placeholder="Enter traveller name"
                                />
                            </label>

                            {/* Age + Gender */}
                            <div className="grid gap-4 sm:grid-cols-2">
                                <label className="block">
                                    <span className="mb-2 block text-sm font-medium text-slate-700">Age</span>
                                    <input
                                        value={traveller.age}
                                        onChange={(e) =>
                                            onUpdate(traveller.id, "age", e.target.value.replace(/[^\d]/g, ""))
                                        }
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                                        placeholder="Age"
                                    />
                                </label>

                                <label className="block">
                                    <span className="mb-2 block text-sm font-medium text-slate-700">Gender</span>
                                    <select
                                        value={traveller.gender}
                                        onChange={(e) => onUpdate(traveller.id, "gender", e.target.value)}
                                        className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                                    >
                                        <option value="">Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </label>
                            </div>

                            {/* Berth preference */}
                            <label className="block">
                                <span className="mb-2 block text-sm font-medium text-slate-700">
                                    Berth preference
                                </span>
                                <select
                                    value={traveller.berthPreference}
                                    onChange={(e) => onUpdate(traveller.id, "berthPreference", e.target.value)}
                                    className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                                >
                                    {BERTH_OPTIONS.map((opt) => (
                                        <option key={opt} value={opt}>
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            {/* Food preference */}
                            <label className="block">
                                <span className="mb-2 block text-sm font-medium text-slate-700">
                                    Food preference
                                </span>
                                <select
                                    value={traveller.foodPreference}
                                    onChange={(e) => onUpdate(traveller.id, "foodPreference", e.target.value)}
                                    className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                                >
                                    {FOOD_OPTIONS.map((opt) => (
                                        <option key={opt} value={opt}>
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>

                        {/* Row validation error */}
                        {validationErrors[traveller.id] && (
                            <p className="mt-3 text-sm text-red-600">{validationErrors[traveller.id]}</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}