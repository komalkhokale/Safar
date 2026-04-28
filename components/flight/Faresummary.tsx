"use client";

import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Coupon {
  discount: number;
  label: string;
}

interface CouponMap {
  [code: string]: Coupon;
}

// ─── Sample Coupon Data ───────────────────────────────────────────────────────
const COUPONS: CouponMap = {
  MMTA2A: {
    discount: 2.85,
    label: "USD 2.85 instant discount",
  },
  FLYDEAL10: {
    discount: 5.5,
    label: "USD 5.50 exclusive deal discount",
  },
};

const BASE_FARE = 76.84;
const TAXES = 18.04;

// ─── Sub-components ───────────────────────────────────────────────────────────
function InfoIcon() {
  return (
    <span className="inline-flex items-center justify-center w-[14px] h-[14px] rounded-full border border-white/40 text-[9px] text-white/60 mr-1.5 cursor-pointer">
      i
    </span>
  );
}

interface OfferCardProps {
  code: string;
  description: string;
  amount: number;
  icon: React.ReactNode;
  onFill: (code: string) => void;
}

function OfferCard({ code, description, amount, icon, onFill }: OfferCardProps) {
  return (
    <div
      onClick={() => onFill(code)}
      className="flex items-center gap-3 border border-gray-200 dark:border-gray-700 rounded-xl p-3 mb-2.5 cursor-pointer transition-all hover:border-[#0f3460] hover:bg-gray-50 dark:hover:bg-gray-800"
    >
      <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[#0f3460] dark:text-indigo-400">
          {code}
        </p>
        <p className="text-xs text-gray-500 mt-0.5 leading-snug">{description}</p>
      </div>
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <span className="text-sm font-semibold text-green-700 dark:text-green-400">
          USD {amount.toFixed(2)} off
        </span>
        <span className="text-xs text-[#0f3460] dark:text-indigo-400 font-semibold hover:underline">
          Apply →
        </span>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function FareSummary() {
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const discount = appliedCoupon ? COUPONS[appliedCoupon].discount : 0;
  const total = BASE_FARE + TAXES - discount;

  const showMessage = (text: string, type: "success" | "error") => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      showMessage("Please enter a coupon code.", "error");
      return;
    }
    if (!COUPONS[code]) {
      showMessage("Invalid coupon code. Please try again.", "error");
      return;
    }
    setAppliedCoupon(code);
    setCouponInput("");
    showMessage("Coupon applied successfully!", "success");
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showMessage("Coupon removed.", "error");
  };

  const fillCode = (code: string) => {
    setCouponInput(code);
  };

  return (
    <div className="max-w-sm mx-auto font-sans">
      {/* ── Fare Card ── */}
      <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm">
        {/* Header */}
        <div className="bg-[#0f3460] px-6 py-5">
          <h2 className="text-xs font-semibold text-white tracking-widest uppercase mb-4">
            Fare Summary
          </h2>

          <div className="flex justify-between items-center text-white/80 text-sm py-1">
            <span className="flex items-center">
              <InfoIcon />
              Base Fare
            </span>
            <span>USD {BASE_FARE.toFixed(2)}</span>
          </div>

          <div className="flex justify-between items-center text-white/80 text-sm py-1">
            <span className="flex items-center">
              <InfoIcon />
              Taxes and Surcharges
            </span>
            <span>USD {TAXES.toFixed(2)}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between items-center text-green-400 text-sm py-1">
              <span>Coupon Discount</span>
              <span>- USD {discount.toFixed(2)}</span>
            </div>
          )}

          <hr className="border-t border-white/20 my-3" />

          <div className="flex justify-between items-center text-white font-semibold">
            <span className="text-sm">Total Amount</span>
            <span className="text-xl font-bold">USD {total.toFixed(2)}</span>
          </div>
        </div>

        {/* ── Coupon Section ── */}
        <div className="px-6 py-5 bg-white dark:bg-gray-900">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-base">🎁</span>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
              Coupons and Offers
            </h3>
          </div>

          {/* Applied coupon badge */}
          {appliedCoupon && (
            <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-xl px-4 py-2.5 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-base">✅</span>
                <div>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400 tracking-wide">
                    {appliedCoupon} applied!
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-500 mt-0.5">
                    You save {COUPONS[appliedCoupon].label}
                  </p>
                </div>
              </div>
              <button
                onClick={removeCoupon}
                className="text-red-500 hover:text-red-400 text-lg leading-none p-0.5 transition-opacity"
                aria-label="Remove coupon"
              >
                ✕
              </button>
            </div>
          )}

          {/* Toast message */}
          {message && (
            <div
              className={`text-xs rounded-lg px-3 py-2 mb-3 ${
                message.type === "success"
                  ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                  : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Input row (hidden when coupon applied) */}
          {!appliedCoupon && (
            <div className="flex gap-2 mb-5">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
                placeholder="Enter coupon code"
                className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-[#0f3460] transition-colors uppercase tracking-widest"
              />
              <button
                onClick={applyCoupon}
                className="px-5 py-2.5 bg-[#0f3460] hover:bg-[#1a4a80] active:scale-95 text-white text-sm font-semibold rounded-lg transition-all whitespace-nowrap"
              >
                Apply
              </button>
            </div>
          )}

          {/* Available offers */}
          <p className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2.5">
            Available Offers
          </p>

          <OfferCard
            code="MMTA2A"
            description="Get USD 2.85 instant discount using code MMTA2A"
            amount={2.85}
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            }
            onFill={fillCode}
          />

          <OfferCard
            code="FLYDEAL10"
            description="Save USD 5.50 on your booking with this exclusive deal"
            amount={5.5}
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0891b2" strokeWidth="2.2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            }
            onFill={fillCode}
          />
        </div>
      </div>
    </div>
  );
}