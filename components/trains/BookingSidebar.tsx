"use client";

import {
    BadgePercent,
    Check,
    Sparkles,
    UserRound,
} from "lucide-react";
import { formatFareAmount } from "./helpers";
import type { TrainFareOption } from "./helpers";

interface BookingSummaryRowProps {
    label: string;
    value: string;
    strong?: boolean;
}

function BookingSummaryRow({ label, value, strong = false }: BookingSummaryRowProps) {
    return (
        <div
            className={`flex items-center justify-between gap-4 ${strong ? "text-base font-semibold text-slate-950" : "text-sm text-slate-600"
                }`}
        >
            <span>{label}</span>
            <span>{value}</span>
        </div>
    );
}

interface BookingSidebarProps {
    selectedFare: TrainFareOption;
    boardingStation: string;
    travellerCount: number;
    fare: {
        adultBaseFare: number;
        cateringCharge: number;
        tax: number;
        reservationCharge: number;
        superfastCharge: number;
        refundShieldPerTraveller: number;
        couponDiscountPerTraveller: number;
        totalPerTraveller: number;
        totalPayable: number;
    };
    isSubmitting: boolean;
    bookingError: string;
    onBookTicket: () => void;
}

export default function BookingSidebar({
    selectedFare,
    boardingStation,
    travellerCount,
    fare,
    isSubmitting,
    bookingError,
    onBookTicket,
}: BookingSidebarProps) {
    return (
        <aside className="order-1 space-y-5 lg:order-2">
            {/* Zero convenience fee */}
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

            {/* Price summary card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_48px_rgba(15,23,42,0.06)] lg:sticky lg:top-24">
                {/* Book button */}
                <div className="border-b border-slate-200 p-4">
                    <button
                        type="button"
                        onClick={onBookTicket}
                        disabled={isSubmitting}
                        className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-sky-400 to-blue-700 px-5 py-4 text-base font-semibold text-white shadow-[0_12px_28px_rgba(37,99,235,0.22)] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {isSubmitting ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                Opening payment...
                            </>
                        ) : (
                            "BOOK TICKET"
                        )}
                    </button>
                    {bookingError && (
                        <p className="mt-3 text-sm font-medium text-red-600">{bookingError}</p>
                    )}
                </div>

                {/* Line items */}
                <div className="space-y-4 p-4">
                    <BookingSummaryRow
                        label="Base fare per adult"
                        value={formatFareAmount(fare.adultBaseFare)}
                    />
                    <BookingSummaryRow
                        label="Catering charge"
                        value={formatFareAmount(fare.cateringCharge)}
                    />
                    <BookingSummaryRow label="Tax" value={formatFareAmount(fare.tax)} />
                    <BookingSummaryRow
                        label="Reservation charge"
                        value={formatFareAmount(fare.reservationCharge)}
                    />
                    <BookingSummaryRow
                        label="Superfast charge"
                        value={formatFareAmount(fare.superfastCharge)}
                    />
                    {fare.refundShieldPerTraveller > 0 && (
                        <BookingSummaryRow
                            label="Refund shield"
                            value={formatFareAmount(fare.refundShieldPerTraveller)}
                        />
                    )}
                    {fare.couponDiscountPerTraveller > 0 && (
                        <BookingSummaryRow
                            label="Coupon discount"
                            value={`- ${formatFareAmount(fare.couponDiscountPerTraveller)}`}
                        />
                    )}
                </div>

                {/* Totals */}
                <div className="space-y-2 border-t border-slate-200 p-4">
                    <BookingSummaryRow
                        label="Total price per adult"
                        value={formatFareAmount(fare.totalPerTraveller)}
                        strong
                    />
                    <BookingSummaryRow
                        label={`Total payable (${travellerCount} traveller${travellerCount !== 1 ? "s" : ""})`}
                        value={formatFareAmount(fare.totalPayable)}
                        strong
                    />
                </div>
            </div>

            {/* Login upsell */}
            <div className="rounded-2xl bg-[#FFF4DE] p-5">
                <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-blue-600" />
                    <h3 className="text-[1.15rem] font-semibold text-blue-700">Sign up or Login</h3>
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

            {/* Boarding station info */}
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
    );
}