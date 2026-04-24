"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { Check } from "lucide-react";

export default function DownloadSection() {
    return (
        <div className="w-full bg-white py-16 flex justify-center">
            <div className="w-full max-w-7xl bg-[#f3f4f6] rounded-3xl shadow-sm px-16 py-14 flex items-center gap-10">

                {/* LEFT CONTENT (TEXT) */}
                <div className="w-[65%] flex flex-col items-start">

                    {/* HEADING */}
                    <div className="text-[36px] font-semibold text-[#000000] leading-[1.25] tracking-tight items-center flex-col flex">
                        <h3> Globally top-rated and MENA&apos;s #1 travel app,</h3>
                        <h3>with 83M+ downloads</h3>
                    </div>

                    {/* FEATURES */}
                    <div className="flex gap-10 mt-6 text-[15px] text-gray-800">
                        {[
                            "App-only deals",
                            "All travel sites. One place.",
                            "Safe, secure bookings",
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-gray-500 flex items-center justify-center">
                                    <Check size={14} />
                                </div>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    {/* QR + BUTTONS + RATINGS */}
                    <div className="flex items-center gap-10 mt-10">

                        {/* QR */}
                        <div className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-center">
                            <Image src="/qr.png" alt="qr" width={120} height={120} className="object-contain" />
                        </div>

                        {/* RIGHT SIDE */}
                        <div className="flex flex-col justify-center">

                            {/* BUTTONS */}
                            <div className="flex items-center gap-5">
                                <Image src="/appstore.png" alt="Download on App Store" width={200} height={100} className="object-contain" />
                                <Image src="/playstore.png" alt="Get it on Google Play" width={180} height={60} className="object-contain" />
                            </div>

                            {/* RATINGS */}
                            <div className="flex items-center gap-14 ml-5 mt-4">

                                {/* APPLE */}
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[25px] font-semibold">4.7</span>
                                        <div>
                                            <div className="flex text-[#f59e0b]">
                                                {[...Array(5)].map((_, i) => (
                                                    <FaStar key={i} size={20} />
                                                ))}
                                            </div>
                                            <p className="text-[13px] text-gray-500 mt-1">
                                                240,524+ reviews
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* GOOGLE */}
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[25px] font-semibold">4.7</span>
                                        <div>
                                            <div className="flex text-[#f59e0b]">
                                                {[...Array(5)].map((_, i) => (
                                                    <FaStar key={i} size={20} />
                                                ))}
                                            </div>
                                            <p className="text-[13px] text-gray-500 mt-1">
                                                240,524+ reviews
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </div>

                        </div>
                    </div>

                </div>

                {/* RIGHT IMAGE */}
                <div className="w-[30vw] flex justify-end">
                    <div className="relative w-[40vw] h-[460px]">
                        <Image
                            src="/mobile2.png"
                            alt="app"
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
}