"use client";

import { BadgePercent } from "lucide-react";
import { ChevronDown, Ticket } from "lucide-react";
import { DETAIL_DAY_LABELS } from "./constants";
import { getDateLabel, getArrivalDateLabel, buildStationVariants } from "./helpers";
import type { TrainFareOption, TrainTemplate } from "./helpers";

interface TrainDetailHeaderProps {
    template: TrainTemplate;
    selectedFare: TrainFareOption;
    from: string;
    to: string;
    travelDate: string;
    boardingStation: string;
    onBoardingStationChange: (value: string) => void;
}

export default function TrainDetailHeader({
    template,
    selectedFare,
    from,
    to,
    travelDate,
    boardingStation,
    onBoardingStationChange,
}: TrainDetailHeaderProps) {
    const originStations = buildStationVariants(from, "origin");
    const destinationStations = buildStationVariants(to, "destination");
    const runningDays = template.runningDays ?? [];

    return (
        <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.06)] sm:p-6">
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_280px]">
                {/* Train Info */}
                <div>
                    <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-lg font-semibold tracking-tight text-slate-950 sm:text-xl">
                            {template.name}
                        </h2>
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                            {template.trainType.split(" - ")[0]}
                        </span>
                    </div>

                    <p className="mt-2 text-sm text-slate-500">
                        #{template.number} | Departs on:{" "}
                        {DETAIL_DAY_LABELS.map((label, index) => (
                            <span
                                key={`${template.id}-${label}-${index}`}
                                className={runningDays.includes(index) ? "text-teal-600" : "text-slate-300"}
                            >
                                {label}
                            </span>
                        ))}
                    </p>

                    {/* Route */}
                    <div className="mt-6 grid gap-4 sm:grid-cols-[120px_minmax(0,1fr)_120px] sm:items-start">
                        <div>
                            <p className="text-[1.2rem] font-semibold tracking-tight text-slate-950 sm:text-[1.4rem]">
                                {template.departureTime}
                            </p>
                            <p className="text-lg text-slate-400">{getDateLabel(travelDate)}</p>
                            <p className="mt-2 text-sm text-slate-600">{originStations[0]}</p>
                        </div>

                        <div className="pt-3 text-center">
                            <p className="text-sm font-medium text-slate-500">{template.durationLabel}</p>
                            <div className="mt-4 h-px bg-slate-200" />
                        </div>

                        <div className="text-left sm:text-right">
                            <p className="text-[1.2rem] font-semibold tracking-tight text-slate-950 sm:text-[1.4rem]">
                                {template.arrivalTime}
                            </p>
                            <p className="text-lg text-slate-400">
                                {getArrivalDateLabel(travelDate, template.durationMinutes)}
                            </p>
                            <p className="mt-2 text-sm text-slate-600">{destinationStations[0]}</p>
                        </div>
                    </div>
                </div>

                {/* Availability + Boarding station */}
                <div className="space-y-5">
                    <div>
                        <p className="text-[0.95rem] font-semibold text-slate-950">Availability Status</p>
                        <div className="mt-3 rounded-2xl border border-slate-200 p-4">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-[1.2rem] font-semibold text-slate-950">
                                    {selectedFare.classCode}
                                </span>
                                <span className="text-[1.2rem] font-semibold text-orange-500">
                                    {selectedFare.status}
                                </span>
                            </div>
                            <p className="mt-2 text-sm text-slate-500">{selectedFare.updated}</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-base font-semibold text-slate-950">Your Boarding Station</p>
                        <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3">
                            <div className="flex items-center gap-3">
                                <Ticket className="h-5 w-5 text-blue-600" />
                                <select
                                    value={boardingStation}
                                    onChange={(e) => onBoardingStationChange(e.target.value)}
                                    className="w-full border-0 bg-transparent text-sm font-medium text-slate-800 outline-none"
                                >
                                    {originStations.map((station, index) => (
                                        <option key={`${station}-${index}`} value={station}>
                                            {station} — {template.departureTime} ({getDateLabel(travelDate)})
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="h-4 w-4 text-slate-400" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Zero convenience fee banner */}
                <div className="rounded-2xl bg-[#DDF7F3] p-4 text-[#0B7E88]">
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex gap-3">
                            <BadgePercent className="mt-1 h-5 w-5 shrink-0" />
                            <p className="text-[0.88rem] font-semibold leading-6 sm:text-[0.92rem]">
                                Zero convenience fees for logged-in users
                            </p>
                        </div>
                        <button type="button" className="text-sm font-semibold text-[#046C73] underline">
                            Login
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}