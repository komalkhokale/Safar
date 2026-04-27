"use client";

import { Check, Shield } from "lucide-react";

type RefundPlan = "refund" | "standard";

interface RefundShieldProps {
    refundPlan: RefundPlan;
    onPlanChange: (plan: RefundPlan) => void;
    refundShieldPerTraveller: number;
    totalPerTraveller: number;
}

export default function RefundShield({
    refundPlan,
    onPlanChange,
    refundShieldPerTraveller,
    totalPerTraveller,
}: RefundShieldProps) {
    return (
        <div className="rounded-[28px] border border-blue-100 bg-[#EAF4FF] p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] sm:p-6">
            {/* Header */}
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

            {/* Plan options */}
            <div className="mt-5 grid gap-3 md:grid-cols-2">
                {/* Refund plan */}
                <button
                    type="button"
                    onClick={() => onPlanChange("refund")}
                    className={`rounded-2xl border p-4 text-left transition ${refundPlan === "refund"
                            ? "border-[#1681FF] bg-white shadow-sm"
                            : "border-slate-200 bg-white/80"
                        }`}
                >
                    <div className="flex items-start gap-3">
                        <span
                            className={`mt-1 flex h-5 w-5 items-center justify-center rounded-full border ${refundPlan === "refund" ? "border-[#1681FF] bg-[#1681FF]" : "border-slate-300"
                                }`}
                        >
                            {refundPlan === "refund" && <Check className="h-3 w-3 text-white" />}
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

                {/* Standard plan */}
                <button
                    type="button"
                    onClick={() => onPlanChange("standard")}
                    className={`rounded-2xl border p-4 text-left transition ${refundPlan === "standard"
                            ? "border-[#1681FF] bg-white shadow-sm"
                            : "border-slate-200 bg-white/80"
                        }`}
                >
                    <div className="flex items-start gap-3">
                        <span
                            className={`mt-1 flex h-5 w-5 items-center justify-center rounded-full border ${refundPlan === "standard" ? "border-[#1681FF] bg-[#1681FF]" : "border-slate-300"
                                }`}
                        >
                            {refundPlan === "standard" && <Check className="h-3 w-3 text-white" />}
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
    );
}