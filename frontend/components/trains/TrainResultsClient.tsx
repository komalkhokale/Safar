"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeftRight,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Search,
    ShieldCheck,
} from "lucide-react";

import {
    SORT_OPTIONS,
    QUOTA_OPTIONS,
    DAY_LABELS,
} from "./constants";
import type { ResultSection } from "./constants";
import {
    extractStationLabel,
    formatHeaderDate,
    formatMinutesLabel,
    getDateOptions,
    getSectionsForSort,
    getSortMetric,
    getTrainCategoryLabel,
    getFareBadgeClasses,
    getFareStatusClasses,
    formatFareAmount,
    isAcClass,
    timeToMinutes,
    countMatches,
    buildTrainResults,
} from "./helpers";
import type {
    SearchFormState,
    TrainResult,
    TrainFareOption,
    SortOption,
} from "./helpers";

// ─── Fare Slider ──────────────────────────────────────────────────────────────

type FareSlide = {
    id: string;
    fare: TrainFareOption;
    fareIndex: number;
    badgeLabel?: string;
    helperNote?: string;
    isAlternatePlan?: boolean;
};

interface TrainFareSliderProps {
    train: TrainResult;
    from: string;
    to: string;
    travelDate: string;
    travellers: string;
}

function TrainFareSlider({
    train,
    from,
    to,
    travelDate,
    travellers,
}: TrainFareSliderProps) {
    const scrollerRef = useRef<HTMLDivElement>(null);

    const fareSlides: FareSlide[] = [
        ...train.fares.map((fare, index) => ({
            id: `${train.id}-${fare.classCode}-${index}`,
            fare,
            fareIndex: index,
            badgeLabel: fare.badge,
        })),
        ...(train.confirmedOptions?.fares.map((fare, index) => ({
            id: `${train.id}-alternate-${fare.classCode}-${index}`,
            fare,
            fareIndex: index,
            badgeLabel: fare.badge ?? "ALTERNATE",
            helperNote: train.confirmedOptions?.note,
            isAlternatePlan: true,
        })) ?? []),
    ];

    const scrollCards = (direction: "prev" | "next") => {
        const container = scrollerRef.current;
        if (!container) return;
        const firstCard = container.querySelector<HTMLElement>("[data-fare-slide='true']");
        const amount = firstCard
            ? firstCard.getBoundingClientRect().width + 16
            : container.clientWidth * 0.85;
        container.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
    };

    return (
        <div className="mt-2 rounded-[24px] border border-[#E7E3DA] bg-[#FCFAF5] px-2 py-2">
            {/* Header */}
            <div className="mb-2 flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#6B6B6B]">
                        Ticket options
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-[#6B6B6B]">
                        Swipe to compare fare types, availability, and booking benefits.
                    </p>
                </div>
                {fareSlides.length > 1 && (
                    <div className="hidden shrink-0 items-center gap-2 sm:flex">
                        <button
                            type="button"
                            onClick={() => scrollCards("prev")}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(0,0,0,0.08)] bg-white text-[#1A1A1A] transition hover:border-[#2F66F5]/30 hover:text-[#2F66F5]"
                            aria-label={`Scroll ${train.name} ticket options left`}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollCards("next")}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(0,0,0,0.08)] bg-white text-[#1A1A1A] transition hover:border-[#2F66F5]/30 hover:text-[#2F66F5]"
                            aria-label={`Scroll ${train.name} ticket options right`}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                )}
            </div>

            {/* Slides */}
            <div
                ref={scrollerRef}
                className="flex snap-x snap-mandatory gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {fareSlides.map((slide) => {
                    const { fare, badgeLabel, helperNote, isAlternatePlan } = slide;
                    const bookingHref = `/trains/${train.id}?${new URLSearchParams({
                        from,
                        to,
                        travelDate,
                        travellers,
                        fareIndex: String(slide.fareIndex),
                        fare: String(fare.price),
                        alt: String(Boolean(isAlternatePlan)),
                    }).toString()}`;

                    return (
                        <Link
                            key={slide.id}
                            href={bookingHref}
                            data-fare-slide="true"
                            className={`block h-[142px] w-[85vw] max-w-[232px] shrink-0 snap-start rounded-[20px] border px-2 py-2 shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-[#2F66F5]/35 hover:shadow-[0_14px_28px_rgba(47,102,245,0.12)] focus:outline-none focus:ring-2 focus:ring-[#2F66F5]/30 sm:h-[142px] sm:w-[232px] sm:max-w-none ${isAlternatePlan ? "border-[#C7D2FE] bg-[#F8FAFF]" : "border-[rgba(0,0,0,0.08)] bg-white"
                                }`}
                            aria-label={`Book ${train.name} ${fare.classCode} for ${formatFareAmount(fare.price)}`}
                        >
                            <div className="flex h-full flex-col justify-between">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            <span className="text-[1rem] font-semibold tracking-tight text-[#111827]">
                                                {fare.classCode}
                                            </span>
                                            {badgeLabel && (
                                                <span
                                                    className={`rounded-md px-1.5 py-0.5 text-[0.62rem] font-semibold leading-none ${getFareBadgeClasses(badgeLabel)}`}
                                                >
                                                    {badgeLabel}
                                                </span>
                                            )}
                                        </div>
                                        <p className={`mt-2 text-[0.92rem] font-semibold ${getFareStatusClasses(fare.status)}`}>
                                            {fare.status}
                                        </p>
                                    </div>
                                    <div className="shrink-0 text-right">
                                        <p className="text-[1.18rem] font-semibold tracking-tight text-[#111827]">
                                            {formatFareAmount(fare.price)}
                                        </p>
                                        <p className="mt-0.5 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#8B8B8B]">
                                            {fare.quota.replace(" Quota", "")}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-2 space-y-1 text-xs leading-4 text-[#4B5563]">
                                    <p>{fare.freeCancellation ? "Free cancellation" : "Fare locked for instant booking"}</p>
                                    {fare.guaranteed && (
                                        <p className="flex items-start gap-2 text-[#6D28D9]">
                                            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                            <span>Confirm assist or 3X refund support available</span>
                                        </p>
                                    )}
                                    {helperNote && (
                                        <p className="max-h-8 overflow-hidden text-[0.72rem] leading-4 text-[#6B7280]">
                                            {helperNote}
                                        </p>
                                    )}
                                    <p className="text-[0.72rem] text-[#6B7280]">{fare.updated}</p>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

// ─── Search Bar Field ─────────────────────────────────────────────────────────

interface SearchBarFieldProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    type?: "text" | "date";
}

function SearchBarField({ label, value, onChange, type = "text" }: SearchBarFieldProps) {
    return (
        <label className="flex min-h-[66px] min-w-0 flex-col justify-center rounded-[18px] border border-[rgba(0,0,0,0.08)] bg-white px-4 py-2">
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#6B6B6B]">
                {label}
            </span>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="mt-1 min-w-0 border-0 bg-transparent p-0 text-base font-semibold text-[#1A1A1A] outline-none"
            />
        </label>
    );
}

// ─── Main Client Component ────────────────────────────────────────────────────

// NOTE: trainSearchTemplates should be imported from your data file.
// We accept them as a prop so this component stays decoupled from the data layer.
interface TrainResultsClientProps {
    initialState: SearchFormState;
    trainTemplates: import("./helpers").TrainTemplate[];
}

export default function TrainResultsClient({
    initialState,
    trainTemplates,
}: TrainResultsClientProps) {
    const router = useRouter();
    const [searchForm, setSearchForm] = useState(initialState);
    const [selectedDate, setSelectedDate] = useState(initialState.travelDate);
    const [activeSort, setActiveSort] = useState<SortOption>("Cheapest");
    const [filters, setFilters] = useState({
        acOnly: false,
        availableOnly: false,
        freeCancellation: false,
        alternatePlan: false,
    });
    const [selectedQuotas, setSelectedQuotas] = useState<string[]>([]);
    const [departureStart, setDepartureStart] = useState(0);
    const [departureEnd, setDepartureEnd] = useState(1439);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const dateScrollerRef = useRef<HTMLDivElement>(null);

    const dateOptions = getDateOptions(searchForm.travelDate);
    const trainsForDate = buildTrainResults(
        searchForm.from,
        searchForm.to,
        selectedDate,
        trainTemplates
    );

    // Count per quota
    const quotaCounts = QUOTA_OPTIONS.reduce<Record<string, number>>((acc, option) => {
        acc[option] = countMatches(trainsForDate, (t) =>
            t.fares.some((f) => f.quota === option)
        );
        return acc;
    }, {});

    // Quick filter counts
    const quickCounts = {
        acOnly: countMatches(trainsForDate, (t) => t.fares.some((f) => isAcClass(f.classCode))),
        availableOnly: countMatches(trainsForDate, (t) =>
            t.fares.some((f) => f.status.startsWith("Available") || f.status.startsWith("RAC"))
        ),
        freeCancellation: countMatches(trainsForDate, (t) =>
            t.fares.some((f) => f.freeCancellation)
        ),
        alternatePlan: countMatches(trainsForDate, (t) => Boolean(t.confirmedOptions)),
    };

    // Filter
    let filteredResults = trainsForDate.filter((train) => {
        const depMin = timeToMinutes(train.departureTime);

        if (filters.acOnly && !train.fares.some((f) => isAcClass(f.classCode))) return false;
        if (
            filters.availableOnly &&
            !train.fares.some((f) => f.status.startsWith("Available") || f.status.startsWith("RAC"))
        )
            return false;
        if (filters.freeCancellation && !train.fares.some((f) => f.freeCancellation)) return false;
        if (filters.alternatePlan && !train.confirmedOptions) return false;

        if (selectedQuotas.length > 0) {
            const match = train.fares.some((f) => selectedQuotas.includes(f.quota.replace(" Quota", "")));
            if (!match) return false;
        }

        if (depMin < departureStart || depMin > departureEnd) return false;
        if (searchForm.direct && !train.fares.some((f) => f.status.startsWith("Available")))
            return false;

        return true;
    });

    if (searchForm.trainClass !== "ALL") {
        filteredResults = filteredResults.filter((t) =>
            t.fares.some((f) => f.classCode === searchForm.trainClass)
        );
    }

    filteredResults = [...filteredResults].sort(
        (a, b) => getSortMetric(a, activeSort) - getSortMetric(b, activeSort)
    );

    const groupedResults = getSectionsForSort(activeSort)
        .map((section: ResultSection) => ({
            ...section,
            trains: filteredResults.filter((t) => {
                const v = getSortMetric(t, activeSort);
                return v >= section.start && v <= section.end;
            }),
            categories: Array.from(
                new Set(
                    filteredResults
                        .filter((t) => {
                            const v = getSortMetric(t, activeSort);
                            return v >= section.start && v <= section.end;
                        })
                        .map((t) => getTrainCategoryLabel(t.trainType))
                )
            ),
        }))
        .filter((s) => s.trains.length > 0);

    const handleDateSelection = (value: string) => {
        setSelectedDate(value);
        setSearchForm((c) => ({ ...c, travelDate: value }));
    };

    const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const params = new URLSearchParams({
            from: searchForm.from.trim(),
            to: searchForm.to.trim(),
            travelDate: searchForm.travelDate,
            trainClass: searchForm.trainClass,
            travellers: searchForm.travellers,
            direct: String(searchForm.direct),
        });
        router.push(`/trains/results?${params.toString()}`);
    };

    const toggleQuota = (quota: string) => {
        setSelectedQuotas((c) =>
            c.includes(quota) ? c.filter((q) => q !== quota) : [...c, quota]
        );
    };

    const scrollDateStrip = (direction: "prev" | "next") => {
        const container = dateScrollerRef.current;
        if (!container) return;
        const firstDate = container.querySelector<HTMLElement>("[data-date-option='true']");
        const amount = firstDate
            ? firstDate.getBoundingClientRect().width * 2
            : container.clientWidth * 0.75;
        container.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
    };

    const sliderStartPercent = (departureStart / 1439) * 100;
    const sliderEndPercent = (departureEnd / 1439) * 100;

    return (
        <div className="min-h-screen overflow-x-hidden bg-[#FAF8F3] pb-14 pt-2 text-[#1A1A1A] sm:pt-3">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Compact search bar */}
                <div className="rounded-[18px] border border-[rgba(0,0,0,0.08)] bg-white/95 p-3 shadow-[0_14px_34px_rgba(47,102,245,0.08)] backdrop-blur md:p-4">
                    <form
                        onSubmit={handleSearchSubmit}
                        className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_0.9fr_0.9fr_auto] lg:items-center"
                    >
                        <SearchBarField
                            label="From City"
                            value={searchForm.from}
                            onChange={(v) => setSearchForm((c) => ({ ...c, from: v }))}
                        />
                        <button
                            type="button"
                            onClick={() =>
                                setSearchForm((c) => ({ ...c, from: c.to, to: c.from }))
                            }
                            className="inline-flex h-11 w-11 items-center justify-center justify-self-center rounded-[12px] border border-[rgba(0,0,0,0.08)] bg-white text-[#2F66F5] transition hover:border-[#2F66F5]/30 hover:bg-[#EFF4FF] md:col-span-2 lg:col-span-1"
                            aria-label="Swap cities"
                        >
                            <ArrowLeftRight className="h-4 w-4" />
                        </button>
                        <SearchBarField
                            label="To City"
                            value={searchForm.to}
                            onChange={(v) => setSearchForm((c) => ({ ...c, to: v }))}
                        />
                        <SearchBarField
                            label="Travel Date"
                            value={searchForm.travelDate}
                            type="date"
                            onChange={handleDateSelection}
                        />
                        <label className="flex min-h-[66px] min-w-0 flex-col justify-center rounded-[14px] border border-[rgba(0,0,0,0.08)] bg-white px-4 py-2">
                            <span className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#6B6B6B]">
                                Class
                            </span>
                            <select
                                value={searchForm.trainClass}
                                onChange={(e) =>
                                    setSearchForm((c) => ({ ...c, trainClass: e.target.value }))
                                }
                                className="mt-1 min-w-0 border-0 bg-transparent p-0 text-base font-semibold text-[#1A1A1A] outline-none"
                            >
                                <option value="ALL">All Classes</option>
                                <option value="SL">Sleeper Class</option>
                                <option value="3A">Third AC</option>
                                <option value="2A">Second AC</option>
                                <option value="1A">First AC</option>
                                <option value="CC">AC Chair Car</option>
                                <option value="EC">Executive Chair Car</option>
                                <option value="EV">Vistadome AC</option>
                            </select>
                        </label>
                        <button
                            type="submit"
                            className="inline-flex h-11 w-full items-center justify-center self-center rounded-[10px] bg-[#2F66F5] px-5 text-[0.92rem] font-semibold text-white transition hover:bg-[#1F53E4] md:col-span-2 lg:col-span-1 lg:w-auto"
                        >
                            <Search className="mr-2 h-4 w-4" />
                            Find trains
                        </button>
                    </form>
                </div>

                {/* Date selector strip */}
                <div className="mx-auto mt-3 w-full max-w-[720px] space-y-3">
                    <div className="flex items-center gap-2 rounded-[14px] border border-[rgba(0,0,0,0.08)] bg-white px-2 py-2 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
                        <button
                            type="button"
                            onClick={() => scrollDateStrip("prev")}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#2F66F5] transition hover:bg-[#EFF4FF]"
                            aria-label="Scroll travel dates left"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <div
                            ref={dateScrollerRef}
                            className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        >
                            <div className="mx-auto flex w-max items-center gap-1">
                                {dateOptions.map((option) => {
                                    const selected = selectedDate === option.value;
                                    return (
                                        <button
                                            key={option.value}
                                            type="button"
                                            data-date-option="true"
                                            onClick={() => handleDateSelection(option.value)}
                                            className={`flex h-10 min-w-[104px] shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm transition ${selected
                                                    ? "bg-[#2F66F5] font-semibold text-white shadow-[0_8px_16px_rgba(47,102,245,0.22)]"
                                                    : "bg-white font-medium text-[#4B5563] hover:bg-[#F5F7FB] hover:text-[#1A1A1A]"
                                                }`}
                                        >
                                            <span>{option.shortDay},</span>
                                            <span>{option.dateNumber}</span>
                                            <span>{option.monthName}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => scrollDateStrip("next")}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#2F66F5] transition hover:bg-[#EFF4FF]"
                            aria-label="Scroll travel dates right"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Results meta + sort */}
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="space-y-3">
                        <p className="text-[14px] font-medium text-[#1A1A1A]">
                            {filteredResults.length} trains |{" "}
                            {extractStationLabel(searchForm.from)} to{" "}
                            {extractStationLabel(searchForm.to)} | {formatHeaderDate(selectedDate)}
                        </p>
                        <div className="flex flex-wrap gap-2 text-xs font-medium">
                            <span className="rounded-full bg-white px-3 py-1 text-[#6B6B6B] ring-1 ring-[rgba(0,0,0,0.08)]">
                                Departure window: {formatMinutesLabel(departureStart)} to{" "}
                                {formatMinutesLabel(departureEnd)}
                            </span>
                            {filters.acOnly && (
                                <span className="rounded-full bg-[#EFF4FF] px-3 py-1 text-[#2F66F5]">
                                    AC trains only
                                </span>
                            )}
                            {filters.availableOnly && (
                                <span className="rounded-full bg-[#EEFDF4] px-3 py-1 text-[#15803D]">
                                    Available or RAC
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="overflow-x-auto pb-1 lg:max-w-full">
                        <div className="flex min-w-max gap-2 lg:justify-end">
                            {SORT_OPTIONS.map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => setActiveSort(option)}
                                    className={`rounded-full border px-4 py-2 text-[0.9rem] font-medium transition ${activeSort === option
                                            ? "border-[#2F66F5] bg-[#2F66F5] text-white"
                                            : "border-[rgba(0,0,0,0.08)] bg-white text-[#6B6B6B]"
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main grid: sidebar + results */}
                <div className="mt-6 grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-4">
                    {/* Results */}
                    <section className="order-2 space-y-5 lg:order-2">
                        {filteredResults.length === 0 && (
                            <div className="rounded-xl border border-[rgba(0,0,0,0.08)] bg-white p-10 text-center">
                                <h2 className="text-lg font-semibold text-[#1A1A1A]">
                                    No trains match your filters
                                </h2>
                                <p className="mt-2 text-sm text-[#6B6B6B]">
                                    Try another travel date or widen the departure window.
                                </p>
                            </div>
                        )}

                        {groupedResults.map((group) => (
                            <div key={group.key} className="space-y-3">
                                <div className="flex flex-col gap-3 border-b border-[rgba(0,0,0,0.08)] pb-3 sm:flex-row sm:items-end sm:justify-between">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <h2 className="text-lg font-semibold text-[#1A1A1A]">{group.label}</h2>
                                            <span className="rounded-full bg-[#EFF4FF] px-3 py-1 text-xs font-semibold text-[#2F66F5]">
                                                {group.trains.length} trains
                                            </span>
                                        </div>
                                        <p className="mt-1 text-sm text-[#6B6B6B]">{group.description}</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {group.categories.map((category) => (
                                            <span
                                                key={`${group.key}-${category}`}
                                                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#6B6B6B] ring-1 ring-[rgba(0,0,0,0.08)]"
                                            >
                                                {category}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {group.trains.map((train) => (
                                    <article
                                        key={train.id}
                                        className="group min-w-0 overflow-hidden rounded-xl border border-[rgba(0,0,0,0.08)] bg-white p-2 transition-[border-color] duration-200 ease-in-out hover:border-[#008CFF]"
                                    >
                                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-1.5">
                                                    <span className="inline-flex rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.68rem] text-[#6B6B6B]">
                                                        #{train.number}
                                                    </span>
                                                    <span className="inline-flex rounded-full bg-[#FFF4E5] px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[#AF6B00]">
                                                        {getTrainCategoryLabel(train.trainType)}
                                                    </span>
                                                </div>
                                                <h3 className="mt-1 text-sm font-medium text-[#1A1A1A]">
                                                    {train.name}
                                                </h3>
                                            </div>
                                        </div>

                                        {/* Route */}
                                        <div className="mt-2">
                                            <div className="grid items-center gap-2 md:grid-cols-[100px_minmax(0,1fr)_100px]">
                                                <div>
                                                    <p className="text-[14px] font-semibold text-[#1A1A1A]">
                                                        {train.departureTime}
                                                    </p>
                                                    <p className="mt-0.5 text-[0.68rem] text-[#6B6B6B]">{train.fromStation}</p>
                                                </div>

                                                <div className="flex flex-col items-center">
                                                    <div className="relative w-full">
                                                        <div className="absolute left-0 right-0 top-1/2 border-t border-[rgba(0,0,0,0.08)]" />
                                                        <div className="relative mx-auto w-fit bg-white px-2 text-[0.68rem] text-[#6B6B6B]">
                                                            {train.durationLabel}
                                                        </div>
                                                    </div>

                                                    <div className="mt-2 flex flex-wrap items-center justify-center gap-1">
                                                        {DAY_LABELS.map((label, index) => {
                                                            const active = train.runningDays.includes(index);
                                                            return (
                                                                <span
                                                                    key={`${train.id}-${label}-${index}`}
                                                                    className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px] ${active
                                                                            ? "bg-[#2F66F5] text-white"
                                                                            : "bg-slate-100 text-[#6B6B6B]"
                                                                        }`}
                                                                >
                                                                    {label}
                                                                </span>
                                                            );
                                                        })}
                                                    </div>
                                                </div>

                                                <div className="text-left md:text-right">
                                                    <p className="text-[14px] font-semibold text-[#1A1A1A]">
                                                        {train.arrivalTime}
                                                    </p>
                                                    <p className="mt-0.5 text-[0.68rem] text-[#6B6B6B]">{train.toStation}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <TrainFareSlider
                                            train={train}
                                            from={searchForm.from}
                                            to={searchForm.to}
                                            travelDate={selectedDate}
                                            travellers={searchForm.travellers}
                                        />
                                    </article>
                                ))}
                            </div>
                        ))}
                    </section>

                    {/* Filters sidebar */}
                    <aside className="order-1 h-fit w-full lg:order-1 lg:w-72">
                        <div className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-5 lg:sticky lg:top-24">
                            {/* Mobile toggle */}
                            <button
                                type="button"
                                onClick={() => setMobileFiltersOpen((c) => !c)}
                                className="flex w-full items-center justify-between rounded-xl border border-[rgba(0,0,0,0.08)] bg-[#FAF8F3] px-4 py-3 text-left lg:hidden"
                                aria-expanded={mobileFiltersOpen}
                                aria-controls="train-results-filters"
                            >
                                <span>
                                    <span className="block text-[11px] font-medium uppercase tracking-[0.24em] text-[#6B6B6B]">
                                        Filters
                                    </span>
                                    <span className="mt-1 block text-sm font-semibold text-[#1A1A1A]">
                                        AC, seats, quota and time
                                    </span>
                                </span>
                                <ChevronDown
                                    className={`h-4 w-4 shrink-0 text-[#6B6B6B] transition ${mobileFiltersOpen ? "rotate-180" : ""}`}
                                />
                            </button>

                            <div
                                id="train-results-filters"
                                className={`${mobileFiltersOpen ? "mt-4 block" : "hidden"} space-y-4 lg:mt-0 lg:block`}
                            >
                                {/* Quick filters */}
                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6B6B6B]">
                                        Refine results
                                    </p>
                                    <div className="mt-4 space-y-3">
                                        {[
                                            { key: "acOnly", label: "AC", count: quickCounts.acOnly },
                                            { key: "availableOnly", label: "Available", count: quickCounts.availableOnly },
                                        ].map(({ key, label, count }) => (
                                            <label key={key} className="flex items-center gap-3 text-sm text-[#1A1A1A]">
                                                <input
                                                    type="checkbox"
                                                    checked={filters[key as keyof typeof filters]}
                                                    onChange={(e) =>
                                                        setFilters((c) => ({ ...c, [key]: e.target.checked }))
                                                    }
                                                    className="h-4 w-4 rounded border-[rgba(0,0,0,0.12)] text-[#2F66F5]"
                                                />
                                                {label}{" "}
                                                <span className="text-[#6B6B6B]">({count})</span>
                                            </label>
                                        ))}
                                    </div>

                                    {/* Departure range slider */}
                                    <div className="mt-5">
                                        <div className="flex items-center justify-between text-[0.78rem] text-[#6B6B6B]">
                                            <span>Departure window</span>
                                            <span>
                                                {formatMinutesLabel(departureStart)} to {formatMinutesLabel(departureEnd)}
                                            </span>
                                        </div>
                                        <div className="relative mt-4 h-8">
                                            <div className="absolute left-0 right-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-slate-200" />
                                            <div
                                                className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#2F66F5]"
                                                style={{
                                                    left: `${sliderStartPercent}%`,
                                                    right: `${100 - sliderEndPercent}%`,
                                                }}
                                            />
                                            <input
                                                type="range"
                                                min={0}
                                                max={1439}
                                                value={departureStart}
                                                onChange={(e) =>
                                                    setDepartureStart(Math.min(Number(e.target.value), departureEnd - 60))
                                                }
                                                className="pointer-events-none absolute inset-0 h-8 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#2F66F5] [&::-webkit-slider-thumb]:bg-white"
                                            />
                                            <input
                                                type="range"
                                                min={0}
                                                max={1439}
                                                value={departureEnd}
                                                onChange={(e) =>
                                                    setDepartureEnd(Math.max(Number(e.target.value), departureStart + 60))
                                                }
                                                className="pointer-events-none absolute inset-0 h-8 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#2F66F5] [&::-webkit-slider-thumb]:bg-white"
                                            />
                                        </div>
                                        <div className="mt-2 flex justify-between text-[0.72rem] text-[#6B6B6B]">
                                            <span>12am</span>
                                            <span>11:59pm</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Booking options */}
                                <div className="border-t border-[rgba(0,0,0,0.08)] pt-4">
                                    <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6B6B6B]">
                                        Booking options
                                    </p>
                                    <div className="mt-4 space-y-3">
                                        {[
                                            { key: "freeCancellation", label: "Free cancellation", count: quickCounts.freeCancellation },
                                            { key: "alternatePlan", label: "Alternate plan", count: quickCounts.alternatePlan },
                                        ].map(({ key, label, count }) => (
                                            <label key={key} className="flex items-center gap-3 text-sm text-[#1A1A1A]">
                                                <input
                                                    type="checkbox"
                                                    checked={filters[key as keyof typeof filters]}
                                                    onChange={(e) =>
                                                        setFilters((c) => ({ ...c, [key]: e.target.checked }))
                                                    }
                                                    className="h-4 w-4 rounded border-[rgba(0,0,0,0.12)] text-[#2F66F5]"
                                                />
                                                {label} <span className="text-[#6B6B6B]">({count})</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Quota */}
                                <div className="border-t border-[rgba(0,0,0,0.08)] pt-4">
                                    <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6B6B6B]">
                                        Seat quota
                                    </p>
                                    <div className="mt-4 space-y-3">
                                        {QUOTA_OPTIONS.map((quota) => {
                                            const shortLabel = quota.replace(" Quota", "");
                                            return (
                                                <label
                                                    key={quota}
                                                    className="flex items-center gap-3 text-sm text-[#1A1A1A]"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedQuotas.includes(shortLabel)}
                                                        onChange={() => toggleQuota(shortLabel)}
                                                        className="h-4 w-4 rounded border-[rgba(0,0,0,0.12)] text-[#2F66F5]"
                                                    />
                                                    {shortLabel}{" "}
                                                    <span className="text-[#6B6B6B]">({quotaCounts[quota] ?? 0})</span>
                                                </label>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
