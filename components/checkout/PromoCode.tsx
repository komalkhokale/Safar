"use client";

import { useState } from "react";

export default function PromoCode() {
  const [code, setCode] = useState("");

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
        <button type="button" className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-blue-300">
          Apply
        </button>
      </div>
    </div>
  );
}
