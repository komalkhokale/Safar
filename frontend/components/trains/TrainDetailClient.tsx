"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    confirmRazorpayBooking,
    getToken,
    requestTrainRazorpayOrder,
} from "@/src/api";

import TrainDetailHeader from "./TrainDetailHeader";
import RefundShield from "./RefundShield";
import TravellerSection, { type TravellerForm } from "./TravellerSection";
import IrctcSection from "./IrctcSection";
import OffersSection from "./OffersSection";
import BookingSidebar from "./BookingSidebar";
import {
    buildStationVariants,
    parseTravellerCount,
    formatTicketStation,
    formatTicketDate,
    normalizeQuotaLabel,
    timeToMinutes,
} from "./helpers";
import type { TrainFareOption, TrainTemplate } from "./helpers";
import { BERTH_OPTIONS, FOOD_OPTIONS } from "./constants";

// ─── Validation ───────────────────────────────────────────────────────────────

interface ValidationState {
    travellers?: string;
    travellerRows: Record<number, string>;
    irctcUsername?: string;
    irctcPassword?: string;
    email?: string;
    mobile?: string;
    terms?: string;
}

// ─── Booking Payload (mirrors your lib/booking types) ─────────────────────────

interface BookingPassenger {
    name: string;
    age: number;
    gender: string;
    berth: string;
    status: string;
}

interface BookingConfirmPayload {
    passengerName: string;
    age: number;
    gender: string;
    berth: string;
    passengers: BookingPassenger[];
    trainNumber: string;
    trainName: string;
    from: string;
    to: string;
    date: string;
    departureTime: string;
    arrivalTime: string;
    duration: string;
    class: string;
    quota: string;
    platform: string;
    fare: {
        baseFare: number;
        cateringCharge: number;
        tax: number;
        reservationCharge: number;
        superfastCharge: number;
        refundShield: number;
        totalPerAdult: number;
        totalPayable: number;
    };
    email: string;
    mobile: string;
    contact: { email: string; mobile: string };
}

type RazorpayOrderResponse = {
    amount: number;
    currency: string;
    keyId: string;
    orderId: string;
};

type RazorpayHandlerResponse = {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
};

type RazorpayOptions = {
    key: string;
    amount: number;
    currency: string;
    name: string;
    description: string;
    order_id: string;
    prefill?: {
        contact?: string;
        email?: string;
        name?: string;
    };
    theme?: {
        color: string;
    };
    modal?: {
        ondismiss?: () => void;
    };
    handler: (response: RazorpayHandlerResponse) => void | Promise<void>;
};

type RazorpayInstance = {
    on: (eventName: string, callback: (response: { error?: { description?: string } }) => void) => void;
    open: () => void;
};

const RAZORPAY_SCRIPT_ID = "razorpay-checkout-js";
const RAZORPAY_SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";
const TRAIN_PAYMENT_CURRENCY = "INR";

function parseLockedAmount(value: string | null, fallback: number) {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function buildTrainDateTimeIso(travelDate: string, timeLabel: string, dayOffset = 0) {
    const [year, month, day] = (travelDate || new Date().toISOString().slice(0, 10))
        .split("-")
        .map(Number);
    const minutes = timeToMinutes(timeLabel);
    const date = new Date(year, month - 1, day + dayOffset, 0, minutes);
    return date.toISOString();
}

function getFareMeta(
    templates: TrainTemplate[],
    templateId: string,
    fareIndex: number,
    isAlternatePlan: boolean
): TrainFareOption | null {
    const template = templates.find((t) => t.id === templateId);
    if (!template) return null;
    const source = isAlternatePlan ? (template.confirmedOptions?.fares ?? []) : template.fares;
    return source[fareIndex] ?? source[0] ?? null;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

interface TrainDetailClientProps {
    trainId: string;
    trainTemplates: TrainTemplate[];
}

export default function TrainDetailClient({
    trainId,
    trainTemplates,
}: TrainDetailClientProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const from = searchParams.get("from") ?? "New Delhi (NDLS)";
    const to = searchParams.get("to") ?? "Kanpur Central (CNB)";
    const travelDate = searchParams.get("travelDate") ?? "";
    const travellerCount = parseTravellerCount(searchParams.get("travellers"));
    const fareIndex = Number(searchParams.get("fareIndex") ?? "0");
    const isAlternatePlan = searchParams.get("alt") === "true";

    const template = trainTemplates.find((t) => t.id === trainId);
    const selectedFare = trainId ? getFareMeta(trainTemplates, trainId, fareIndex, isAlternatePlan) : null;
    const destinationStations = buildStationVariants(to, "destination");
    const originStations = buildStationVariants(from, "origin");

    // ── State ──────────────────────────────────────────────────────────────────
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
    const [selectedState, setSelectedState] = useState("Maharashtra");
    const [saveBilling, setSaveBilling] = useState(true);
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [validation, setValidation] = useState<ValidationState>({ travellerRows: {} });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [bookingError, setBookingError] = useState("");
    const [isRazorpayReady, setIsRazorpayReady] = useState(false);
    const trainReferenceIdRef = useRef(crypto.randomUUID());
    const razorpayLoaderRef = useRef<Promise<void> | null>(null);

    // ── Fare calculations ──────────────────────────────────────────────────────
    const adultBaseFare = parseLockedAmount(
        searchParams.get("fare"),
        selectedFare?.price ?? 0
    );
    const cateringCharge =
        selectedFare?.classCode === "1A" ? 560 : selectedFare?.classCode === "EC" ? 420 : 280;
    const reservationCharge = 60;
    const superfastCharge =
        template?.trainType.includes("Rajdhani") || template?.trainType.includes("Vande Bharat")
            ? 75
            : 45;
    const tax = Math.round((adultBaseFare + cateringCharge) * 0.05);
    const refundShieldPerTraveller = refundPlan === "refund" ? 189 : 0;
    const couponDiscountPerTraveller =
        couponCode.trim().toUpperCase() === "TRAIN50" ? 50 : 0;
    const totalPerTraveller =
        adultBaseFare +
        cateringCharge +
        reservationCharge +
        superfastCharge +
        tax +
        refundShieldPerTraveller -
        couponDiscountPerTraveller;
    const totalPayable = totalPerTraveller * Math.max(travellerCount, 1);

    // ── Traveller handlers ─────────────────────────────────────────────────────
    const addTraveller = () => {
        setTravellers((c) => [
            ...c,
            {
                id: travellerId,
                fullName: "",
                age: "",
                gender: "",
                berthPreference: BERTH_OPTIONS[0],
                foodPreference: FOOD_OPTIONS[0],
            },
        ]);
        setTravellerId((c) => c + 1);
        setValidation((c) => ({ ...c, travellers: undefined }));
    };

    const removeTraveller = (id: number) => {
        setTravellers((c) => c.filter((t) => t.id !== id));
    };

    const updateTraveller = (id: number, field: keyof TravellerForm, value: string) => {
        setTravellers((c) =>
            c.map((t) => (t.id === id ? { ...t, [field]: value } : t))
        );
        setValidation((c) => ({
            ...c,
            travellerRows: { ...c.travellerRows, [id]: "" },
        }));
    };

    // ── Coupon ─────────────────────────────────────────────────────────────────
    const applyCoupon = () => {
        if (!couponEnabled) { setCouponMessage("Enable coupon option first."); return; }
        if (couponCode.trim().toUpperCase() === "TRAIN50") {
            setCouponMessage("Coupon applied. Rs 50 off per traveller.");
        } else {
            setCouponMessage("Invalid coupon. Try TRAIN50.");
        }
    };

    // ── Validation ─────────────────────────────────────────────────────────────
    const validateForm = (): boolean => {
        const next: ValidationState = { travellerRows: {} };
        if (travellers.length === 0) next.travellers = "Please add at least one traveller.";
        travellers.forEach((t) => {
            if (!t.fullName.trim() || !t.age.trim() || !t.gender) {
                next.travellerRows[t.id] = "Enter full name, age, and gender for this traveller.";
            }
        });
        if (irctcUsername.trim().length < 3) next.irctcUsername = "Please enter a valid IRCTC username.";
        if (irctcPassword.trim().length < 4) next.irctcPassword = "Please enter your IRCTC password.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Please enter a correct email.";
        if (!/^\d{10}$/.test(mobile.trim())) next.mobile = "Please enter a valid 10-digit mobile number.";
        if (!acceptTerms) next.terms = "Please accept the terms to continue.";
        setValidation(next);
        return (
            !next.travellers &&
            !next.irctcUsername &&
            !next.irctcPassword &&
            !next.email &&
            !next.mobile &&
            !next.terms &&
            Object.values(next.travellerRows).every((v) => !v)
        );
    };

    const buildBookingPayload = (): BookingConfirmPayload | null => {
        if (!template || !selectedFare) return null;
        return {
            passengerName: travellers[0]?.fullName.trim() ?? "",
            age: Number(travellers[0]?.age ?? 0),
            gender: travellers[0]?.gender ?? "",
            berth: travellers[0]?.berthPreference ?? BERTH_OPTIONS[0],
            passengers: travellers.map((t) => ({
                name: t.fullName.trim(),
                age: Number(t.age ?? 0),
                gender: t.gender,
                berth: t.berthPreference,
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
            contact: { email: email.trim(), mobile: mobile.trim() },
        };
    };

    const loadRazorpayScript = useCallback((forceReload = false) => {
        if (typeof window === "undefined") {
            return Promise.reject(new Error("Razorpay can only be loaded in the browser."));
        }

        const razorpayWindow = window as Window & {
            Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
        };

        if (razorpayWindow.Razorpay && !forceReload) {
            setIsRazorpayReady(true);
            return Promise.resolve();
        }

        if (forceReload) {
            const existingScript = document.getElementById(RAZORPAY_SCRIPT_ID);
            existingScript?.remove();
            razorpayLoaderRef.current = null;
            setIsRazorpayReady(false);
        }

        if (razorpayLoaderRef.current) {
            return razorpayLoaderRef.current;
        }

        razorpayLoaderRef.current = new Promise<void>((resolve, reject) => {
            const existingScript = document.getElementById(
                RAZORPAY_SCRIPT_ID
            ) as HTMLScriptElement | null;

            if (razorpayWindow.Razorpay) {
                setIsRazorpayReady(true);
                resolve();
                return;
            }

            const script = existingScript ?? document.createElement("script");
            script.id = RAZORPAY_SCRIPT_ID;
            script.src = RAZORPAY_SCRIPT_SRC;
            script.async = true;

            script.onload = () => {
                if (razorpayWindow.Razorpay) {
                    setIsRazorpayReady(true);
                    resolve();
                    return;
                }

                razorpayLoaderRef.current = null;
                setIsRazorpayReady(false);
                reject(new Error("Razorpay SDK loaded but window.Razorpay is unavailable."));
            };

            script.onerror = () => {
                razorpayLoaderRef.current = null;
                setIsRazorpayReady(false);
                reject(new Error("Failed to load Razorpay SDK."));
            };

            if (!existingScript) {
                document.body.appendChild(script);
            }
        });

        return razorpayLoaderRef.current;
    }, [setIsRazorpayReady]);

    useEffect(() => {
        void loadRazorpayScript().catch((error) => {
            console.error("Initial Razorpay SDK load failed on the train booking page.", error);
        });
    }, [loadRazorpayScript]);

    const handleBookTicket = async () => {
        if (!validateForm()) return;
        const payload = buildBookingPayload();
        if (!payload) {
            setBookingError("Selected train details are unavailable. Please choose your ticket again.");
            return;
        }
        const confirmedTemplate = template;
        const confirmedFare = selectedFare;
        if (!confirmedTemplate || !confirmedFare) {
            setBookingError("Selected train details are unavailable. Please choose your ticket again.");
            return;
        }

        const token = getToken();

        if (!token) {
            router.push("/auth");
            return;
        }

        try {
            setBookingError("");
            setIsSubmitting(true);

            const razorpayWindow = window as Window & {
                Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
            };

            if (!razorpayWindow.Razorpay || !isRazorpayReady) {
                await loadRazorpayScript(true);
            } else {
                await loadRazorpayScript();
            }

            const orderResponse = await requestTrainRazorpayOrder({
                amount: Math.round(totalPayable * 100),
                bookingId: trainReferenceIdRef.current,
                currency: TRAIN_PAYMENT_CURRENCY,
            }, token);

            const orderPayload = (await orderResponse.json()) as
                | RazorpayOrderResponse
                | { error?: string };

            if (!orderResponse.ok || !("orderId" in orderPayload)) {
                const errorMessage =
                    "error" in orderPayload && orderPayload.error
                        ? orderPayload.error
                        : "Unable to create the payment order.";
                console.error("Train payment order creation failed.", {
                    referenceId: trainReferenceIdRef.current,
                    response: orderPayload,
                    status: orderResponse.status,
                });
                throw new Error(errorMessage);
            }

            const RazorpayConstructor = razorpayWindow.Razorpay;

            if (!RazorpayConstructor) {
                throw new Error("Razorpay SDK is not available.");
            }

            const razorpay = new RazorpayConstructor({
                key: orderPayload.keyId,
                amount: orderPayload.amount,
                currency: orderPayload.currency,
                name: "Cognexia Safar",
                description: `Train booking ${payload.trainNumber}`,
                order_id: orderPayload.orderId,
                prefill: {
                    contact: payload.mobile,
                    email: payload.email,
                    name: payload.passengerName,
                },
                theme: {
                    color: "#1d4ed8",
                },
                modal: {
                    ondismiss: () => {
                        setIsSubmitting(false);
                        console.error("Train payment modal dismissed by the user.", {
                            referenceId: trainReferenceIdRef.current,
                        });
                        window.alert("Payment was cancelled before completion.");
                    },
                },
                handler: async (response: RazorpayHandlerResponse) => {
                    try {
                        await confirmRazorpayBooking({
                            bookingType: "train",
                            referenceId: trainReferenceIdRef.current,
                            totalAmount: totalPayable,
                            travellerDetails: payload.passengers.map((passenger) => ({ ...passenger })),
                            contactDetails: payload.contact,
                            trainDetails: {
                                trainNumber: payload.trainNumber,
                                name: payload.trainName,
                                origin: payload.from,
                                destination: payload.to,
                                departureTime: buildTrainDateTimeIso(
                                    travelDate,
                                    confirmedTemplate.departureTime
                                ),
                                arrivalTime: buildTrainDateTimeIso(
                                    travelDate,
                                    confirmedTemplate.arrivalTime,
                                    timeToMinutes(confirmedTemplate.arrivalTime) <=
                                        timeToMinutes(confirmedTemplate.departureTime)
                                        ? 1
                                        : 0
                                ),
                                price: totalPayable,
                                totalSeats: Math.max(travellerCount, 1),
                                availableSeats: 0,
                                classType: confirmedFare.classCode,
                            },
                            method: "razorpay",
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        }, token);

                        router.push("/trains/sucess");
                    } catch (error) {
                        const message =
                            error instanceof Error ? error.message : "Payment verification failed.";
                        console.error("Train payment verification error.", error);
                        setBookingError(message);
                        window.alert(message);
                        setIsSubmitting(false);
                    }
                },
            });

            razorpay.on("payment.failed", (response: { error?: { description?: string } }) => {
                const message =
                    response.error?.description ?? "Payment failed before completion.";
                console.error("Train payment failed in Razorpay.", {
                    referenceId: trainReferenceIdRef.current,
                    response,
                });
                setIsSubmitting(false);
                setBookingError(message);
                window.alert(message);
            });

            razorpay.open();
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Unable to continue to payment right now. Please try again.";
            console.error("Train payment start failed.", error);
            setBookingError(message);
            window.alert(message);
            setIsSubmitting(false);
        }
    };

    // ── Error state ────────────────────────────────────────────────────────────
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

    return (
        <main className="min-h-screen bg-[#F7F8FB] pb-16 pt-20 text-slate-950 sm:pt-24">
            <section className="px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
                    {/* Left column */}
                    <div className="order-2 space-y-6 lg:order-1">
                        <TrainDetailHeader
                            template={template}
                            selectedFare={selectedFare}
                            from={from}
                            to={to}
                            travelDate={travelDate}
                            boardingStation={boardingStation}
                            onBoardingStationChange={setBoardingStation}
                        />

                        <RefundShield
                            refundPlan={refundPlan}
                            onPlanChange={setRefundPlan}
                            refundShieldPerTraveller={refundShieldPerTraveller}
                            totalPerTraveller={totalPerTraveller}
                        />

                        <TravellerSection
                            travellers={travellers}
                            travellerCount={travellerCount}
                            validationErrors={validation.travellerRows}
                            globalError={validation.travellers}
                            onAdd={addTraveller}
                            onRemove={removeTraveller}
                            onUpdate={updateTraveller}
                        />

                        <IrctcSection
                            irctcUsername={irctcUsername}
                            irctcPassword={irctcPassword}
                            email={email}
                            mobile={mobile}
                            onUsernameChange={(v) => {
                                setIrctcUsername(v);
                                setValidation((c) => ({ ...c, irctcUsername: undefined }));
                            }}
                            onPasswordChange={(v) => {
                                setIrctcPassword(v);
                                setValidation((c) => ({ ...c, irctcPassword: undefined }));
                            }}
                            onEmailChange={(v) => {
                                setEmail(v);
                                setValidation((c) => ({ ...c, email: undefined }));
                            }}
                            onMobileChange={(v) => {
                                setMobile(v);
                                setValidation((c) => ({ ...c, mobile: undefined }));
                            }}
                            errors={{
                                irctcUsername: validation.irctcUsername,
                                irctcPassword: validation.irctcPassword,
                                email: validation.email,
                                mobile: validation.mobile,
                            }}
                        />

                        <OffersSection
                            couponCode={couponCode}
                            couponEnabled={couponEnabled}
                            couponMessage={couponMessage}
                            selectedState={selectedState}
                            saveBilling={saveBilling}
                            acceptTerms={acceptTerms}
                            termsError={validation.terms}
                            onCouponCodeChange={setCouponCode}
                            onCouponEnabledChange={setCouponEnabled}
                            onApplyCoupon={applyCoupon}
                            onStateChange={setSelectedState}
                            onSaveBillingChange={setSaveBilling}
                            onAcceptTermsChange={(v) => {
                                setAcceptTerms(v);
                                setValidation((c) => ({ ...c, terms: undefined }));
                            }}
                        />
                    </div>

                    {/* Right sidebar */}
                    <BookingSidebar
                        selectedFare={selectedFare}
                        boardingStation={boardingStation}
                        travellerCount={travellerCount}
                        fare={{
                            adultBaseFare,
                            cateringCharge,
                            tax,
                            reservationCharge,
                            superfastCharge,
                            refundShieldPerTraveller,
                            couponDiscountPerTraveller,
                            totalPerTraveller,
                            totalPayable,
                        }}
                        isSubmitting={isSubmitting}
                        bookingError={bookingError}
                        onBookTicket={handleBookTicket}
                    />
                </div>
            </section>
        </main>
    );
}
