"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { TRAIN_OFFERS, OFFER_TABS } from "./constants";

export default function TrainOffers() {
    const [activeTab, setActiveTab] = useState<string>("Trains");
    const scrollerRef = useRef<HTMLDivElement>(null);

    const filteredOffers =
        activeTab === "Trains" || activeTab === "All Offers"
            ? TRAIN_OFFERS
            : TRAIN_OFFERS.filter((o) => o.category === activeTab);

    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        scrollerRef.current?.scrollTo({ left: 0, behavior: "smooth" });
    };

    const scrollCards = (direction: "prev" | "next") => {
        const container = scrollerRef.current;
        if (!container) return;
        const firstCard = container.querySelector<HTMLElement>("[data-offer-card='true']");
        const amount = firstCard
            ? firstCard.getBoundingClientRect().width + 16
            : container.clientWidth * 0.9;
        container.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
    };

    return (
        <div className="mt-10 rounded-[30px] border border-slate-200/90 bg-white/96 px-5 py-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)] sm:px-6">
            {/* Header */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                            Train Offers
                        </h2>
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                            Location Wise Deals
                        </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">
                        Holiday offers, weekend train deals, and route-based discounts with real destination highlights.
                    </p>
                </div>

                <div className="flex items-center gap-3 self-start lg:self-auto">
                    <button
                        type="button"
                        onClick={() => scrollCards("prev")}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
                        aria-label="Previous train offers"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollCards("next")}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
                        aria-label="Next train offers"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
                {OFFER_TABS.map((tab) => (
                    <button
                        key={tab}
                        type="button"
                        onClick={() => handleTabChange(tab)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeTab === tab
                                ? "bg-blue-600 text-white shadow-sm"
                                : "bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Carousel */}
            <div
                ref={scrollerRef}
                className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {filteredOffers.map((offer) => (
                    <article
                        key={offer.id}
                        data-offer-card="true"
                        className="flex min-w-[284px] flex-1 snap-start flex-col overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.08)] sm:min-w-[320px] lg:min-w-[360px]"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={offer.image}
                            alt={offer.title}
                            className="h-44 w-full object-cover"
                        />
                        <div className="flex flex-1 flex-col p-5">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                                        {offer.category}
                                    </p>
                                    <h3 className="mt-2 text-xl font-semibold leading-tight text-slate-950">
                                        {offer.title}
                                    </h3>
                                </div>
                            </div>

                            <p className="mt-3 text-sm leading-6 text-slate-600">{offer.description}</p>

                            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                                <span className="rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700">
                                    {offer.route}
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="h-4 w-4 text-blue-600" />
                                    {offer.location}
                                </span>
                            </div>

                            <button
                                type="button"
                                className="mt-6 inline-flex items-center justify-center rounded-full border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
                            >
                                {offer.cta}
                            </button>
                        </div>
                    </article>
                ))}
            </div>

            {!filteredOffers.length && (
                <p className="mt-4 text-sm text-slate-500">No offers available in this category right now.</p>
            )}
        </div>
    );
}