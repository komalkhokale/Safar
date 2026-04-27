"use client";

import { TRAIN_HERO_BG } from "./constants";

interface TrainHeroProps {
    children: React.ReactNode;
}

export default function TrainHero({ children }: TrainHeroProps) {
    return (
        <div className="relative overflow-visible rounded-[30px]">
            {/* Background image container */}
            <div
                className="relative min-h-[470px] overflow-hidden rounded-[30px] bg-cover bg-center sm:min-h-[500px] lg:min-h-[520px]"
                style={{ backgroundImage: TRAIN_HERO_BG }}
            >
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.1),transparent_30%),linear-gradient(180deg,rgba(15,23,42,0.18),rgba(15,23,42,0.68))]" />

                {/* Hero text content */}
                <div className="relative flex min-h-[470px] flex-col items-center justify-start px-6 pb-60 pt-10 text-center text-white sm:min-h-[500px] sm:px-10 sm:pb-64 sm:pt-12 lg:min-h-[520px] lg:pb-[17rem] lg:pt-14">
                    <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-100 backdrop-blur-sm">
                        Signature Rail Trips
                    </span>
                    <h1 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[3rem]">
                        Book your train journey with Cognexia Safar
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-100 sm:text-[0.95rem]">
                        Search routes, pick classes, and confirm your next destination with a
                        booking experience layered right on top of the journey.
                    </p>
                </div>
            </div>

            {/* Floating form slot — positioned over hero bottom */}
            <div className="absolute inset-x-3 bottom-3 z-20 sm:bottom-5 sm:left-1/2 sm:w-[min(92%,1020px)] sm:-translate-x-1/2 lg:bottom-6 lg:w-[min(88%,1040px)]">
                {children}
            </div>
        </div>
    );
}