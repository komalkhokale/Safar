const STEPS = ["Traveller details", "Payment", "Confirmation"];

export default function BookingSteps({ currentStep = 2 }: { currentStep?: number }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3">
      {STEPS.map((step, index) => {
        const isActive = index + 1 === currentStep;
        const isComplete = index + 1 < currentStep;

        return (
          <div key={step} className="flex items-center gap-3">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                isActive || isComplete ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"
              }`}
            >
              {index + 1}
            </div>
            <span className={`text-sm ${isActive ? "font-semibold text-gray-900" : "text-gray-500"}`}>{step}</span>
            {index < STEPS.length - 1 && <div className="h-px w-8 bg-gray-200" />}
          </div>
        );
      })}
    </div>
  );
}
