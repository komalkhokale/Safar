import type { ResultSection, SORT_OPTIONS } from "./constants";
import {
    DEPARTURE_SECTIONS,
    ARRIVAL_SECTIONS,
    CHEAPEST_SECTIONS,
    FASTEST_SECTIONS,
} from "./constants";

// ─── Types ────────────────────────────────────────────────────────────────────

export type DayTrend = "up" | "down" | "flat";
export type SortOption = (typeof SORT_OPTIONS)[number];

export interface TrainFareOption {
    classCode: string;
    status: string;
    price: number;
    quota: string;
    badge?: string;
    freeCancellation: boolean;
    guaranteed?: boolean;
    updated: string;
}

export interface TrainTemplate {
    id: string;
    number: string;
    name: string;
    trainType: string;
    departureTime: string;
    arrivalTime: string;
    durationLabel: string;
    durationMinutes: number;
    runningDays: number[];
    fromStationIndex: number;
    toStationIndex: number;
    serviceOffsets: number[];
    fares: TrainFareOption[];
    confirmedOptions?: {
        note: string;
        fares: TrainFareOption[];
    };
}

export interface TrainResult {
    id: string;
    number: string;
    name: string;
    trainType: string;
    departureTime: string;
    arrivalTime: string;
    durationLabel: string;
    durationMinutes: number;
    runningDays: number[];
    fromStation: string;
    toStation: string;
    fares: TrainFareOption[];
    confirmedOptions?: {
        note: string;
        fares: TrainFareOption[];
    };
}

// ─── Date / Time Helpers ──────────────────────────────────────────────────────

export function getTodayInputValue(): string {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function formatDateTime(value: string): string {
    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    }).format(new Date(value));
}

export function formatHeaderDate(value: string): string {
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        weekday: "short",
    }).format(date);
}

export function formatTravelDate(value: string): string {
    if (!value) return "";
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        weekday: "short",
    }).format(date);
}

export function getDateLabel(value: string): string {
    if (!value) return "";
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        weekday: "short",
    }).format(date);
}

export function getArrivalDateLabel(value: string, durationMinutes: number): string {
    if (!value) return "";
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    date.setMinutes(date.getMinutes() + durationMinutes);
    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        weekday: "short",
    }).format(date);
}

export function timeToMinutes(value: string): number {
    const [time, period] = value.split(" ");
    const [hourValue, minuteValue] = time.split(":").map(Number);
    let hours = hourValue;
    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;
    return hours * 60 + minuteValue;
}

export function formatMinutesLabel(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const minuteValue = minutes % 60;
    const suffix = hours >= 12 ? "pm" : "am";
    const displayHour = hours % 12 === 0 ? 12 : hours % 12;
    if (minuteValue === 0) return `${displayHour}${suffix}`;
    return `${displayHour}:${String(minuteValue).padStart(2, "0")}${suffix}`;
}

export function getDateOptions(startDate: string) {
    const [year, month, day] = startDate.split("-").map(Number);
    const baseDate = new Date(year, month - 1, day);
    const trends: DayTrend[] = ["flat", "up", "down", "flat", "up", "flat", "down"];
    return Array.from({ length: 7 }, (_, index) => {
        const currentDate = new Date(baseDate);
        currentDate.setDate(baseDate.getDate() + index);
        return {
            value: currentDate.toISOString().slice(0, 10),
            shortDay: new Intl.DateTimeFormat("en-IN", { weekday: "short" }).format(currentDate),
            dateNumber: new Intl.DateTimeFormat("en-IN", { day: "2-digit" }).format(currentDate),
            trend: trends[index % trends.length],
            index,
        };
    });
}

// ─── Station Helpers ──────────────────────────────────────────────────────────

export function extractStationLabel(value: string): string {
    return value.replace(/\s*\([A-Z0-9]+\)\s*$/, "").trim();
}

export function extractStationCode(value: string): string {
    const match = value.match(/\(([A-Z0-9]+)\)/);
    return match?.[1] ?? value.slice(0, 3).toUpperCase();
}

export function buildStationVariants(
    value: string,
    type: "origin" | "destination"
): string[] {
    const baseLabel = extractStationLabel(value);
    const baseCode = extractStationCode(value);
    const firstWord = baseLabel.split(" ")[0] ?? baseLabel;
    const secondaryLabel = type === "origin" ? "H Nizamuddin" : `${firstWord} Jn`;
    const tertiaryLabel = type === "origin" ? `${firstWord} Cantt` : `${firstWord} Central`;
    return [
        `${baseLabel} - ${baseCode}`,
        `${secondaryLabel} - ${secondaryLabel.split(" ").map((p) => p[0]).join("").toUpperCase()}`,
        `${tertiaryLabel} - ${tertiaryLabel.split(" ").map((p) => p[0]).join("").toUpperCase()}`,
    ];
}

export function formatTicketStation(value: string): string {
    return value.split(" - ")[0] ?? value;
}

// ─── Fare / Class Helpers ─────────────────────────────────────────────────────

export function isAcClass(classCode: string): boolean {
    return ["1A", "2A", "3A", "CC", "EC", "EV", "3E"].includes(classCode);
}

export function formatFareAmount(price: number): string {
    return `Rs ${price}`;
}

export function getLowestFare(fares: TrainFareOption[]): number {
    return Math.min(...fares.map((f) => f.price));
}

export function getTrainCategoryLabel(trainType: string): string {
    return trainType.split(" - ")[0] ?? trainType;
}

export function getFareStatusClasses(status: string): string {
    if (status.startsWith("Available")) return "text-emerald-700";
    if (status.startsWith("RAC")) return "text-amber-600";
    return "text-orange-600";
}

export function getFareBadgeClasses(label: string): string {
    const n = label.toLowerCase();
    if (n.includes("tatkal")) return "bg-[#FFE8C7] text-[#AF6B00]";
    if (n.includes("alternate")) return "bg-[#EEF2FF] text-[#4F46E5]";
    if (n.includes("ladies")) return "bg-[#FDECF6] text-[#BE185D]";
    return "bg-slate-100 text-[#4B5563]";
}

export function normalizeQuotaLabel(quota: string): string {
    return quota.replace(" Quota", "");
}

// ─── Sort / Filter Helpers ────────────────────────────────────────────────────

export function getSortMetric(train: TrainResult, sortBy: SortOption): number {
    if (sortBy === "Fastest") return train.durationMinutes;
    if (sortBy === "Departure") return timeToMinutes(train.departureTime);
    if (sortBy === "Arrival") return timeToMinutes(train.arrivalTime);
    return getLowestFare(train.fares);
}

export function getSectionsForSort(sortBy: SortOption): ResultSection[] {
    if (sortBy === "Fastest") return FASTEST_SECTIONS;
    if (sortBy === "Departure") return DEPARTURE_SECTIONS;
    if (sortBy === "Arrival") return ARRIVAL_SECTIONS;
    return CHEAPEST_SECTIONS;
}

export function countMatches(
    results: TrainResult[],
    matcher: (result: TrainResult) => boolean
): number {
    return results.filter(matcher).length;
}

// ─── Booking Helpers ──────────────────────────────────────────────────────────

export function parseTravellerCount(value: string | null): number {
    const count = Number((value ?? "1").split(" ")[0]);
    return Number.isFinite(count) && count > 0 ? count : 1;
}

export function formatTicketDate(value: string): string {
    if (!value) return "";
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(date);
}

// ─── Results Builder ──────────────────────────────────────────────────────────

export function buildTrainResults(
    from: string,
    to: string,
    selectedDate: string,
    templates: TrainTemplate[]
): TrainResult[] {
    const originStations = buildStationVariants(from, "origin");
    const destinationStations = buildStationVariants(to, "destination");
    const dateOptions = getDateOptions(selectedDate);
    const selectedDateIndex =
        dateOptions.find((o) => o.value === selectedDate)?.index ?? 0;

    return templates
        .filter((t) => t.serviceOffsets.includes(selectedDateIndex))
        .map<TrainResult>((t) => ({
            id: t.id,
            number: t.number,
            name: t.name,
            trainType: t.trainType,
            departureTime: t.departureTime,
            arrivalTime: t.arrivalTime,
            durationLabel: t.durationLabel,
            durationMinutes: t.durationMinutes,
            runningDays: t.runningDays,
            fromStation: originStations[t.fromStationIndex % originStations.length],
            toStation: destinationStations[t.toStationIndex % destinationStations.length],
            fares: t.fares,
            confirmedOptions: t.confirmedOptions,
        }));
}

// ─── Search Params ────────────────────────────────────────────────────────────

export interface SearchFormState {
    from: string;
    to: string;
    travelDate: string;
    trainClass: string;
    travellers: string;
    direct: boolean;
}

export function parseSearchParams(
    searchParams: { get: (key: string) => string | null }
): SearchFormState {
    return {
        from: searchParams.get("from") ?? "New Delhi (NDLS)",
        to: searchParams.get("to") ?? "Kanpur Central (CNB)",
        travelDate: searchParams.get("travelDate") ?? getTodayInputValue(),
        trainClass: searchParams.get("trainClass") ?? "ALL",
        travellers: searchParams.get("travellers") ?? "1 Adult",
        direct: searchParams.get("direct") === "true",
    };
}