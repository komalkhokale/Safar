import { Suspense } from "react";
import TrainResultsPage from "@/components/trains/TrainResultsPage";

export default function TrainResultsRoutePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F3]" />}>
      <TrainResultsPage />
    </Suspense>
  );
}
