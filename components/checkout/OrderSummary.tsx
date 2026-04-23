const SUMMARY_ITEMS = [
  { label: "3 nights", value: "$540" },
  { label: "Taxes and fees", value: "$48" },
];

export default function OrderSummary() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
      <div className="mt-4 space-y-3 text-sm text-gray-600">
        <div>
          <p className="font-semibold text-gray-900">Hotel Norrebro</p>
          <p>Copenhagen, Denmark</p>
        </div>
        {SUMMARY_ITEMS.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <span>{item.label}</span>
            <span className="font-medium text-gray-900">{item.value}</span>
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-base font-semibold text-gray-900">
          <span>Total</span>
          <span>$588</span>
        </div>
      </div>
    </div>
  );
}
