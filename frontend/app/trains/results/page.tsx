// app/trains/results/page.tsx
// Server-component orchestrator for the train search results page.

import { Suspense } from "react";
import TrainResultsClient from "@/components/trains/TrainResultsClient";
import { parseSearchParams } from "@/components/trains/helpers";
import { trainSearchTemplates } from "@/data/trainSearchData";

export const metadata = {
  title: "Train Results | CognexiaSafar",
  description: "Browse available trains, compare fares, and book your seat.",
};

interface PageProps {
  searchParams: Promise<Record<string, string>>;
}

function buildSearchParamsAdapter(raw: Record<string, string>) {
  return { get: (key: string) => raw[key] ?? null };
}

export default async function TrainResultsPage({ searchParams }: PageProps) {
  const raw = await searchParams;
  const initialState = parseSearchParams(buildSearchParamsAdapter(raw));

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAF8F3]">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
            <p className="mt-4 text-sm font-medium text-slate-600">Loading trains…</p>
          </div>
        </div>
      }
    >
      <TrainResultsClient
        initialState={initialState}
        trainTemplates={trainSearchTemplates}
      />
    </Suspense>
  );
}