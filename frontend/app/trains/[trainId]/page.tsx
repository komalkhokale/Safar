// app/trains/[trainId]/page.tsx
// Server-component orchestrator for the individual train booking detail page.

import { Suspense } from "react";
import TrainDetailClient from "@/components/trains/TrainDetailClient";
import { trainSearchTemplates } from "@/data/trainSearchData";

export const metadata = {
  title: "Book Ticket | CognexiaSafar",
  description: "Complete your train booking — add travellers, choose preferences and pay securely.",
};

interface PageProps {
  params: Promise<{ trainId: string }>;
}

export default async function TrainDetailPage({ params }: PageProps) {
  const { trainId } = await params;

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F8FB]">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
            <p className="mt-4 text-sm font-medium text-slate-600">Loading booking details…</p>
          </div>
        </div>
      }
    >
      <TrainDetailClient
        trainId={trainId}
        trainTemplates={trainSearchTemplates}
      />
    </Suspense>
  );
}