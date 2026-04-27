"use client";

import { useState } from "react";
import { STATES } from "./constants";

interface OffersSectionProps {
    couponCode: string;
    couponEnabled: boolean;
    couponMessage: string;
    selectedState: string;
    saveBilling: boolean;
    acceptTerms: boolean;
    termsError?: string;
    onCouponCodeChange: (value: string) => void;
    onCouponEnabledChange: (value: boolean) => void;
    onApplyCoupon: () => void;
    onStateChange: (value: string) => void;
    onSaveBillingChange: (value: boolean) => void;
    onAcceptTermsChange: (value: boolean) => void;
}

export default function OffersSection({
    couponCode,
    couponEnabled,
    couponMessage,
    selectedState,
    saveBilling,
    acceptTerms,
    termsError,
    onCouponCodeChange,
    onCouponEnabledChange,
    onApplyCoupon,
    onStateChange,
    onSaveBillingChange,
    onAcceptTermsChange,
}: OffersSectionProps) {
    return (
        <div className="space-y-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.05)] sm:p-6">
            {/* Heading */}
            <div>
                <h3 className="text-[1.85rem] font-semibold tracking-tight text-slate-950 sm:text-2xl">
                    Offers &amp; Discounts
                </h3>
            </div>

            {/* Coupon */}
            <div className="rounded-3xl border border-slate-200 p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                    <label className="flex flex-1 items-center gap-4">
                        <input
                            type="checkbox"
                            checked={couponEnabled}
                            onChange={(e) => onCouponEnabledChange(e.target.checked)}
                            className="h-5 w-5 rounded border-slate-300"
                        />
                        <span className="text-[1.02rem] font-semibold uppercase tracking-[0.08em] text-slate-600">
                            Have a coupon code?
                        </span>
                    </label>

                    <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                        <input
                            value={couponCode}
                            onChange={(e) => onCouponCodeChange(e.target.value)}
                            placeholder="Enter coupon code"
                            className="min-w-0 flex-1 rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                        />
                        <button
                            type="button"
                            onClick={onApplyCoupon}
                            className="inline-flex items-center justify-center rounded-2xl bg-[#1E90FF] px-6 py-3.5 text-sm font-semibold text-white"
                        >
                            APPLY
                        </button>
                    </div>
                </div>

                {couponMessage && (
                    <p
                        className={`mt-3 text-sm ${couponMessage.includes("applied") ? "text-emerald-600" : "text-amber-600"
                            }`}
                    >
                        {couponMessage}
                    </p>
                )}
            </div>

            {/* GST / State */}
            <div className="rounded-3xl border border-slate-200 p-5">
                <div className="grid gap-4 lg:grid-cols-[120px_minmax(0,1fr)]">
                    <p className="text-2xl font-semibold tracking-tight text-slate-950">Your State</p>
                    <p className="text-sm leading-6 text-slate-600">
                        Required for GST purpose on your tax invoice. You can edit this anytime later in your profile section.
                    </p>
                </div>

                <label className="mt-5 block max-w-sm">
                    <span className="mb-2 block text-sm font-medium text-slate-700">Select the State</span>
                    <select
                        value={selectedState}
                        onChange={(e) => onStateChange(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-blue-500"
                    >
                        {STATES.map((state) => (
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
                        onChange={(e) => onSaveBillingChange(e.target.checked)}
                        className="h-5 w-5 rounded border-slate-300"
                    />
                    Confirm and save billing details to your profile
                </label>
            </div>

            {/* Travel advisory + Terms */}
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
                        onChange={(e) => onAcceptTermsChange(e.target.checked)}
                        className="mt-1 h-5 w-5 rounded border-slate-300"
                    />
                    <span>
                        By proceeding with the booking, I confirm that I have read and I accept the Cancellation &amp; Refund Policy, Privacy Policy, User Agreement and Terms of Service.
                    </span>
                </label>
                {termsError && <p className="mt-2 text-sm text-red-600">{termsError}</p>}
            </div>
        </div>
    );
}