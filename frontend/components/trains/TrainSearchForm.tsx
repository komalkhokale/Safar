"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowRightLeft,
    ChevronDown,
    Radio,
} from "lucide-react";

import {
    BOOKING_TABS,
    TRIP_MODES,
    STATION_OPTIONS,
    TRAIN_CLASSES,
} from "./constants";
import { getTodayInputValue } from "./helpers";

function formatSearchCardDate(value: string): string {
    if (!value) return "";
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "short" }).format(date);
    const dayNumber = new Intl.DateTimeFormat("en-GB", { day: "numeric" }).format(date);
    const monthName = new Intl.DateTimeFormat("en-GB", { month: "short" }).format(date);

    return `${weekday}, ${dayNumber} ${monthName}, ${year}`;
}

interface DateFieldProps {
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    min?: string;
    inputRef: React.RefObject<HTMLInputElement | null>;
}

function DateField({ label, value, onChange, min, inputRef }: DateFieldProps) {
    const openPicker = () => {
        if (!inputRef?.current) return;
        const input = inputRef.current as HTMLInputElement & { showPicker?: () => void };

        if (typeof input.showPicker === "function") {
            input.showPicker();
            return;
        }

        input.focus();
        input.click();
    };

    return (
        <button
            type="button"
            onClick={openPicker}
            className="relative flex min-h-[62px] w-full flex-col justify-center rounded-2xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-left transition hover:border-[#c7d2fe]"
        >
            <span className="text-[0.82rem] font-medium text-[#64748b]">{label}</span>
            <span className="mt-0.5 text-[0.98rem] font-semibold text-[#111827]">
                {value ? formatSearchCardDate(value) : "Select date"}
            </span>
            <input
                ref={inputRef}
                type="date"
                value={value}
                onChange={onChange}
                min={min}
                className="absolute inset-0 z-10 cursor-pointer opacity-0"
                aria-label={label}
            />
        </button>
    );
}

interface StationInputProps {
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSelect: (value: string) => void;
    placeholder: string;
    suggestions: string[];
    isOpen: boolean;
    onFocus: () => void;
    onBlur: (e: React.FocusEvent<HTMLDivElement>) => void;
}

function StationInput({
    label,
    value,
    onChange,
    onSelect,
    placeholder,
    suggestions,
    isOpen,
    onFocus,
    onBlur,
}: StationInputProps) {
    return (
        <div className="relative" onBlur={onBlur}>
            <label className="flex min-h-[62px] flex-col justify-center rounded-2xl border border-[#e5e7eb] bg-white px-4 py-2.5 transition focus-within:border-[#c7d2fe]">
                <span className="text-[0.82rem] font-medium text-[#64748b]">{label}</span>
                <input
                    type="text"
                    value={value}
                    onChange={onChange}
                    onFocus={onFocus}
                    placeholder={placeholder}
                    autoComplete="off"
                    className="mt-0.5 w-full border-0 bg-transparent p-0 text-[0.98rem] font-semibold text-[#111827] outline-none placeholder:font-medium placeholder:text-[#94a3b8]"
                />
            </label>
            {isOpen && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_18px_34px_rgba(15,23,42,0.12)]">
                    <div className="max-h-64 overflow-y-auto py-2">
                        {suggestions.length ? (
                            suggestions.map((station) => (
                                <button
                                    key={station}
                                    type="button"
                                    onClick={() => onSelect(station)}
                                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-[#111827] transition hover:bg-[#f8fafc]"
                                >
                                    <span className="font-medium">{station}</span>
                                    <span className="ml-3 text-xs text-[#64748b]">Select</span>
                                </button>
                            ))
                        ) : (
                            <p className="px-4 py-3 text-sm text-[#64748b]">No matching stations found.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function TrainSearchForm() {
    const router = useRouter();
    const [selectedTripMode, setSelectedTripMode] = useState<string>(TRIP_MODES[1]);
    const [classMenuOpen, setClassMenuOpen] = useState(false);
    const [activeStationField, setActiveStationField] = useState<"from" | "to" | null>(null);
    const [searchError, setSearchError] = useState("");
    const [minTravelDate] = useState(getTodayInputValue);
    const departInputRef = useRef<HTMLInputElement>(null);

    const [formData, setFormData] = useState({
        from: "New Delhi (NDLS)",
        to: "Kanpur Central (CNB)",
        travelDate: "2026-05-19",
        trainClass: "ALL",
        flexible: true,
    });

    const selectedClass =
        TRAIN_CLASSES.find((item) => item.code === formData.trainClass) ?? TRAIN_CLASSES[0];

    const getStationSuggestions = (query: string, otherFieldValue: string): string[] => {
        const normalizedQuery = query.trim().toLowerCase();
        const normalizedOther = otherFieldValue.trim().toLowerCase();
        return STATION_OPTIONS.filter((s) => s.toLowerCase() !== normalizedOther)
            .filter((s) => !normalizedQuery || s.toLowerCase().includes(normalizedQuery))
            .slice(0, 7);
    };

    const fromSuggestions = getStationSuggestions(formData.from, formData.to);
    const toSuggestions = getStationSuggestions(formData.to, formData.from);

    const clearErrors = () => setSearchError("");

    const handleFieldChange =
        (field: keyof typeof formData) =>
            (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                const value = e.target.type === "checkbox"
                    ? (e.target as HTMLInputElement).checked
                    : e.target.value;
                setFormData((current) => ({ ...current, [field]: value }));
                setClassMenuOpen(false);
                setActiveStationField(null);
                clearErrors();
            };

    const handleStationInputChange =
        (field: "from" | "to") => (e: React.ChangeEvent<HTMLInputElement>) => {
            setFormData((current) => ({ ...current, [field]: e.target.value }));
            setClassMenuOpen(false);
            setActiveStationField(field);
            clearErrors();
        };

    const handleStationSelect = (field: "from" | "to", value: string) => {
        setFormData((current) => ({ ...current, [field]: value }));
        setActiveStationField(null);
        clearErrors();
    };

    const handleClassSelect = (classCode: string) => {
        setFormData((current) => ({ ...current, trainClass: classCode }));
        setClassMenuOpen(false);
        clearErrors();
    };

    const handleSwapStations = () => {
        setFormData((current) => ({ ...current, from: current.to, to: current.from }));
        setActiveStationField(null);
        clearErrors();
    };

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const from = formData.from.trim();
        const to = formData.to.trim();

        if (!from || !to || !formData.travelDate) {
            setSearchError("Please fill From, To, and Depart date before searching.");
            return;
        }

        if (from.toLowerCase() === to.toLowerCase()) {
            setSearchError("From and To stations must be different.");
            return;
        }

        setClassMenuOpen(false);
        setActiveStationField(null);
        clearErrors();

        const params = new URLSearchParams({
            from,
            to,
            travelDate: formData.travelDate,
            trainClass: formData.trainClass,
            direct: String(formData.flexible),
            tripMode: selectedTripMode,
        });
        router.push(`/trains/results?${params.toString()}`);
    };

    return (
        <div className="rounded-[22px] bg-white p-4 text-[#111827] shadow-[0_22px_48px_rgba(15,23,42,0.14)] sm:p-5">
            <div className="flex flex-wrap gap-2">
                {TRIP_MODES.map((mode) => (
                    <button
                        key={mode}
                        type="button"
                        onClick={() => setSelectedTripMode(mode)}
                        className={`rounded-full px-5 py-2 text-[13px] font-semibold transition ${selectedTripMode === mode
                            ? "bg-[#EEF3FF] text-[#3B5BDB]"
                            : "bg-white text-[#64748b] ring-1 ring-[#e5e7eb] hover:text-[#3B5BDB]"
                            }`}
                    >
                        {mode}
                    </button>
                ))}
            </div>

            <form className="mt-3.5" onSubmit={handleSearch}>
                <div className="grid gap-3 lg:grid-cols-[1.12fr_48px_1.12fr_0.95fr_0.95fr] lg:items-start">
                    <StationInput
                        label="From"
                        value={formData.from}
                        onChange={handleStationInputChange("from")}
                        onSelect={(value) => handleStationSelect("from", value)}
                        placeholder="Enter boarding station"
                        suggestions={fromSuggestions}
                        isOpen={activeStationField === "from"}
                        onFocus={() => setActiveStationField("from")}
                        onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget)) setActiveStationField(null);
                        }}
                    />

                    <div className="flex items-center justify-center lg:pt-2.5">
                        <button
                            type="button"
                            onClick={handleSwapStations}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#2563eb] transition hover:border-[#c7d2fe] hover:bg-[#EEF3FF]"
                            aria-label="Swap origin and destination"
                        >
                            <ArrowRightLeft className="h-4 w-4" />
                        </button>
                    </div>

                    <StationInput
                        label="To"
                        value={formData.to}
                        onChange={handleStationInputChange("to")}
                        onSelect={(value) => handleStationSelect("to", value)}
                        placeholder="Enter destination station"
                        suggestions={toSuggestions}
                        isOpen={activeStationField === "to"}
                        onFocus={() => setActiveStationField("to")}
                        onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget)) setActiveStationField(null);
                        }}
                    />

                    <DateField
                        label="Depart"
                        min={minTravelDate}
                        value={formData.travelDate}
                        onChange={handleFieldChange("travelDate") as (e: React.ChangeEvent<HTMLInputElement>) => void}
                        inputRef={departInputRef}
                    />

                    <div
                        className="relative"
                        onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget)) setClassMenuOpen(false);
                        }}
                    >
                        <button
                            type="button"
                            onClick={() => {
                                setActiveStationField(null);
                                setClassMenuOpen((current) => !current);
                            }}
                            className="flex min-h-[62px] w-full flex-col justify-center rounded-2xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-left transition hover:border-[#c7d2fe]"
                            aria-expanded={classMenuOpen}
                            aria-label="Choose train class"
                        >
                            <span className="text-[0.82rem] font-medium text-[#64748b]">Class</span>
                            <span className="mt-0.5 flex items-center justify-between gap-3">
                                <span className="text-[0.98rem] font-semibold text-[#111827]">
                                    {selectedClass.label}
                                </span>
                                <ChevronDown
                                    className={`h-4 w-4 shrink-0 text-[#64748b] transition ${classMenuOpen ? "rotate-180" : ""}`}
                                />
                            </span>
                        </button>
                        {classMenuOpen && (
                            <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_18px_34px_rgba(15,23,42,0.12)]">
                                <div className="max-h-72 overflow-y-auto py-1">
                                    {TRAIN_CLASSES.map((item) => (
                                        <button
                                            key={item.code}
                                            type="button"
                                            onClick={() => handleClassSelect(item.code)}
                                            className={`flex w-full items-center justify-between px-4 py-3 text-left transition ${formData.trainClass === item.code
                                                ? "bg-[#EEF3FF] text-[#3B5BDB]"
                                                : "text-[#111827] hover:bg-[#f8fafc]"
                                                }`}
                                        >
                                            <span className="text-sm font-medium">{item.label}</span>
                                            <span className="ml-3 text-xs text-[#64748b]">{item.code}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-3 grid gap-3 rounded-[20px] border border-[#e5e7eb] bg-white p-3 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div className="min-w-0 px-1 py-1">
                        <label className="inline-flex cursor-pointer items-center gap-3 text-base text-[#111827]">
                            <input
                                type="checkbox"
                                checked={formData.flexible}
                                onChange={handleFieldChange("flexible") as (e: React.ChangeEvent<HTMLInputElement>) => void}
                                className="sr-only"
                            />
                            <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${formData.flexible ? "border-[#bfdbfe] bg-[#eff6ff]" : "border-[#e5e7eb] bg-white"
                                    }`}
                            >
                                <Radio
                                    className={`h-4 w-4 ${formData.flexible ? "text-[#2563eb]" : "text-[#64748b]"}`}
                                />
                            </span>
                            <span className="text-[0.98rem] font-semibold text-[#374151]">Direct trains only</span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="inline-flex min-h-[47px] w-full items-center justify-center rounded-xl bg-[#2563eb] px-7 py-3 text-[0.98rem] font-semibold text-white transition hover:bg-[#1d4ed8] lg:w-auto"
                    >
                        Search
                    </button>
                </div>

                {searchError && (
                    <p className="mt-4 text-sm font-medium text-rose-600">{searchError}</p>
                )}
            </form>
        </div>
    );
}

export function BookingTabsStrip() {
    return (
        <div className="flex flex-col gap-5 border-b border-slate-200/80 pb-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
                {BOOKING_TABS.map((tab, index) => (
                    <button
                        key={tab}
                        type="button"
                        className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition ${index === 0
                            ? "bg-blue-100 text-blue-700"
                            : "text-slate-700 hover:bg-white/90"
                            }`}
                    >
                        {index === 0 ? (
                            <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-blue-500" />
                        ) : (
                            <span className="mr-2 inline-block h-3 w-3 rounded-full border border-slate-400" />
                        )}
                        {tab}
                    </button>
                ))}
            </div>
        </div>
    );
}
