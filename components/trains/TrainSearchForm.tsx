"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowRightLeft,
    CalendarDays,
    CheckCircle2,
    ChevronDown,
    Search,
    Users,
} from "lucide-react";

import {
    BOOKING_TABS,
    TRIP_MODES,
    TRAVELLER_OPTIONS,
    PAYMENT_OPTIONS,
    STATION_OPTIONS,
    TRAIN_CLASSES,
} from "./constants";
import { getTodayInputValue, formatTravelDate } from "./helpers";

// ─── Sub-components ───────────────────────────────────────────────────────────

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
        if (typeof (inputRef.current as HTMLInputElement & { showPicker?: () => void }).showPicker === "function") {
            (inputRef.current as HTMLInputElement & { showPicker: () => void }).showPicker();
            return;
        }
        inputRef.current.focus();
        inputRef.current.click();
    };

    return (
        <button
            type="button"
            onClick={openPicker}
            className="relative flex min-h-[54px] w-full flex-col justify-center rounded-[18px] border border-slate-200 bg-white px-3.5 py-2 text-left transition hover:border-blue-300"
        >
            <span className="text-[0.82rem] font-medium text-slate-500">{label}</span>
            <span className="mt-0.5 text-[0.98rem] font-semibold text-slate-950">
                {value ? formatTravelDate(value) : "Select date"}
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
            <label className="flex min-h-[54px] flex-col justify-center rounded-[18px] border border-slate-200 bg-white px-3.5 py-2 transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100">
                <span className="text-[0.82rem] font-medium text-slate-500">{label}</span>
                <input
                    type="text"
                    value={value}
                    onChange={onChange}
                    onFocus={onFocus}
                    placeholder={placeholder}
                    autoComplete="off"
                    className="mt-0.5 w-full border-0 bg-transparent p-0 text-[0.98rem] font-semibold text-slate-950 outline-none placeholder:font-medium placeholder:text-slate-300"
                />
            </label>
            {isOpen && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
                    <div className="max-h-64 overflow-y-auto py-2">
                        {suggestions.length ? (
                            suggestions.map((station) => (
                                <button
                                    key={station}
                                    type="button"
                                    onClick={() => onSelect(station)}
                                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-50"
                                >
                                    <span className="font-medium text-slate-900">{station}</span>
                                    <span className="ml-3 text-xs text-slate-400">Select</span>
                                </button>
                            ))
                        ) : (
                            <p className="px-4 py-3 text-sm text-slate-500">No matching stations found.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

interface SelectChipProps {
    icon: React.ElementType;
    label: string;
    value: string;
    displayValue?: string;
    options: readonly string[];
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

function SelectChip({ icon: Icon, label, value, displayValue, options, onChange }: SelectChipProps) {
    return (
        <label className="relative flex min-h-[52px] w-full min-w-0 items-center gap-3 rounded-[18px] border border-slate-200 bg-white px-3.5 pr-9 text-left transition hover:border-blue-300 sm:min-w-[172px]">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Icon className="h-3.5 w-3.5" />
            </span>
            <span className="min-w-0">
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {label}
                </span>
                <span className="mt-0.5 block truncate text-[0.95rem] font-semibold text-slate-900">
                    {displayValue ?? value}
                </span>
            </span>
            <ChevronDown className="ml-auto h-4 w-4 shrink-0 text-slate-500" />
            <select
                aria-label={label}
                value={value}
                onChange={onChange}
                className="absolute inset-0 cursor-pointer opacity-0"
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </label>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────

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
        travelDate: getTodayInputValue(),
        trainClass: "ALL",
        travellers: "1 Adult",
        payment: "UPI",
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
                setFormData((c) => ({ ...c, [field]: value }));
                setClassMenuOpen(false);
                setActiveStationField(null);
                clearErrors();
            };

    const handleStationInputChange =
        (field: "from" | "to") => (e: React.ChangeEvent<HTMLInputElement>) => {
            setFormData((c) => ({ ...c, [field]: e.target.value }));
            setClassMenuOpen(false);
            setActiveStationField(field);
            clearErrors();
        };

    const handleStationSelect = (field: "from" | "to", value: string) => {
        setFormData((c) => ({ ...c, [field]: value }));
        setActiveStationField(null);
        clearErrors();
    };

    const handleClassSelect = (classCode: string) => {
        setFormData((c) => ({ ...c, trainClass: classCode }));
        setClassMenuOpen(false);
        clearErrors();
    };

    const handleSwapStations = () => {
        setFormData((c) => ({ ...c, from: c.to, to: c.from }));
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
            travellers: formData.travellers,
            payment: formData.payment,
            direct: String(formData.flexible),
            tripMode: selectedTripMode,
        });
        router.push(`/trains/results?${params.toString()}`);
    };

    return (
        <div className="rounded-[24px] border border-slate-200/90 bg-white/98 p-3.5 shadow-[0_20px_48px_rgba(15,23,42,0.16)] backdrop-blur-sm sm:p-4">
            {/* Trip mode tabs */}
            <div className="flex flex-wrap gap-2">
                {TRIP_MODES.map((mode) => (
                    <button
                        key={mode}
                        type="button"
                        onClick={() => setSelectedTripMode(mode)}
                        className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${selectedTripMode === mode
                                ? "bg-blue-100 text-blue-700 shadow-sm"
                                : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                            }`}
                    >
                        {mode}
                    </button>
                ))}
            </div>

            {/* Search form */}
            <form className="mt-3.5" onSubmit={handleSearch}>
                <div className="grid gap-2.5 lg:grid-cols-[1.12fr_auto_1.12fr_0.95fr_0.95fr] lg:items-start">
                    {/* From */}
                    <StationInput
                        label="From"
                        value={formData.from}
                        onChange={handleStationInputChange("from")}
                        onSelect={(v) => handleStationSelect("from", v)}
                        placeholder="Enter boarding station"
                        suggestions={fromSuggestions}
                        isOpen={activeStationField === "from"}
                        onFocus={() => setActiveStationField("from")}
                        onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget)) setActiveStationField(null);
                        }}
                    />

                    {/* Swap button */}
                    <div className="flex items-center justify-center lg:pt-1">
                        <button
                            type="button"
                            onClick={handleSwapStations}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50"
                            aria-label="Swap origin and destination"
                        >
                            <ArrowRightLeft className="h-4 w-4" />
                        </button>
                    </div>

                    {/* To */}
                    <StationInput
                        label="To"
                        value={formData.to}
                        onChange={handleStationInputChange("to")}
                        onSelect={(v) => handleStationSelect("to", v)}
                        placeholder="Enter destination station"
                        suggestions={toSuggestions}
                        isOpen={activeStationField === "to"}
                        onFocus={() => setActiveStationField("to")}
                        onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget)) setActiveStationField(null);
                        }}
                    />

                    {/* Date */}
                    <DateField
                        label="Depart"
                        min={minTravelDate}
                        value={formData.travelDate}
                        onChange={handleFieldChange("travelDate") as (e: React.ChangeEvent<HTMLInputElement>) => void}
                        inputRef={departInputRef}
                    />

                    {/* Class picker */}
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
                                setClassMenuOpen((c) => !c);
                            }}
                            className="flex min-h-[54px] w-full flex-col justify-center rounded-[18px] border border-slate-200 bg-white px-3.5 py-2 text-left transition hover:border-blue-300"
                            aria-expanded={classMenuOpen}
                            aria-label="Choose train class"
                        >
                            <span className="text-[0.82rem] font-medium text-slate-500">Class</span>
                            <span className="mt-0.5 flex items-center justify-between gap-3">
                                <span className="text-[0.98rem] font-semibold text-slate-950">
                                    {selectedClass.label}
                                </span>
                                <ChevronDown
                                    className={`h-4 w-4 shrink-0 text-slate-500 transition ${classMenuOpen ? "rotate-180" : ""}`}
                                />
                            </span>
                        </button>
                        {classMenuOpen && (
                            <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
                                <div className="max-h-72 overflow-y-auto py-1">
                                    {TRAIN_CLASSES.map((item) => (
                                        <button
                                            key={item.code}
                                            type="button"
                                            onClick={() => handleClassSelect(item.code)}
                                            className={`flex w-full items-center justify-between px-4 py-3 text-left transition ${formData.trainClass === item.code
                                                    ? "bg-blue-50 text-blue-700"
                                                    : "text-slate-700 hover:bg-slate-50"
                                                }`}
                                        >
                                            <span className="text-sm font-medium">{item.label}</span>
                                            <span className="ml-3 text-xs text-slate-400">{item.code}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Second row */}
                <div className="mt-2.5 rounded-[22px] border border-slate-200 bg-slate-50/85 p-2.5">
                    <div className="grid gap-2.5 lg:grid-cols-[minmax(0,1.15fr)_minmax(170px,0.78fr)_minmax(170px,0.78fr)_auto] lg:items-center">
                        {/* Direct trains checkbox */}
                        <div className="min-w-0 rounded-[16px] bg-white/70 px-3.5 py-2.5">
                            <label className="inline-flex cursor-pointer items-center gap-2.5 text-base text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={formData.flexible}
                                    onChange={handleFieldChange("flexible") as (e: React.ChangeEvent<HTMLInputElement>) => void}
                                    className="sr-only"
                                />
                                <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${formData.flexible ? "border-blue-500 bg-blue-50" : "border-slate-400 bg-white"
                                        }`}
                                >
                                    {formData.flexible && <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />}
                                </span>
                                <span className="text-[0.98rem] font-semibold">Direct trains only</span>
                            </label>
                            <p className="pl-7 pt-1 text-[0.92rem] leading-6 text-slate-500">
                                Keep your results focused on simpler routes with fewer stop changes.
                            </p>
                        </div>

                        <SelectChip
                            icon={Users}
                            value={formData.travellers}
                            label="Travellers"
                            options={TRAVELLER_OPTIONS}
                            onChange={handleFieldChange("travellers") as (e: React.ChangeEvent<HTMLSelectElement>) => void}
                        />
                        <SelectChip
                            icon={CalendarDays}
                            value={formData.payment}
                            label="Payment"
                            options={PAYMENT_OPTIONS}
                            onChange={handleFieldChange("payment") as (e: React.ChangeEvent<HTMLSelectElement>) => void}
                        />
                        <button
                            type="submit"
                            className="inline-flex h-[52px] w-full items-center justify-center rounded-[18px] bg-[#2563eb] px-6 text-[0.98rem] font-semibold text-white shadow-[0_14px_28px_rgba(37,99,235,0.26)] transition hover:bg-[#1d4ed8] lg:min-w-[144px] lg:w-auto"
                        >
                            <Search className="mr-2 h-4 w-4" />
                            Search
                        </button>
                    </div>
                </div>

                {searchError && (
                    <p className="mt-4 text-sm font-medium text-rose-600">{searchError}</p>
                )}
            </form>
        </div>
    );
}

// ─── Booking Tabs Strip (used at top of trains page) ─────────────────────────

export function BookingTabsStrip() {
    return (
        <div className="flex flex-col gap-5 border-b border-slate-200/80 pb-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
                {BOOKING_TABS.map((tab, index) => (
                    <button
                        key={tab}
                        type="button"
                        className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition ${index === 0
                                ? "bg-blue-100 text-blue-700 shadow-sm"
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