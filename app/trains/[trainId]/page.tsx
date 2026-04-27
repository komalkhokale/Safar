"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  BadgePercent,
  Check,
  ChevronDown,
  CirclePlus,
  Mail,
  Phone,
  Shield,
  Sparkles,
  Ticket,
  Trash2,
  UserRound,
} from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import { trainSearchTemplates, type TrainFareOption } from "@/data/trainSearchData";
import {
  type BookingConfirmPayload,
  formatTicketDate,
  formatTicketStation,
  normalizeQuotaLabel,
} from "@/lib/booking";
import { savePendingTrainBooking } from "@/lib/pendingTrainBooking";

type TravellerForm = {
  id: number;
  fullName: string;
  age: string;
  gender: string;
  berthPreference: string;
  foodPreference: string;
};

type ValidationState = {
  travellers?: string;
  travellerRows: Record<number, string>;
  irctcUsername?: string;
  irctcPassword?: string;
  email?: string;
  mobile?: string;
  terms?: string;
};

const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];
const states = [
  "Maharashtra",
  "Delhi",
  "Uttar Pradesh",
  "Rajasthan",
  "Gujarat",
  "Karnataka",
  "Tamil Nadu",
  "West Bengal",
];
const berthOptions = ["No Preference", "Lower", "Middle", "Upper", "Side Lower", "Side Upper"];
const foodOptions = ["Regular", "Veg", "Jain", "Diabetic Friendly"];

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

function getDateLabel(value: string) {
  if (!value) {
    return "";
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    weekday: "short",
  }).format(date);
}

function getArrivalDateLabel(value: string, durationMinutes: number) {
  if (!value) {
    return "";
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setMinutes(date.getMinutes() + durationMinutes);

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    weekday: "short",
  }).format(date);
}

function formatFareAmount(price: number) {
  return `Rs ${price}`;
}

function parseTravellerCount(value: string | null) {
  const count = Number((value ?? "1").split(" ")[0]);
  return Number.isFinite(count) && count > 0 ? count : 1;
}

function getFareMeta(
  templateId: string,
  fareIndex: number,
  isAlternatePlan: boolean
): TrainFareOption | null {
  const template = trainSearchTemplates.find((item) => item.id === templateId);

  if (!template) {
    return null;
  }

  const source = isAlternatePlan ? template.confirmedOptions?.fares ?? [] : template.fares;
  return source[fareIndex] ?? source[0] ?? null;
}

function BookingSummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between gap-4 ${strong ? "text-base font-semibold text-slate-950" : "text-sm text-slate-600"}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

export default function TrainDetailPage() {
  const router = useRouter();
  const params = useParams<{ trainId: string }>();
  const searchParams = useSearchParams();
  const trainId = Array.isArray(params.trainId) ? params.trainId[0] : params.trainId;
  const template = trainSearchTemplates.find((item) => item.id === trainId);

  const from = searchParams.get("from") ?? "New Delhi (NDLS)";
  const to = searchParams.get("to") ?? "Kanpur Central (CNB)";
  const travelDate = searchParams.get("travelDate") ?? "";
  const travellerCount = parseTravellerCount(searchParams.get("travellers"));
  const fareIndex = Number(searchParams.get("fareIndex") ?? "0");
  const isAlternatePlan = searchParams.get("alt") === "true";
  const selectedFare = trainId ? getFareMeta(trainId, fareIndex, isAlternatePlan) : null;

  const originStations = buildStationVariants(from, "origin");
  const destinationStations = buildStationVariants(to, "destination");

  const [boardingStation, setBoardingStation] = useState(originStations[0]);
  const [travellers, setTravellers] = useState<TravellerForm[]>([]);
  const [travellerId, setTravellerId] = useState(1);
  const [refundPlan, setRefundPlan] = useState<"refund" | "standard">("refund");
  const [irctcUsername, setIrctcUsername] = useState("");
  const [irctcPassword, setIrctcPassword] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [couponEnabled, setCouponEnabled] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [selectedState, setSelectedState] = useState(states[0]);
  const [saveBilling, setSaveBilling] = useState(true);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [validation, setValidation] = useState<ValidationState>({ travellerRows: {} });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const adultBaseFare = selectedFare?.price ?? 0;
  const cateringCharge = selectedFare?.classCode === "1A" ? 560 : selectedFare?.classCode === "EC" ? 420 : 280;
  const reservationCharge = 60;
  const superfastCharge = template?.trainType.includes("Rajdhani") || template?.trainType.includes("Vande Bharat") ? 75 : 45;
  const tax = Math.round((adultBaseFare + cateringCharge) * 0.05);
  const refundShieldPerTraveller = refundPlan === "refund" ? 189 : 0;
  const couponDiscountPerTraveller = couponCode.trim().toUpperCase() === "TRAIN50" ? 50 : 0;
  const totalPerTraveller =
    adultBaseFare + cateringCharge + reservationCharge + superfastCharge + tax + refundShieldPerTraveller - couponDiscountPerTraveller;
  const totalPayable = totalPerTraveller * Math.max(travellerCount, 1);

  const runningDays = template?.runningDays ?? [];
  const travellersAdded = travellers.length;

  const addTraveller = () => {
    setTravellers((current) => [
      ...current,
      {
        id: travellerId,
        fullName: "",
        age: "",
        gender: "",
        berthPreference: berthOptions[0],
        foodPreference: foodOptions[0],
      },
    ]);
    setTravellerId((current) => current + 1);
    setValidation((current) => ({ ...current, travellers: undefined }));
  };

  const updateTraveller = (id: number, field: keyof TravellerForm, value: string) => {
    setTravellers((current) =>
      current.map((traveller) =>
        traveller.id === id ? { ...traveller, [field]: value } : traveller
      )
    );
    setValidation((current) => ({
      ...current,
      travellerRows: { ...current.travellerRows, [id]: "" },
    }));
  };

  const removeTraveller = (id: number) => {
    setTravellers((current) => current.filter((traveller) => traveller.id !== id));
  };

  const applyCoupon = () => {
    const normalized = couponCode.trim().toUpperCase();

    if (!couponEnabled) {
      setCouponMessage("Enable coupon option first.");
      return;
    }

    if (normalized === "TRAIN50") {
      setCouponMessage("Coupon applied. Rs 50 off per traveller.");
      return;
    }

    setCouponMessage("Invalid coupon. Try TRAIN50.");
  };

  const validateForm = () => {
    const nextValidation: ValidationState = { travellerRows: {} };

    if (travellers.length === 0) {
      nextValidation.travellers = "Please add at least one traveller.";
    }

    travellers.forEach((traveller) => {
      if (!traveller.fullName.trim() || !traveller.age.trim() || !traveller.gender) {
        nextValidation.travellerRows[traveller.id] =
          "Enter full name, age, and gender for this traveller.";
      }
    });

    if (irctcUsername.trim().length < 3) {
      nextValidation.irctcUsername = "Please enter a valid IRCTC username.";
    }

    if (irctcPassword.trim().length < 4) {
      nextValidation.irctcPassword = "Please enter your IRCTC password.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextValidation.email = "Please enter a correct email.";
    }

    if (!/^\d{10}$/.test(mobile.trim())) {
      nextValidation.mobile = "Please enter a valid 10-digit mobile number.";
    }

    if (!acceptTerms) {
      nextValidation.terms = "Please accept the terms to continue.";
    }

    setValidation(nextValidation);
    return (
      !nextValidation.travellers &&
      !nextValidation.irctcUsername &&
      !nextValidation.irctcPassword &&
      !nextValidation.email &&
      !nextValidation.mobile &&
      !nextValidation.terms &&
      Object.values(nextValidation.travellerRows).every((value) => !value)
    );
  };

  const buildBookingPayload = (): BookingConfirmPayload | null => {
    if (!template || !selectedFare) {
      return null;
    }

    return {
      passengerName: travellers[0]?.fullName.trim() ?? "",
      age: Number(travellers[0]?.age ?? 0),
      gender: travellers[0]?.gender ?? "",
      berth: travellers[0]?.berthPreference ?? berthOptions[0],
      passengers: travellers.map((traveller) => ({
        name: traveller.fullName.trim(),
        age: Number(traveller.age ?? 0),
        gender: traveller.gender,
        berth: traveller.berthPreference,
        status: "CONFIRMED",
      })),
      trainNumber: template.number,
      trainName: template.name,
      from: formatTicketStation(boardingStation),
      to: formatTicketStation(destinationStations[0]),
      date: formatTicketDate(travelDate),
      departureTime: template.departureTime,
      arrivalTime: template.arrivalTime,
      duration: template.durationLabel,
      class: selectedFare.classCode,
      quota: normalizeQuotaLabel(selectedFare.quota),
      platform: "TBD",
      fare: {
        baseFare: adultBaseFare,
        cateringCharge,
        tax,
        reservationCharge,
        superfastCharge,
        refundShield: refundShieldPerTraveller,
        totalPerAdult: totalPerTraveller,
        totalPayable,
      },
      email: email.trim(),
      mobile: mobile.trim(),
      contact: {
        email: email.trim(),
        mobile: mobile.trim(),
      },
    };
  };

  const handleBookTicket = () => {
    if (!validateForm()) {
      return;
    }

    const payload = buildBookingPayload();

    if (!payload) {
      setBookingError("Selected train details are unavailable. Please choose your ticket again.");
      return;
    }

    try {
      setBookingError("");
      setIsSubmitting(true);
      savePendingTrainBooking(payload);
      router.push("/payment");
    } catch {
      setBookingError("Unable to continue to payment right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!template || !selectedFare) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-24 text-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            Train Booking
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Booking details could not be loaded
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            The selected fare is missing or expired. Please go back to train results and choose a ticket again.
          </p>
        </div>
      </main>
    );
  }

  const travellerSlotsRemaining = Math.max(travellerCount - travellersAdded, 0);

  return (
    <main className="min-h-screen bg-[#F7F8FB] pb-16 pt-20 text-slate-950 sm:pt-24">
      

      <section className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="order-2 space-y-6 lg:order-1">
            <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.06)] sm:p-6">
              <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_280px]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-lg font-semibold tracking-tight text-slate-950 sm:text-xl">
  {template.name}
</h2>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                      {template.trainType.split(" - ")[0]}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    #{template.number} | Departs on:{" "}
                    {dayLabels.map((label, index) => (
                      <span
                        key={`${template.id}-${label}-${index}`}
                        className={runningDays.includes(index) ? "text-teal-600" : "text-slate-300"}
                      >
                        {label}
                      </span>
                    ))}
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-[120px_minmax(0,1fr)_120px] sm:items-start">
                    <div>
                      <p className="text-[1.2rem] font-semibold tracking-tight text-slate-950 sm:text-[1.4rem]">
                        {template.departureTime}
                      </p>
                      <p className="text-lg text-slate-400">{getDateLabel(travelDate)}</p>
                      <p className="mt-2 text-sm text-slate-600">{originStations[0]}</p>
                    </div>

                    <div className="pt-3 text-center">
                      <p className="text-sm font-medium text-slate-500">{template.durationLabel}</p>
                      <div className="mt-4 h-px bg-slate-200" />
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-[1.2rem] font-semibold tracking-tight text-slate-950 sm:text-[1.4srem]">
                        {template.arrivalTime}
                      </p>
                      <p className="text-lg text-slate-400">{getArrivalDateLabel(travelDate, template.durationMinutes)}</p>
                      <p className="mt-2 text-sm text-slate-600">{destinationStations[0]}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <p className="text-[0.95rem] font-semibold text-slate-950">Availability Status</p>
                    <div className="mt-3 rounded-2xl border border-slate-200 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[1.2rem] font-semibold text-slate-950">
                          {selectedFare.classCode}
                        </span>
                        <span className="text-[1.2rem] font-semibold text-orange-500">
                          {selectedFare.status}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-500">{selectedFare.updated}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-base font-semibold text-slate-950">Your Boarding Station</p>
                    <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3">
                      <div className="flex items-center gap-3">
                        <Ticket className="h-5 w-5 text-blue-600" />
                        <select
                          value={boardingStation}
                          onChange={(event) => setBoardingStation(event.target.value)}
                          className="w-full border-0 bg-transparent text-sm font-medium text-slate-800 outline-none"
                        >
                          {originStations.map((station, index) => (
                            <option key={`${station}-${index}`} value={station}>
                              {station} - {template.departureTime} ({getDateLabel(travelDate)})
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="h-4 w-4 text-slate-400" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#DDF7F3] p-4 text-[#0B7E88]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <BadgePercent className="mt-1 h-5 w-5 shrink-0" />
                      <p className="text-[0.88rem] font-semibold leading-6 sm:text-[0.92rem]">
                        Zero convenience fees for logged-in users
                      </p>
                    </div>
                    <button type="button" className="text-sm font-semibold text-[#046C73] underline">
                      Login
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-blue-100 bg-[#EAF4FF] p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] sm:p-6">
              <div className="flex items-start gap-3">
                <Shield className="mt-1 h-6 w-6 text-[#1681FF]" />
                <div>
                  <h3 className="text-[1.2rem] font-semibold tracking-tight text-slate-950 sm:text-[1.4rem]">
                    Get full ticket fare refund on cancellation
                  </h3>
                  <p className="mt-1 text-lg text-slate-700">
                    Just at Rs {refundShieldPerTraveller || 189} per person
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setRefundPlan("refund")}
                  className={`rounded-2xl border p-4 text-left transition ${
                    refundPlan === "refund"
                      ? "border-[#1681FF] bg-white shadow-sm"
                      : "border-slate-200 bg-white/80"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1 h-5 w-5 rounded-full border ${
                        refundPlan === "refund" ? "border-[#1681FF] bg-[#1681FF]" : "border-slate-300"
                      }`}
                    >
                      {refundPlan === "refund" ? <Check className="h-5 w-5 text-white" /> : null}
                    </span>
                    <div>
                      <p className="text-base font-medium text-slate-950">
                        Zero charges when the ticket is cancelled
                      </p>
                      <p className="mt-1 text-lg font-semibold text-[#067D8C]">
                        Refund: Rs {Math.max(totalPerTraveller - refundShieldPerTraveller, 0)} per person
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setRefundPlan("standard")}
                  className={`rounded-2xl border p-4 text-left transition ${
                    refundPlan === "standard"
                      ? "border-[#1681FF] bg-white shadow-sm"
                      : "border-slate-200 bg-white/80"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1 h-5 w-5 rounded-full border ${
                        refundPlan === "standard" ? "border-[#1681FF] bg-[#1681FF]" : "border-slate-300"
                      }`}
                    >
                      {refundPlan === "standard" ? <Check className="h-5 w-5 text-white" /> : null}
                    </span>
                    <div>
                      <p className="text-base font-medium text-slate-950">
                        Pay regular cancellation fees on cancellation
                      </p>
                    </div>
                  </div>
                </button>
              </div>

              <p className="mt-4 text-sm text-slate-600">
                35% of our users cancel their ticket due to change in plans.
              </p>
            </div>

            <div className="space-y-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.05)] sm:p-6">
              <div>
                <h3 className="text-[1.85rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                  Add Travellers & Preferences
                </h3>
                {validation.travellers ? (
                  <p className="mt-3 inline-flex rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                    {validation.travellers}
                  </p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={addTraveller}
                className="flex w-full items-center gap-3 rounded-2xl border border-slate-300 px-5 py-4 text-left text-[1.02rem] font-semibold text-[#1681FF] transition hover:border-[#1681FF]/40 hover:bg-blue-50"
              >
                <CirclePlus className="h-5 w-5" />
                ADD TRAVELLER
              </button>

              <div className="rounded-2xl bg-[#FFF2D8] px-5 py-4 text-sm text-slate-700">
                <div className="flex items-center justify-between gap-3">
                  <span>Login to see saved passenger list</span>
                  <button type="button" className="font-semibold text-slate-900">
                    Login
                  </button>
                </div>
              </div>

              {travellerSlotsRemaining > 0 ? (
                <p className="text-sm text-slate-500">
                  Traveller slots remaining for this booking: {travellerSlotsRemaining}
                </p>
              ) : null}

              <div className="space-y-4">
                {travellers.map((traveller, index) => (
                  <div
                    key={traveller.id}
                    className="rounded-3xl border border-slate-200 p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-lg font-semibold text-slate-950">
                        Traveller {index + 1}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeTraveller(traveller.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 hover:border-red-200 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block text-sm font-medium text-slate-700">Full name</span>
                        <input
                          value={traveller.fullName}
                          onChange={(event) =>
                            updateTraveller(traveller.id, "fullName", event.target.value)
                          }
                          className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                          placeholder="Enter traveller name"
                        />
                      </label>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-2 block text-sm font-medium text-slate-700">Age</span>
                          <input
                            value={traveller.age}
                            onChange={(event) =>
                              updateTraveller(traveller.id, "age", event.target.value.replace(/[^\d]/g, ""))
                            }
                            className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                            placeholder="Age"
                          />
                        </label>

                        <label className="block">
                          <span className="mb-2 block text-sm font-medium text-slate-700">Gender</span>
                          <select
                            value={traveller.gender}
                            onChange={(event) =>
                              updateTraveller(traveller.id, "gender", event.target.value)
                            }
                            className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                          >
                            <option value="">Select</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </label>
                      </div>

                      <label className="block">
                        <span className="mb-2 block text-sm font-medium text-slate-700">Berth preference</span>
                        <select
                          value={traveller.berthPreference}
                          onChange={(event) =>
                            updateTraveller(traveller.id, "berthPreference", event.target.value)
                          }
                          className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                        >
                          {berthOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-sm font-medium text-slate-700">Food preference</span>
                        <select
                          value={traveller.foodPreference}
                          onChange={(event) =>
                            updateTraveller(traveller.id, "foodPreference", event.target.value)
                          }
                          className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                        >
                          {foodOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    {validation.travellerRows[traveller.id] ? (
                      <p className="mt-3 text-sm text-red-600">
                        {validation.travellerRows[traveller.id]}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.05)] sm:p-6">
              <div>
                <h3 className="text-[1.85rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                  IRCTC Account Details
                </h3>
              </div>

              <div className="rounded-3xl border border-slate-200 p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-[1.02rem] font-semibold text-slate-950">IRCTC Username</p>
                  <button type="button" className="text-sm font-medium text-blue-600">
                    Why is this required?
                  </button>
                </div>
                <p className="mt-3 inline-flex rounded bg-[#FFF1D6] px-3 py-2 text-sm text-[#CA7B00]">
                  IRCTC username will be required after payment. Please ensure you have entered correct username.
                </p>
                <div className="mt-4 flex flex-col gap-3 md:flex-row">
                  <input
                    value={irctcUsername}
                    onChange={(event) => {
                      setIrctcUsername(event.target.value);
                      setValidation((current) => ({ ...current, irctcUsername: undefined }));
                    }}
                    placeholder="Enter IRCTC username"
                    className={`min-w-0 flex-1 rounded-2xl border px-4 py-4 text-sm outline-none ${
                      validation.irctcUsername ? "border-red-400" : "border-slate-200 focus:border-blue-500"
                    }`}
                  />
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-2xl border border-blue-200 px-5 py-4 text-sm font-semibold text-blue-700"
                  >
                    CHANGE
                  </button>
                </div>
                {validation.irctcUsername ? (
                  <p className="mt-2 text-sm text-red-600">{validation.irctcUsername}</p>
                ) : null}

                <div className="mt-6">
                  <p className="text-[1.02rem] font-semibold text-slate-950">IRCTC Password</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Please ensure you have your password ready. In case you do not have your password, we strongly recommend that you get a new password now.
                  </p>
                  <input
                    type="password"
                    value={irctcPassword}
                    onChange={(event) => {
                      setIrctcPassword(event.target.value);
                      setValidation((current) => ({ ...current, irctcPassword: undefined }));
                    }}
                    placeholder="Enter IRCTC password"
                    className={`mt-4 w-full rounded-2xl border px-4 py-4 text-sm outline-none ${
                      validation.irctcPassword ? "border-red-400" : "border-slate-200 focus:border-blue-500"
                    }`}
                  />
                  {validation.irctcPassword ? (
                    <p className="mt-2 text-sm text-red-600">{validation.irctcPassword}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[1.85rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                    Contact Information
                  </h3>
                  <span className="text-sm text-slate-400">
                    (We&apos;ll send your ticket and status updates here)
                  </span>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                      <Mail className="h-4 w-4 text-slate-400" />
                      Email Id
                    </span>
                    <input
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setValidation((current) => ({ ...current, email: undefined }));
                      }}
                      placeholder="Enter Email Id"
                      className={`w-full rounded-2xl border px-4 py-4 text-sm outline-none ${
                        validation.email ? "border-red-400" : "border-slate-200 focus:border-blue-500"
                      }`}
                    />
                    {validation.email ? (
                      <p className="mt-2 text-sm text-red-600">{validation.email}</p>
                    ) : null}
                  </label>

                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                      <Phone className="h-4 w-4 text-slate-400" />
                      Mobile Number
                    </span>
                    <input
                      value={mobile}
                      onChange={(event) => {
                        setMobile(event.target.value.replace(/[^\d]/g, ""));
                        setValidation((current) => ({ ...current, mobile: undefined }));
                      }}
                      placeholder="Enter Mobile Number"
                      className={`w-full rounded-2xl border px-4 py-4 text-sm outline-none ${
                        validation.mobile ? "border-red-400" : "border-slate-200 focus:border-blue-500"
                      }`}
                    />
                    {validation.mobile ? (
                      <p className="mt-2 text-sm text-red-600">{validation.mobile}</p>
                    ) : null}
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.05)] sm:p-6">
              <div>
                <h3 className="text-[1.85rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                  Offers & Discounts
                </h3>
              </div>

              <div className="rounded-3xl border border-slate-200 p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                  <label className="flex flex-1 items-center gap-4">
                    <input
                      type="checkbox"
                      checked={couponEnabled}
                      onChange={(event) => setCouponEnabled(event.target.checked)}
                      className="h-5 w-5 rounded border-slate-300"
                    />
                    <span className="text-[1.02rem] font-semibold uppercase tracking-[0.08em] text-slate-600">
                      Have a coupon code?
                    </span>
                  </label>
                  <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                    <input
                      value={couponCode}
                      onChange={(event) => setCouponCode(event.target.value)}
                      placeholder="Enter coupon code"
                      className="min-w-0 flex-1 rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={applyCoupon}
                      className="inline-flex items-center justify-center rounded-2xl bg-[#1E90FF] px-6 py-3.5 text-sm font-semibold text-white"
                    >
                      APPLY
                    </button>
                  </div>
                </div>
                {couponMessage ? (
                  <p className={`mt-3 text-sm ${couponMessage.includes("applied") ? "text-emerald-600" : "text-amber-600"}`}>
                    {couponMessage}
                  </p>
                ) : null}
              </div>

              <div className="rounded-3xl border border-slate-200 p-5">
                <div className="grid gap-4 lg:grid-cols-[120px_minmax(0,1fr)]">
                  <p className="text-2xl font-semibold tracking-tight text-slate-950">
                    Your State
                  </p>
                  <p className="text-sm leading-6 text-slate-600">
                    Required for GST purpose on your tax invoice. You can edit this anytime later in your profile section.
                  </p>
                </div>

                <label className="mt-5 block max-w-sm">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Select the State</span>
                  <select
                    value={selectedState}
                    onChange={(event) => setSelectedState(event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                  >
                    {states.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="mt-5 flex items-center gap-3 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={saveBilling}
                    onChange={(event) => setSaveBilling(event.target.checked)}
                    className="h-5 w-5 rounded border-slate-300"
                  />
                  Confirm and save billing details to your profile
                </label>
              </div>

              <div>
                <h3 className="text-[1.85rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                  Travel Advisory
                </h3>
                <div className="mt-4 rounded-2xl border border-[#F2A63B] bg-[#FFFBF2] px-5 py-5 text-base text-slate-800">
                  Please read health advisories by relevant authorities.
                  <button type="button" className="ml-3 text-sm font-semibold text-blue-600">
                    KNOW MORE
                  </button>
                </div>
                <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-700">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(event) => {
                      setAcceptTerms(event.target.checked);
                      setValidation((current) => ({ ...current, terms: undefined }));
                    }}
                    className="mt-1 h-5 w-5 rounded border-slate-300"
                  />
                  <span>
                    By proceeding with the booking, I confirm that I have read and I accept the Cancellation & Refund Policy, Privacy Policy, User Agreement and Terms of Service.
                  </span>
                </label>
                {validation.terms ? (
                  <p className="mt-2 text-sm text-red-600">{validation.terms}</p>
                ) : null}
              </div>
            </div>

          </div>

          <aside className="order-1 space-y-5 lg:order-2">
            <div className="rounded-2xl bg-[#DDF7F3] p-4 text-[#0B7E88]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <BadgePercent className="mt-1 h-5 w-5 shrink-0" />
                  <p className="text-[1.05rem] font-semibold leading-6">
                    Zero Convenience fees for logged-in users
                  </p>
                </div>
                <button type="button" className="text-sm font-semibold text-[#046C73] underline">
                  Login
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_48px_rgba(15,23,42,0.06)] lg:sticky lg:top-24">
              <div className="border-b border-slate-200 p-4">
                <button
                  type="button"
                  onClick={handleBookTicket}
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-sky-400 to-blue-700 px-5 py-4 text-base font-semibold text-white shadow-[0_12px_28px_rgba(37,99,235,0.22)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Spinner className="text-white" />
                      Opening payment...
                    </>
                  ) : (
                    "BOOK TICKET"
                  )}
                </button>
                {bookingError ? (
                  <p className="mt-3 text-sm font-medium text-red-600">{bookingError}</p>
                ) : null}
              </div>

              <div className="space-y-4 p-4">
                <BookingSummaryRow label="Base fare per adult" value={formatFareAmount(adultBaseFare)} />
                <BookingSummaryRow label="Catering charge" value={formatFareAmount(cateringCharge)} />
                <BookingSummaryRow label="Tax" value={formatFareAmount(tax)} />
                <BookingSummaryRow label="Reservation charge" value={formatFareAmount(reservationCharge)} />
                <BookingSummaryRow label="Superfast charge" value={formatFareAmount(superfastCharge)} />
                {refundShieldPerTraveller ? (
                  <BookingSummaryRow label="Refund shield" value={formatFareAmount(refundShieldPerTraveller)} />
                ) : null}
                {couponDiscountPerTraveller ? (
                  <BookingSummaryRow label="Coupon discount" value={`- ${formatFareAmount(couponDiscountPerTraveller)}`} />
                ) : null}
              </div>

              <div className="border-t border-slate-200 p-4">
                <BookingSummaryRow
                  label={`Total price per adult`}
                  value={formatFareAmount(totalPerTraveller)}
                  strong
                />
                <BookingSummaryRow
                  label={`Total payable (${travellerCount} travellers)`}
                  value={formatFareAmount(totalPayable)}
                  strong
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF4DE] p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-600" />
                <h3 className="text-[1.15rem] font-semibold text-blue-700">
                  Sign up or Login
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-700" />
                  Get Travellers List and save time
                </li>
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-700" />
                  Manage booking in MyTrips
                </li>
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-700" />
                  Book faster with all other details saved
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <UserRound className="h-10 w-10 rounded-2xl bg-blue-50 p-2 text-blue-600" />
                <div>
                  <p className="text-sm text-slate-500">Boarding station</p>
                  <p className="text-base font-semibold text-slate-950">{boardingStation}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-600">
                {selectedFare.classCode} | {selectedFare.status} | {selectedFare.quota}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
