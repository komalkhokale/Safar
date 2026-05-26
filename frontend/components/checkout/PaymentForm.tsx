"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createBooking, getToken, initiatePayment } from "@/src/api";

type CreatedBooking = {
  id: string;
};

export default function PaymentForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const totalAmount = Number(searchParams.get("amount") || 0);
  const bookingType = searchParams.get("bookingType") || "hotel";
  const referenceId = searchParams.get("referenceId") || "";

  const handlePayment = async () => {
    if (!getToken()) {
      router.push("/auth");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const booking = await createBooking<CreatedBooking>({
        bookingType,
        referenceId,
        totalAmount,
      });

      await initiatePayment({
        bookingId: booking.id,
        amount: totalAmount,
        method: "card",
      });

      router.push("/dashboard/bookings");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="rounded-2xl border border-gray-200 bg-white p-5 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Payment details</h2>
        <p className="mt-1 text-sm text-gray-500">Enter a demo card to continue the booking flow.</p>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-gray-700">Cardholder name</span>
        <input value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-gray-700">Card number</span>
        <input value={cardNumber} onChange={(event) => setCardNumber(event.target.value)} className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gray-700">Expiry</span>
          <input value={expiry} onChange={(event) => setExpiry(event.target.value)} className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gray-700">CVV</span>
          <input value={cvv} onChange={(event) => setCvv(event.target.value)} className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
        </label>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button type="button" onClick={() => void handlePayment()} disabled={loading} className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-70">
        {loading ? "Processing..." : `Pay ₹${totalAmount}`}
      </button>
    </form>
  );
}
