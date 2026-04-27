"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FAQ_DATA } from "@/data/Faq";
import {
  ArrowRightLeft,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  Users,
} from "lucide-react";

const bookingTabs = [
  "Book Train Tickets",
  "Check PNR Status",
  "Live Train Status",
];

const tripModes = ["One-way", "Round-trip", "Multi-city"];

const travellerOptions = [
  "1 Adult",
  "2 Adults",
  "3 Adults",
  "4 Adults",
  "5 Adults",
  "6 Adults",
];

const paymentOptions = [
  "UPI",
  "Card",
  "Net Banking",
  "Wallet",
  "EMI",
  "Pay Later",
];

const stationOptions = [
  "New Delhi (NDLS)",
  "Old Delhi (DLI)",
  "Hazrat Nizamuddin (NZM)",
  "Kanpur Central (CNB)",
  "Lucknow Charbagh (LKO)",
  "Varanasi Junction (BSB)",
  "Prayagraj Junction (PRYJ)",
  "Patna Junction (PNBE)",
  "Howrah Junction (HWH)",
  "Sealdah (SDAH)",
  "Mumbai Central (MMCT)",
  "Bandra Terminus (BDTS)",
  "Ahmedabad Junction (ADI)",
  "Jaipur Junction (JP)",
  "Chandigarh Junction (CDG)",
  "Bhopal Junction (BPL)",
  "Nagpur Junction (NGP)",
  "Pune Junction (PUNE)",
  "Chennai Central (MAS)",
  "Bengaluru City (SBC)",
  "Secunderabad Junction (SC)",
  "Ernakulam Junction (ERS)",
];

const trainClasses = [
  { code: "ALL", label: "All Classes" },
  { code: "SL", label: "Sleeper Class" },
  { code: "3A", label: "Third AC" },
  { code: "2A", label: "Second AC" },
  { code: "1A", label: "First AC" },
  { code: "2S", label: "Second Seating" },
  { code: "EV", label: "Vistadome AC" },
  { code: "CC", label: "AC Chair Car" },
];

const offerTabs = ["Trains", "All Offers", "Holidays", "Weekend", "Scenic", "Premium"];

const trainFaqItems = Object.values(FAQ_DATA.Train).flat().slice(0, 6);

const trainOffers = [
  {
    id: "summer-shimla",
    title: "Himalayan Holiday Escape",
    description: "Save up to 35% on Delhi to Shimla rail holidays with hotel add-ons.",
    route: "New Delhi to Kalka",
    location: "Himachal Pradesh",
    category: "Holidays",
    cta: "Book Holiday",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "goa-weekend",
    title: "Weekend Beach Train Deal",
    description: "Short-break fares and seat offers for coastal weekend routes.",
    route: "Mumbai to Goa",
    location: "Goa",
    category: "Weekend",
    cta: "View Weekend Deal",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "kerala-scenic",
    title: "Scenic Kerala Rail Journey",
    description: "Extra savings on lush route bookings with scenic window-seat options.",
    route: "Ernakulam to Alappuzha",
    location: "Kerala",
    category: "Scenic",
    cta: "Explore Route",
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "jaipur-premium",
    title: "Royal Rajasthan Premium Run",
    description: "Premium class deals for elegant city-to-city Rajasthan rail journeys.",
    route: "Jaipur to Udaipur",
    location: "Rajasthan",
    category: "Premium",
    cta: "View Premium Fare",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "varanasi-holiday",
    title: "Spiritual Circuit Offer",
    description: "Festival-season train discounts across holy-city travel routes.",
    route: "Varanasi to Prayagraj",
    location: "Uttar Pradesh",
    category: "Holidays",
    cta: "See Festival Offer",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ooty-weekend",
    title: "Hill Weekend Rail Saver",
    description: "Get special fares for quick mountain breaks and weekend departures.",
    route: "Mettupalayam to Ooty",
    location: "Tamil Nadu",
    category: "Weekend",
    cta: "Check Seats",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "kashmir-scenic",
    title: "Valley View Scenic Special",
    description: "Panoramic train journeys with seasonal fare drops for mountain travel lovers.",
    route: "Banihal to Srinagar",
    location: "Jammu & Kashmir",
    category: "Scenic",
    cta: "View Scenic Fares",
    image:
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "amritsar-holiday",
    title: "Golden Temple Holiday Route",
    description: "Save on festive trips and family rail breaks to Punjab heritage destinations.",
    route: "New Delhi to Amritsar",
    location: "Punjab",
    category: "Holidays",
    cta: "See Holiday Fares",
    image:
      "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "konkan-weekend",
    title: "Konkan Weekend Escape",
    description: "Special weekend seats with coastal views and lower fares on popular train routes.",
    route: "Ratnagiri to Madgaon",
    location: "Konkan Coast",
    category: "Weekend",
    cta: "Grab Weekend Deal",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "deccan-premium",
    title: "Deccan Premium Comfort Deal",
    description: "Premium train class savings for business and comfort-first intercity travel.",
    route: "Hyderabad to Bengaluru",
    location: "South India",
    category: "Premium",
    cta: "Check Premium Offer",
    image:
      "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "darjeeling-scenic",
    title: "Darjeeling Toy Train Experience",
    description: "Special scenic fares for iconic hill routes and curated travel add-ons.",
    route: "New Jalpaiguri to Darjeeling",
    location: "West Bengal",
    category: "Scenic",
    cta: "Explore Toy Train",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ayodhya-holiday",
    title: "Ayodhya Pilgrimage Rail Offer",
    description: "Reduced fares and packaged rail journeys for faith-based destination travel.",
    route: "Lucknow to Ayodhya",
    location: "Uttar Pradesh",
    category: "Holidays",
    cta: "Plan Pilgrimage",
    image:
      "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?auto=format&fit=crop&w=900&q=80",
  },
];

const trainHeroImage =
  "linear-gradient(135deg, rgba(15,23,42,0.52), rgba(15,23,42,0.22)), url('https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1600&q=80')";

function getTodayInputValue() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function formatTravelDate(value) {
  if (!value) {
    return "";
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    weekday: "short",
  }).format(date);
}

function DateField({ label, value, onChange, min, inputRef }) {
  const openPicker = () => {
    if (!inputRef?.current) {
      return;
    }

    if (typeof inputRef.current.showPicker === "function") {
      inputRef.current.showPicker();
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
}) {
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

      {isOpen ? (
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
              <p className="px-4 py-3 text-sm text-slate-500">
                No matching stations found.
              </p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function SelectChip({ icon: Icon, label, value, displayValue, options, onChange }) {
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

export default function TrainsPage() {
  const router = useRouter();
  const [selectedTripMode, setSelectedTripMode] = useState(tripModes[1]);
  const [classMenuOpen, setClassMenuOpen] = useState(false);
  const [activeStationField, setActiveStationField] = useState(null);
  const [activeOfferTab, setActiveOfferTab] = useState("Trains");
  const [openFaqItems, setOpenFaqItems] = useState(() => ({
    0: true,
    1: true,
    2: true,
    3: true,
  }));
  const [searchMessage, setSearchMessage] = useState("");
  const [searchError, setSearchError] = useState("");
  const [minTravelDate] = useState(getTodayInputValue);
  const departInputRef = useRef(null);
  const offersScrollerRef = useRef(null);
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
    trainClasses.find((item) => item.code === formData.trainClass) ?? trainClasses[0];

  const filteredOffers =
    activeOfferTab === "Trains" || activeOfferTab === "All Offers"
      ? trainOffers
      : trainOffers.filter((offer) => offer.category === activeOfferTab);

  const getStationSuggestions = (query, otherFieldValue) => {
    const normalizedQuery = query.trim().toLowerCase();
    const normalizedOther = otherFieldValue.trim().toLowerCase();

    return stationOptions
      .filter((station) => station.toLowerCase() !== normalizedOther)
      .filter((station) => {
        if (!normalizedQuery) {
          return true;
        }

        return station.toLowerCase().includes(normalizedQuery);
      })
      .slice(0, 7);
  };

  const fromSuggestions = getStationSuggestions(formData.from, formData.to);
  const toSuggestions = getStationSuggestions(formData.to, formData.from);

  const handleFieldChange = (field) => (event) => {
    const value =
      event?.target?.type === "checkbox" ? event.target.checked : event.target.value;

    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
    setClassMenuOpen(false);
    setActiveStationField(null);
    setSearchError("");
    setSearchMessage("");
  };

  const handleStationInputChange = (field) => (event) => {
    const value = event.target.value;

    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
    setClassMenuOpen(false);
    setActiveStationField(field);
    setSearchError("");
    setSearchMessage("");
  };

  const handleStationSelect = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
    setActiveStationField(null);
    setSearchError("");
    setSearchMessage("");
  };

  const handleClassSelect = (classCode) => {
    setFormData((current) => ({
      ...current,
      trainClass: classCode,
    }));
    setClassMenuOpen(false);
    setSearchError("");
    setSearchMessage("");
  };

  const handleSwapStations = () => {
    setFormData((current) => ({
      ...current,
      from: current.to,
      to: current.from,
    }));
    setActiveStationField(null);
    setSearchError("");
    setSearchMessage("");
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const from = formData.from.trim();
    const to = formData.to.trim();

    if (!from || !to || !formData.travelDate) {
      setSearchError("Please fill From, To, and Depart date before searching.");
      setSearchMessage("");
      return;
    }

    if (from.toLowerCase() === to.toLowerCase()) {
      setSearchError("From and To stations must be different.");
      setSearchMessage("");
      return;
    }

    setClassMenuOpen(false);
    setActiveStationField(null);
    setSearchError("");
    setSearchMessage("");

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

  const handleOfferTabChange = (tab) => {
    setActiveOfferTab(tab);

    if (offersScrollerRef.current) {
      offersScrollerRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollOffers = (direction) => {
    const container = offersScrollerRef.current;

    if (!container) {
      return;
    }

    const firstCard = container.querySelector("[data-offer-card='true']");
    const scrollAmount = firstCard
      ? firstCard.getBoundingClientRect().width + 16
      : container.clientWidth * 0.9;

    container.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  const toggleFaqItem = (index) => {
    setOpenFaqItems((current) => ({
      ...current,
      [index]: !current[index],
    }));
  };

  return (
    <main className="bg-slate-50 pt-24 text-slate-950">
      <section className="py-8 sm:py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[34px] border border-slate-200 bg-white p-4 shadow-[0_24px_70px_rgba(15,23,42,0.1)] sm:p-6 lg:p-7">
            <div className="flex flex-col gap-5 border-b border-slate-200/80 pb-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                {bookingTabs.map((tab, index) => (
                  <button
                    key={tab}
                    type="button"
                    className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition ${
                      index === 0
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

            <div className="relative mt-6 overflow-visible rounded-[30px]">
              <div
                className="relative min-h-[470px] overflow-hidden rounded-[30px] bg-cover bg-center sm:min-h-[500px] lg:min-h-[520px]"
                style={{ backgroundImage: trainHeroImage }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.1),transparent_30%),linear-gradient(180deg,rgba(15,23,42,0.18),rgba(15,23,42,0.68))]" />
                <div className="relative flex min-h-[470px] flex-col items-center justify-start px-6 pb-60 pt-10 text-center text-white sm:min-h-[500px] sm:px-10 sm:pb-64 sm:pt-12 lg:min-h-[520px] lg:pb-[17rem] lg:pt-14">
                  <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-100 backdrop-blur-sm">
                    Signature Rail Trips
                  </span>
                  <h1 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[3rem]">
                    Book your train journey with Cognexia Safar
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-100 sm:text-[0.95rem]">
                    Search routes, pick classes, and confirm your next destination with a booking experience layered right on top of the journey.
                  </p>
                </div>
              </div>

              <div className="absolute inset-x-3 bottom-3 z-20 sm:left-1/2 sm:w-[min(92%,1020px)] sm:-translate-x-1/2 sm:bottom-5 lg:w-[min(88%,1040px)] lg:bottom-6">
                <div className="rounded-[24px] border border-slate-200/90 bg-white/98 p-3.5 shadow-[0_20px_48px_rgba(15,23,42,0.16)] backdrop-blur-sm sm:p-4">
                  <div className="flex flex-wrap gap-2">
                    {tripModes.map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setSelectedTripMode(mode)}
                        className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                          selectedTripMode === mode
                            ? "bg-blue-100 text-blue-700 shadow-sm"
                            : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  <form className="mt-3.5" onSubmit={handleSearch}>
                    <div className="grid gap-2.5 lg:grid-cols-[1.12fr_auto_1.12fr_0.95fr_0.95fr] lg:items-start">
                      <StationInput
                        label="From"
                        value={formData.from}
                        onChange={handleStationInputChange("from")}
                        onSelect={(value) => handleStationSelect("from", value)}
                        placeholder="Enter boarding station"
                        suggestions={fromSuggestions}
                        isOpen={activeStationField === "from"}
                        onFocus={() => setActiveStationField("from")}
                        onBlur={(event) => {
                          if (!event.currentTarget.contains(event.relatedTarget)) {
                            setActiveStationField(null);
                          }
                        }}
                      />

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

                      <StationInput
                        label="To"
                        value={formData.to}
                        onChange={handleStationInputChange("to")}
                        onSelect={(value) => handleStationSelect("to", value)}
                        placeholder="Enter destination station"
                        suggestions={toSuggestions}
                        isOpen={activeStationField === "to"}
                        onFocus={() => setActiveStationField("to")}
                        onBlur={(event) => {
                          if (!event.currentTarget.contains(event.relatedTarget)) {
                            setActiveStationField(null);
                          }
                        }}
                      />

                      <DateField
                        label="Depart"
                        min={minTravelDate || undefined}
                        value={formData.travelDate}
                        onChange={handleFieldChange("travelDate")}
                        inputRef={departInputRef}
                      />

                      <div
                        className="relative"
                        onBlur={(event) => {
                          if (!event.currentTarget.contains(event.relatedTarget)) {
                            setClassMenuOpen(false);
                          }
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActiveStationField(null);
                            setClassMenuOpen((current) => !current);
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
                              className={`h-4 w-4 shrink-0 text-slate-500 transition ${
                                classMenuOpen ? "rotate-180" : ""
                              }`}
                            />
                          </span>
                        </button>

                        {classMenuOpen ? (
                          <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
                            <div className="max-h-72 overflow-y-auto py-1">
                              {trainClasses.map((item) => (
                                <button
                                  key={item.code}
                                  type="button"
                                  onClick={() => handleClassSelect(item.code)}
                                  className={`flex w-full items-center justify-between px-4 py-3 text-left transition ${
                                    formData.trainClass === item.code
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
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-2.5 rounded-[22px] border border-slate-200 bg-slate-50/85 p-2.5">
                      <div className="grid gap-2.5 lg:grid-cols-[minmax(0,1.15fr)_minmax(170px,0.78fr)_minmax(170px,0.78fr)_auto] lg:items-center">
                        <div className="min-w-0 rounded-[16px] bg-white/70 px-3.5 py-2.5">
                          <label className="inline-flex cursor-pointer items-center gap-2.5 text-base text-slate-700">
                            <input
                              type="checkbox"
                              checked={formData.flexible}
                              onChange={handleFieldChange("flexible")}
                              className="sr-only"
                            />
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                                formData.flexible
                                  ? "border-blue-500 bg-blue-50"
                                  : "border-slate-400 bg-white"
                              }`}
                            >
                              {formData.flexible ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
                              ) : null}
                            </span>
                            <span className="text-[0.98rem] font-semibold">Direct trains only</span>
                          </label>
                          <p className="pl-7.5 pt-1 text-[0.92rem] leading-6 text-slate-500">
                            Keep your results focused on simpler routes with fewer stop changes.
                          </p>
                        </div>

                        <SelectChip
                          icon={Users}
                          value={formData.travellers}
                          label="Travellers"
                          options={travellerOptions}
                          onChange={handleFieldChange("travellers")}
                        />
                        <SelectChip
                          icon={CalendarDays}
                          value={formData.payment}
                          label="Payment"
                          options={paymentOptions}
                          onChange={handleFieldChange("payment")}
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

                    {searchError ? (
                      <p className="mt-4 text-sm font-medium text-rose-600">{searchError}</p>
                    ) : null}

                    {!searchError && searchMessage ? (
                      <p className="mt-4 text-sm font-medium text-emerald-700">
                        {searchMessage}
                      </p>
                    ) : null}
                  </form>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-[30px] border border-slate-200/90 bg-white/96 px-5 py-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)] sm:px-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                        Train Offers
                      </h2>
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                        Location Wise Deals
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">
                      Holiday offers, weekend train deals, and route-based discounts with real destination highlights.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-start lg:self-auto">
                    <button
                      type="button"
                      onClick={() => scrollOffers("prev")}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
                      aria-label="Previous train offers"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollOffers("next")}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
                      aria-label="Next train offers"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {offerTabs.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => handleOfferTabChange(tab)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        activeOfferTab === tab
                          ? "bg-blue-600 text-white shadow-sm"
                          : "bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div
                  ref={offersScrollerRef}
                  className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {filteredOffers.map((offer) => (
                    <article
                      key={offer.id}
                      data-offer-card="true"
                      className="flex min-w-[284px] flex-1 snap-start flex-col overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.08)] sm:min-w-[320px] lg:min-w-[360px]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="h-44 w-full object-cover"
                      />
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                              {offer.category}
                            </p>
                            <h3 className="mt-2 text-xl font-semibold leading-tight text-slate-950">
                              {offer.title}
                            </h3>
                          </div>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                          
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-6 text-slate-600">
                          {offer.description}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                          <span className="rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700">
                            {offer.route}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-4 w-4 text-blue-600" />
                            {offer.location}
                          </span>
                        </div>

                        <button
                          type="button"
                          className="mt-6 inline-flex items-center justify-center rounded-full border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
                        >
                          {offer.cta}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {!filteredOffers.length ? (
                  <p className="mt-4 text-sm text-slate-500">
                    No offers available in this category right now.
                  </p>
                ) : null}
            </div>

              
          </div>
        </div>
      </section>


    </main>   
  );
}
