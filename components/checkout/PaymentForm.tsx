"use client";

import { useState } from "react";

export default function PaymentForm() {
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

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
      <button type="button" className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700">
        Pay $588
      </button>
    </form>
  );
}
