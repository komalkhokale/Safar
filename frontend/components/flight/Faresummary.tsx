"use client";

import { Gift, Info, Layers, ShoppingCart, Tag, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Coupon = {
  description: string;
  discount: number;
};

type FareSummaryProps = {
  amount?: number;
  currency?: string;
  onDiscountChange?: (discount: number) => void;
};

const COUPONS: Record<string, Coupon> = {
  MMTA2A: {
    description: "Instant discount on this flight",
    discount: 250,
  },
  FLYDEAL10: {
    description: "Exclusive booking deal",
    discount: 500,
  },
};

const DEFAULT_AMOUNT = 94.88;

function formatAmount(amount: number, currency: string) {
  return `${currency} ${amount.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })}`;
}

function InfoIcon() {
  return (
    <span className="inline-flex items-center justify-center w-[14px] h-[14px] rounded-full border border-white/40 text-white/60 mr-1.5">
      <Info size={9} strokeWidth={2.4} />
    </span>
  );
}

function OfferCard({
  code,
  coupon,
  currency,
  onFill,
}: {
  code: string;
  coupon: Coupon;
  currency: string;
  onFill: (code: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onFill(code)}
      className="w-full flex items-center gap-3 border border-gray-200 dark:border-gray-700 rounded-xl p-3 mb-2.5 text-left transition-all hover:border-[#0f3460] hover:bg-gray-50 dark:hover:bg-gray-800"
    >
      <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center flex-shrink-0">
        {code === "MMTA2A" ? (
          <ShoppingCart size={17} className="text-indigo-700 dark:text-indigo-300" />
        ) : (
          <Layers size={17} className="text-cyan-700 dark:text-cyan-300" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[#0f3460] dark:text-indigo-400">
          {code}
        </p>
        <p className="text-xs text-gray-500 mt-0.5 leading-snug">
          {coupon.description}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <span className="text-sm font-semibold text-green-700 dark:text-green-400">
          {formatAmount(coupon.discount, currency)} off
        </span>
        <span className="text-xs text-[#0f3460] dark:text-indigo-400 font-semibold hover:underline">
          Apply
        </span>
      </div>
    </button>
  );
}

export default function FareSummary({
  amount = DEFAULT_AMOUNT,
  currency = "INR",
  onDiscountChange,
}: FareSummaryProps) {
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  const normalizedAmount = Number.isFinite(amount) && amount > 0 ? amount : DEFAULT_AMOUNT;
  const cappedCoupons = useMemo(() => {
    return Object.fromEntries(
      Object.entries(COUPONS).map(([code, coupon]) => [
        code,
        {
          ...coupon,
          discount: Math.min(coupon.discount, Math.max(0, normalizedAmount - 1)),
        },
      ])
    ) as Record<string, Coupon>;
  }, [normalizedAmount]);

  const discount = appliedCoupon ? cappedCoupons[appliedCoupon].discount : 0;
  const total = normalizedAmount - discount;
  const taxes = normalizedAmount * 0.19;
  const baseFare = normalizedAmount - taxes;

  useEffect(() => {
    onDiscountChange?.(discount);
  }, [discount, onDiscountChange]);

  useEffect(() => {
    setAppliedCoupon(null);
    setCouponInput("");
  }, [normalizedAmount]);

  const showMessage = (text: string, type: "success" | "error") => {
    setMessage({ text, type });
    window.setTimeout(() => setMessage(null), 3000);
  };

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      showMessage("Please enter a coupon code.", "error");
      return;
    }
    if (!cappedCoupons[code]) {
      showMessage("Invalid coupon code. Please try again.", "error");
      return;
    }
    setAppliedCoupon(code);
    setCouponInput("");
    showMessage("Coupon applied successfully.", "success");
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showMessage("Coupon removed.", "error");
  };

  return (
    <div className="max-w-sm mx-auto font-sans">
      <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="bg-[#0f3460] px-6 py-5">
          <h2 className="text-xs font-semibold text-white tracking-widest uppercase mb-4">
            Fare Summary
          </h2>

          <div className="flex justify-between items-center text-white/80 text-sm py-1">
            <span className="flex items-center">
              <InfoIcon />
              Base Fare
            </span>
            <span>{formatAmount(baseFare, currency)}</span>
          </div>

          <div className="flex justify-between items-center text-white/80 text-sm py-1">
            <span className="flex items-center">
              <InfoIcon />
              Taxes and Surcharges
            </span>
            <span>{formatAmount(taxes, currency)}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between items-center text-green-400 text-sm py-1">
              <span>Coupon Discount</span>
              <span>- {formatAmount(discount, currency)}</span>
            </div>
          )}

          <hr className="border-t border-white/20 my-3" />

          <div className="flex justify-between items-center text-white font-semibold">
            <span className="text-sm">Total Amount</span>
            <span className="text-xl font-bold">{formatAmount(total, currency)}</span>
          </div>
        </div>

        <div className="px-6 py-5 bg-white dark:bg-gray-900">
          <div className="flex items-center gap-2 mb-4">
            <Gift size={18} className="text-amber-500" />
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
              Coupons and Offers
            </h3>
          </div>

          {appliedCoupon && (
            <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-xl px-4 py-2.5 mb-4">
              <div className="flex items-center gap-2">
                <Tag size={16} className="text-green-700 dark:text-green-400" />
                <div>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400 tracking-wide">
                    {appliedCoupon} applied
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-500 mt-0.5">
                    You save {formatAmount(discount, currency)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={removeCoupon}
                className="text-red-500 hover:text-red-400 p-0.5 transition-opacity"
                aria-label="Remove coupon"
              >
                <X size={16} />
              </button>
            </div>
          )}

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

          {!appliedCoupon && (
            <div className="flex gap-2 mb-5">
              <input
                type="text"
                value={couponInput}
                onChange={(event) => setCouponInput(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && applyCoupon()}
                placeholder="Enter coupon code"
                className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-[#0f3460] transition-colors uppercase tracking-widest min-w-0"
              />
              <button
                type="button"
                onClick={applyCoupon}
                className="px-5 py-2.5 bg-[#0f3460] hover:bg-[#1a4a80] active:scale-95 text-white text-sm font-semibold rounded-lg transition-all whitespace-nowrap"
              >
                Apply
              </button>
            </div>
          )}

          <p className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2.5">
            Available Offers
          </p>

          {Object.entries(cappedCoupons).map(([code, coupon]) => (
            <OfferCard
              key={code}
              code={code}
              coupon={coupon}
              currency={currency}
              onFill={setCouponInput}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
