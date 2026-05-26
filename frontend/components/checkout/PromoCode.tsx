"use client";

import { useState } from "react";
import { applyOffer } from "@/src/api";
import { useSearchParams } from "next/navigation";

type AppliedOffer = {
  discount: number;
  finalAmount: number;
};

export default function PromoCode() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const amount = Number(searchParams.get("amount") || 0);

  const applyCode = async () => {
    setLoading(true);
    setMessage("");

    try {
      const result = await applyOffer<AppliedOffer>({
        code,
        bookingAmount: amount,
      });
      setMessage(`Discount ₹${result.discount} applied. Final amount ₹${result.finalAmount}`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Failed to apply code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <h3 className="text-sm font-semibold text-gray-900">Promo code</h3>
      <div className="mt-3 flex gap-2">
        <input
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Enter code"
          className="flex-1 rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
        />
        <button type="button" onClick={() => void applyCode()} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-blue-300">
          {loading ? "Applying..." : "Apply"}
        </button>
      </div>
      {message && <p className="mt-3 text-sm text-gray-500">{message}</p>}
    </div>
  );
}
