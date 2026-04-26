"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Search,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { trainSearchTemplates, type TrainFareOption } from "@/data/trainSearchData";

type SearchFormState = {
  from: string;
  to: string;
  travelDate: string;
  trainClass: string;
  travellers: string;
  direct: boolean;
};

type TrainResult = {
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
};

type DayTrend = "up" | "down" | "flat";
type ResultSection = {
  key: string;
  label: string;
  description: string;
  start: number;
  end: number;
};

const sortOptions = ["Cheapest", "Fastest", "Departure", "Arrival"] as const;

const quotaOptions = [
  "General Quota",
  "Ladies Quota",
  "Senior Citizen",
  "Defence",
] as const;

const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];
const departureSections: ResultSection[] = [
  {
    key: "early-morning",
    label: "Early Morning Departures",
    description: "12:00am to 5:59am",
    start: 0,
    end: 359,
  },
  {
    key: "morning",
    label: "Morning Departures",
    description: "6:00am to 11:59am",
    start: 360,
    end: 719,
  },
  {
    key: "afternoon",
    label: "Afternoon Departures",
    description: "12:00pm to 4:59pm",
    start: 720,
    end: 1019,
  },
  {
    key: "evening",
    label: "Evening Departures",
    description: "5:00pm to 8:59pm",
    start: 1020,
    end: 1259,
  },
  {
    key: "night",
    label: "Night Departures",
    description: "9:00pm to 11:59pm",
    start: 1260,
    end: 1439,
  },
];
const arrivalSections: ResultSection[] = [
  {
    key: "arrival-early-morning",
    label: "Early Morning Arrivals",
    description: "12:00am to 5:59am",
    start: 0,
    end: 359,
  },
  {
    key: "arrival-morning",
    label: "Morning Arrivals",
    description: "6:00am to 11:59am",
    start: 360,
    end: 719,
  },
  {
    key: "arrival-afternoon",
    label: "Afternoon Arrivals",
    description: "12:00pm to 4:59pm",
    start: 720,
    end: 1019,
  },
  {
    key: "arrival-evening",
    label: "Evening Arrivals",
    description: "5:00pm to 8:59pm",
    start: 1020,
    end: 1259,
  },
  {
    key: "arrival-night",
    label: "Night Arrivals",
    description: "9:00pm to 11:59pm",
    start: 1260,
    end: 1439,
  },
];
const cheapestSections: ResultSection[] = [
  {
    key: "budget-fares",
    label: "Budget Friendly Trains",
    description: "Lowest fares up to Rs 1200",
    start: 0,
    end: 1200,
  },
  {
    key: "value-fares",
    label: "Value Comfort Trains",
    description: "Smart fares from Rs 1201 to Rs 2200",
    start: 1201,
    end: 2200,
  },
  {
    key: "premium-fares",
    label: "Premium Fare Trains",
    description: "Higher comfort fares above Rs 2200",
    start: 2201,
    end: 10000,
  },
];
const fastestSections: ResultSection[] = [
  {
    key: "superfast-duration",
    label: "Fastest Trains",
    description: "Journeys up to 6h 40m",
    start: 0,
    end: 400,
  },
  {
    key: "balanced-duration",
    label: "Balanced Duration Trains",
    description: "Journeys from 6h 41m to 12h",
    start: 401,
    end: 720,
  },
  {
    key: "long-route-duration",
    label: "Long Route Trains",
    description: "Journeys above 12h",
    start: 721,
    end: 3000,
  },
];

function getTodayInputValue() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function parseSearchParams(searchParams: { get: (key: string) => string | null }): SearchFormState {
  return {
    from: searchParams.get("from") ?? "New Delhi (NDLS)",
    to: searchParams.get("to") ?? "Kanpur Central (CNB)",
    travelDate: searchParams.get("travelDate") ?? getTodayInputValue(),
    trainClass: searchParams.get("trainClass") ?? "ALL",
    travellers: searchParams.get("travellers") ?? "1 Adult",
    direct: searchParams.get("direct") === "true",
  };
}

function formatHeaderDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    weekday: "short",
  }).format(date);
}

function extractStationLabel(value: string) {
  return value.replace(/\s*\([A-Z0-9]+\)\s*$/, "").trim();
}

function extractStationCode(value: string) {
  const match = value.match(/\(([A-Z0-9]+)\)/);
  return match?.[1] ?? value.slice(0, 3).toUpperCase();
}

function buildStationVariants(value: string, type: "origin" | "destination") {
  const baseLabel = extractStationLabel(value);
  const baseCode = extractStationCode(value);
  const firstWord = baseLabel.split(" ")[0] ?? baseLabel;
  const secondaryLabel = type === "origin" ? "H Nizamuddin" : `${firstWord} Jn`;
  const tertiaryLabel = type === "origin" ? `${firstWord} Cantt` : `${firstWord} Central`;

  return [
    `${baseLabel} - ${baseCode}`,
    `${secondaryLabel} - ${secondaryLabel
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()}`,
    `${tertiaryLabel} - ${tertiaryLabel
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()}`,
  ];
}

function getDateOptions(startDate: string) {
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

function timeToMinutes(value: string) {
  const [time, period] = value.split(" ");
  const [hourValue, minuteValue] = time.split(":").map(Number);
  let hours = hourValue;

  if (period === "PM" && hours !== 12) {
    hours += 12;
  }

  if (period === "AM" && hours === 12) {
    hours = 0;
  }

  return hours * 60 + minuteValue;
}

function isAcClass(classCode: string) {
  return ["1A", "2A", "3A", "CC", "EC", "EV", "3E"].includes(classCode);
}

function formatFareAmount(price: number) {
  return `Rs ${price}`;
}

function getTrainCategoryLabel(trainType: string) {
  return trainType.split(" - ")[0] ?? trainType;
}

function getFareStatusClasses(status: string) {
  if (status.startsWith("Available")) {
    return "text-emerald-700";
  }

  if (status.startsWith("RAC")) {
    return "text-amber-600";
  }

  return "text-orange-600";
}

function getFareBadgeClasses(label: string) {
  const normalizedLabel = label.toLowerCase();

  if (normalizedLabel.includes("tatkal")) {
    return "bg-[#FFE8C7] text-[#AF6B00]";
  }

  if (normalizedLabel.includes("alternate")) {
    return "bg-[#EEF2FF] text-[#4F46E5]";
  }

  if (normalizedLabel.includes("ladies")) {
    return "bg-[#FDECF6] text-[#BE185D]";
  }

  return "bg-slate-100 text-[#4B5563]";
}

type FareSlide = {
  id: string;
  fare: TrainFareOption;
  fareIndex: number;
  badgeLabel?: string;
  helperNote?: string;
  isAlternatePlan?: boolean;
};

function TrainFareSlider({
  train,
  from,
  to,
  travelDate,
  travellers,
}: {
  train: TrainResult;
  from: string;
  to: string;
  travelDate: string;
  travellers: string;
}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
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

    if (!container) {
      return;
    }

    const firstCard = container.querySelector<HTMLElement>("[data-fare-slide='true']");
    const scrollAmount = firstCard
      ? firstCard.getBoundingClientRect().width + 16
      : container.clientWidth * 0.85;

    container.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="mt-5 rounded-[24px] border border-[#E7E3DA] bg-[#FCFAF5] px-4 py-4 sm:px-4 sm:py-4">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#6B6B6B]">
            Ticket options
          </p>
          <p className="mt-1 text-sm leading-6 text-[#6B6B6B]">
            Swipe to compare fare types, availability, and booking benefits.
          </p>
        </div>

        {fareSlides.length > 1 ? (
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
        ) : null}
      </div>

      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {fareSlides.map((slide) => {
          const { fare, badgeLabel, helperNote, isAlternatePlan } = slide;
          const bookingHref = `/trains/${train.id}?${new URLSearchParams({
            from,
            to,
            travelDate,
            travellers,
            fareIndex: String(slide.fareIndex),
            alt: String(Boolean(isAlternatePlan)),
          }).toString()}`;

          return (
            <Link
              key={slide.id}
              href={bookingHref}
              data-fare-slide="true"
              className={`block h-[178px] w-[85vw] max-w-[248px] shrink-0 snap-start rounded-[20px] border px-4 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-[#2F66F5]/35 hover:shadow-[0_14px_28px_rgba(47,102,245,0.12)] focus:outline-none focus:ring-2 focus:ring-[#2F66F5]/30 sm:h-[176px] sm:w-[248px] sm:max-w-none ${
                isAlternatePlan
                  ? "border-[#C7D2FE] bg-[#F8FAFF]"
                  : "border-[rgba(0,0,0,0.08)] bg-white"
              }`}
              aria-label={`Book ${train.name} ${fare.classCode} for ${formatFareAmount(
                fare.price
              )}`}
            >
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[1.18rem] font-semibold tracking-tight text-[#111827]">
                        {fare.classCode}
                      </span>
                      {badgeLabel ? (
                        <span
                          className={`rounded-md px-2 py-1 text-[0.72rem] font-semibold leading-none ${getFareBadgeClasses(
                            badgeLabel
                          )}`}
                        >
                          {badgeLabel}
                        </span>
                      ) : null}
                    </div>
                    <p
                      className={`mt-4 text-[1.05rem] font-semibold ${getFareStatusClasses(
                        fare.status
                      )}`}
                    >
                      {fare.status}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-[1.45rem] font-semibold tracking-tight text-[#111827]">
                      {formatFareAmount(fare.price)}
                    </p>
                    <p className="mt-1 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#8B8B8B]">
                      {fare.quota.replace(" Quota", "")}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 text-sm text-[#4B5563]">
                  <p>{fare.freeCancellation ? "Free cancellation" : "Fare locked for instant booking"}</p>
                  {fare.guaranteed ? (
                    <p className="flex items-start gap-2 text-[#6D28D9]">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>Confirm assist or 3X refund support available</span>
                    </p>
                  ) : null}
                  {helperNote ? (
                    <p className="max-h-10 overflow-hidden text-[0.8rem] leading-5 text-[#6B7280]">
                      {helperNote}
                    </p>
                  ) : null}
                  <p className="text-[0.8rem] text-[#6B7280]">{fare.updated}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function buildTrainResults(from: string, to: string, selectedDate: string) {
  const originStations = buildStationVariants(from, "origin");
  const destinationStations = buildStationVariants(to, "destination");
  const dateOptions = getDateOptions(selectedDate);
  const selectedDateIndex =
    dateOptions.find((option) => option.value === selectedDate)?.index ?? 0;

  return trainSearchTemplates
    .filter((template) => template.serviceOffsets.includes(selectedDateIndex))
    .map<TrainResult>((template) => ({
      id: template.id,
      number: template.number,
      name: template.name,
      trainType: template.trainType,
      departureTime: template.departureTime,
      arrivalTime: template.arrivalTime,
      durationLabel: template.durationLabel,
      durationMinutes: template.durationMinutes,
      runningDays: template.runningDays,
      fromStation: originStations[template.fromStationIndex % originStations.length],
      toStation: destinationStations[template.toStationIndex % destinationStations.length],
      fares: template.fares,
      confirmedOptions: template.confirmedOptions,
    }));
}

function getLowestFare(fares: TrainFareOption[]) {
  return Math.min(...fares.map((fare) => fare.price));
}

function getTrendIcon(trend: DayTrend, selected: boolean) {
  const iconClassName = selected ? "text-white/80" : "text-[#6B6B6B]";

  if (trend === "up") {
    return <TrendingUp className={`h-[10px] w-[10px] ${iconClassName}`} />;
  }

  if (trend === "down") {
    return <TrendingDown className={`h-[10px] w-[10px] ${iconClassName}`} />;
  }

  return <Minus className={`h-[10px] w-[10px] ${iconClassName}`} />;
}

function countMatches(results: TrainResult[], matcher: (result: TrainResult) => boolean) {
  return results.filter(matcher).length;
}

function getSortMetric(train: TrainResult, sortBy: (typeof sortOptions)[number]) {
  if (sortBy === "Fastest") {
    return train.durationMinutes;
  }

  if (sortBy === "Departure") {
    return timeToMinutes(train.departureTime);
  }

  if (sortBy === "Arrival") {
    return timeToMinutes(train.arrivalTime);
  }

  return getLowestFare(train.fares);
}

function getSectionsForSort(sortBy: (typeof sortOptions)[number]) {
  if (sortBy === "Fastest") {
    return fastestSections;
  }

  if (sortBy === "Departure") {
    return departureSections;
  }

  if (sortBy === "Arrival") {
    return arrivalSections;
  }

  return cheapestSections;
}

function formatMinutesLabel(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const minuteValue = minutes % 60;
  const suffix = hours >= 12 ? "pm" : "am";
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;

  if (minuteValue === 0) {
    return `${displayHour}${suffix}`;
  }

  return `${displayHour}:${String(minuteValue).padStart(2, "0")}${suffix}`;
}

function SearchBarField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "date";
}) {
  return (
    <label className="flex min-h-[66px] min-w-0 flex-col justify-center rounded-[18px] border border-[rgba(0,0,0,0.08)] bg-white px-4 py-2">
      <span className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#6B6B6B]">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 min-w-0 border-0 bg-transparent p-0 text-base font-semibold text-[#1A1A1A] outline-none"
      />
    </label>
  );
}

function TrainResultsInner({ initialState }: { initialState: SearchFormState }) {
  const router = useRouter();
  const [searchForm, setSearchForm] = useState(initialState);
  const [selectedDate, setSelectedDate] = useState(initialState.travelDate);
  const [activeSort, setActiveSort] = useState<(typeof sortOptions)[number]>("Cheapest");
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

  const dateOptions = getDateOptions(searchForm.travelDate);
  const trainsForDate = buildTrainResults(searchForm.from, searchForm.to, selectedDate);

  const quotaCounts = quotaOptions.reduce<Record<string, number>>((accumulator, option) => {
    accumulator[option] = countMatches(trainsForDate, (train) =>
      train.fares.some((fare) => fare.quota === option)
    );
    return accumulator;
  }, {});

  const quickCounts = {
    acOnly: countMatches(trainsForDate, (train) =>
      train.fares.some((fare) => isAcClass(fare.classCode))
    ),
    availableOnly: countMatches(trainsForDate, (train) =>
      train.fares.some(
        (fare) => fare.status.startsWith("Available") || fare.status.startsWith("RAC")
      )
    ),
    freeCancellation: countMatches(trainsForDate, (train) =>
      train.fares.some((fare) => fare.freeCancellation)
    ),
    alternatePlan: countMatches(trainsForDate, (train) => Boolean(train.confirmedOptions)),
  };

  let filteredResults = trainsForDate.filter((train) => {
    const departureMinutes = timeToMinutes(train.departureTime);

    if (filters.acOnly && !train.fares.some((fare) => isAcClass(fare.classCode))) {
      return false;
    }

    if (
      filters.availableOnly &&
      !train.fares.some(
        (fare) => fare.status.startsWith("Available") || fare.status.startsWith("RAC")
      )
    ) {
      return false;
    }

    if (
      filters.freeCancellation &&
      !train.fares.some((fare) => fare.freeCancellation)
    ) {
      return false;
    }

    if (filters.alternatePlan && !train.confirmedOptions) {
      return false;
    }

    if (selectedQuotas.length > 0) {
      const quotaValues = selectedQuotas.map((quota) => `${quota} Quota`);
      if (
        !train.fares.some((fare) => {
          if (selectedQuotas.includes("General") && fare.quota === "General Quota") {
            return true;
          }

          if (selectedQuotas.includes("Ladies") && fare.quota === "Ladies Quota") {
            return true;
          }

          if (selectedQuotas.includes("Senior Citizen") && fare.quota === "Senior Citizen") {
            return true;
          }

          if (selectedQuotas.includes("Defence") && fare.quota === "Defence") {
            return true;
          }

          return quotaValues.includes(fare.quota);
        })
      ) {
        return false;
      }
    }

    if (departureMinutes < departureStart || departureMinutes > departureEnd) {
      return false;
    }

    if (searchForm.direct && !train.fares.some((fare) => fare.status.startsWith("Available"))) {
      return false;
    }

    return true;
  });

  if (searchForm.trainClass !== "ALL") {
    filteredResults = filteredResults.filter((train) =>
      train.fares.some((fare) => fare.classCode === searchForm.trainClass)
    );
  }

  filteredResults = [...filteredResults].sort((first, second) => {
    if (activeSort === "Fastest") {
      return first.durationMinutes - second.durationMinutes;
    }

    if (activeSort === "Departure") {
      return timeToMinutes(first.departureTime) - timeToMinutes(second.departureTime);
    }

    if (activeSort === "Arrival") {
      return timeToMinutes(first.arrivalTime) - timeToMinutes(second.arrivalTime);
    }

    return getLowestFare(first.fares) - getLowestFare(second.fares);
  });

  const groupedResults = getSectionsForSort(activeSort)
    .map((section) => {
      const trains = filteredResults.filter((train) => {
        const metricValue = getSortMetric(train, activeSort);
        return metricValue >= section.start && metricValue <= section.end;
      });

      return {
        ...section,
        trains,
        categories: Array.from(
          new Set(trains.map((train) => getTrainCategoryLabel(train.trainType)))
        ),
      };
    })
    .filter((section) => section.trains.length > 0);

  const handleDateSelection = (value: string) => {
    setSelectedDate(value);
    setSearchForm((current) => ({
      ...current,
      travelDate: value,
    }));
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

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
    setSelectedQuotas((current) =>
      current.includes(quota)
        ? current.filter((item) => item !== quota)
        : [...current, quota]
    );
  };

  const sliderStartPercent = (departureStart / 1439) * 100;
  const sliderEndPercent = (departureEnd / 1439) * 100;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF8F3] pb-14 pt-20 text-[#1A1A1A] sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[18px] border border-[rgba(0,0,0,0.08)] bg-white/95 p-3 shadow-[0_14px_34px_rgba(47,102,245,0.08)] backdrop-blur md:p-4">
          <form
            onSubmit={handleSearchSubmit}
            className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_0.9fr_0.9fr_auto] lg:items-center"
          >
            <SearchBarField
              label="From City"
              value={searchForm.from}
              onChange={(value) =>
                setSearchForm((current) => ({
                  ...current,
                  from: value,
                }))
              }
            />
            <button
              type="button"
              onClick={() =>
                setSearchForm((current) => ({
                  ...current,
                  from: current.to,
                  to: current.from,
                }))
              }
              className="inline-flex h-11 w-11 items-center justify-center justify-self-center rounded-[12px] border border-[rgba(0,0,0,0.08)] bg-white text-[#2F66F5] transition hover:border-[#2F66F5]/30 hover:bg-[#EFF4FF] md:col-span-2 lg:col-span-1"
              aria-label="Swap cities"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>
            <SearchBarField
              label="To City"
              value={searchForm.to}
              onChange={(value) =>
                setSearchForm((current) => ({
                  ...current,
                  to: value,
                }))
              }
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
                onChange={(event) =>
                  setSearchForm((current) => ({
                    ...current,
                    trainClass: event.target.value,
                  }))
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
              className="inline-flex h-[66px] w-full items-center justify-center rounded-[10px] bg-[#2F66F5] px-7 text-[0.98rem] font-semibold text-white transition hover:bg-[#1F53E4] md:col-span-2 lg:col-span-1 lg:w-auto"
            >
              <Search className="mr-2 h-4 w-4" />
              Find trains
            </button>
          </form>
        </div>

        <div className="mt-5 space-y-3">
          <div className="overflow-x-auto pb-1">
            <div className="flex min-w-max gap-2">
              {dateOptions.map((option) => {
                const selected = selectedDate === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleDateSelection(option.value)}
                    className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 transition ${
                      selected
                        ? "border-[#2F66F5] bg-[#2F66F5] text-white"
                        : "border-[rgba(0,0,0,0.08)] bg-white text-[#6B6B6B]"
                    }`}
                  >
                    <span className="text-[0.82rem] font-medium">{option.shortDay}</span>
                    <span className="text-sm font-semibold">{option.dateNumber}</span>
                    {getTrendIcon(option.trend, selected)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="text-[14px] font-medium text-[#1A1A1A]">
              {filteredResults.length} trains | {extractStationLabel(searchForm.from)} to{" "}
              {extractStationLabel(searchForm.to)} | {formatHeaderDate(selectedDate)}
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full bg-white px-3 py-1 text-[#6B6B6B] ring-1 ring-[rgba(0,0,0,0.08)]">
                Departure window: {formatMinutesLabel(departureStart)} to {formatMinutesLabel(departureEnd)}
              </span>
              {filters.acOnly ? (
                <span className="rounded-full bg-[#EFF4FF] px-3 py-1 text-[#2F66F5]">
                  AC trains only
                </span>
              ) : null}
              {filters.availableOnly ? (
                <span className="rounded-full bg-[#EEFDF4] px-3 py-1 text-[#15803D]">
                  Available or RAC
                </span>
              ) : null}
            </div>
          </div>

          <div className="overflow-x-auto pb-1 lg:max-w-full">
            <div className="flex min-w-max gap-2 lg:justify-end">
              {sortOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveSort(option)}
                  className={`rounded-full border px-4 py-2 text-[0.9rem] font-medium transition ${
                    activeSort === option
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

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-4">
          <section className="order-2 space-y-5 lg:order-2">
            {filteredResults.length === 0 ? (
              <div className="rounded-xl border border-[rgba(0,0,0,0.08)] bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-[#1A1A1A]">
                  No trains match your filters
                </h2>
                <p className="mt-2 text-sm text-[#6B6B6B]">
                  Try another travel date or widen the departure window.
                </p>
              </div>
            ) : null}

            {groupedResults.map((group) => (
              <div key={group.key} className="space-y-3">
                <div className="flex flex-col gap-3 border-b border-[rgba(0,0,0,0.08)] pb-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-semibold text-[#1A1A1A]">
                        {group.label}
                      </h2>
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
                    className="group min-w-0 overflow-hidden rounded-xl border border-[rgba(0,0,0,0.08)] bg-white p-4 transition hover:shadow-[0_16px_32px_rgba(47,102,245,0.1)] sm:p-5"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-[#6B6B6B]">
                            #{train.number}
                          </span>
                          <span className="inline-flex rounded-full bg-[#FFF4E5] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#AF6B00]">
                            {getTrainCategoryLabel(train.trainType)}
                          </span>
                        </div>
                        <h3 className="mt-2 text-[15px] font-medium text-[#1A1A1A] sm:text-[1rem]">
                          {train.name}
                        </h3>
                      </div>

                      
                    </div>

                    <div className="mt-5">
                      <div className="grid items-center gap-4 md:grid-cols-[110px_minmax(0,1fr)_110px]">
                        <div>
                          <p className="text-[16px] font-semibold text-[#1A1A1A]">
                            {train.departureTime}
                          </p>
                          <p className="mt-1 text-xs text-[#6B6B6B]">{train.fromStation}</p>
                        </div>

                        <div className="flex flex-col items-center">
                          <div className="relative w-full">
                            <div className="absolute left-0 right-0 top-1/2 border-t border-[rgba(0,0,0,0.08)]" />
                            <div className="relative mx-auto w-fit bg-white px-3 text-xs text-[#6B6B6B]">
                              {train.durationLabel}
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                            {dayLabels.map((label, index) => {
                              const active = train.runningDays.includes(index);

                              return (
                                <span
                                  key={`${train.id}-${label}-${index}`}
                                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                                    active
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
                          <p className="text-[16px] font-semibold text-[#1A1A1A]">
                            {train.arrivalTime}
                          </p>
                          <p className="mt-1 text-xs text-[#6B6B6B]">{train.toStation}</p>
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

          <aside className="order-1 h-fit w-full lg:order-1 lg:w-72">
            <div className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-5 lg:sticky lg:top-24">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((current) => !current)}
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
                  className={`h-4 w-4 shrink-0 text-[#6B6B6B] transition ${
                    mobileFiltersOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id="train-results-filters"
                className={`${mobileFiltersOpen ? "mt-4 block" : "hidden"} space-y-4 lg:mt-0 lg:block`}
              >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6B6B6B]">
                  Refine results
                </p>
                <div className="mt-4 space-y-3">
                  <label className="flex items-center gap-3 text-sm text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={filters.acOnly}
                      onChange={(event) =>
                        setFilters((current) => ({
                          ...current,
                          acOnly: event.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-[rgba(0,0,0,0.12)] text-[#2F66F5]"
                    />
                    AC <span className="text-[#6B6B6B]">({quickCounts.acOnly})</span>
                  </label>
                  <label className="flex items-center gap-3 text-sm text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={filters.availableOnly}
                      onChange={(event) =>
                        setFilters((current) => ({
                          ...current,
                          availableOnly: event.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-[rgba(0,0,0,0.12)] text-[#2F66F5]"
                    />
                    Available <span className="text-[#6B6B6B]">({quickCounts.availableOnly})</span>
                  </label>
                </div>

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
                      onChange={(event) =>
                        setDepartureStart(
                          Math.min(Number(event.target.value), departureEnd - 60)
                        )
                      }
                      className="pointer-events-none absolute inset-0 h-8 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#2F66F5] [&::-webkit-slider-thumb]:bg-white"
                    />
                    <input
                      type="range"
                      min={0}
                      max={1439}
                      value={departureEnd}
                      onChange={(event) =>
                        setDepartureEnd(
                          Math.max(Number(event.target.value), departureStart + 60)
                        )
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

              <div className="border-t border-[rgba(0,0,0,0.08)] pt-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6B6B6B]">
                  Booking options
                </p>
                <div className="mt-4 space-y-3">
                  <label className="flex items-center gap-3 text-sm text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={filters.freeCancellation}
                      onChange={(event) =>
                        setFilters((current) => ({
                          ...current,
                          freeCancellation: event.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-[rgba(0,0,0,0.12)] text-[#2F66F5]"
                    />
                    Free cancellation{" "}
                    <span className="text-[#6B6B6B]">({quickCounts.freeCancellation})</span>
                  </label>
                  <label className="flex items-center gap-3 text-sm text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={filters.alternatePlan}
                      onChange={(event) =>
                        setFilters((current) => ({
                          ...current,
                          alternatePlan: event.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-[rgba(0,0,0,0.12)] text-[#2F66F5]"
                    />
                    Alternate plan{" "}
                    <span className="text-[#6B6B6B]">({quickCounts.alternatePlan})</span>
                  </label>
                </div>
              </div>

              <div className="border-t border-[rgba(0,0,0,0.08)] pt-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6B6B6B]">
                  Seat quota
                </p>
                <div className="mt-4 space-y-3">
                  {quotaOptions.map((quota) => {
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

export default function TrainResultsPage() {
  const searchParams = useSearchParams();
  const initialState = parseSearchParams(searchParams);

  return <TrainResultsInner key={searchParams.toString()} initialState={initialState} />;
}
