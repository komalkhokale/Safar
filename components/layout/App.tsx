
"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import { Check } from "lucide-react";

export default function DownloadSection() {
    return (
        <div className="w-full bg-white py-10 sm:py-14 flex justify-center">
            <div className="w-full max-w-7xl bg-[#f3f4f6] rounded-3xl shadow-sm px-6 sm:px-10 lg:px-16 py-10 sm:py-12 lg:py-14 flex flex-col lg:flex-row items-center gap-10">

                {/* LEFT */}
                <div className="w-full lg:w-[65%] flex flex-col items-center lg:items-start text-center lg:text-left">

                    {/* HEADING */}
                    <div className="text-center text-[24px] sm:text-[30px] lg:text-[36px] font-bold leading-tight tracking-tight">
                        Globally top-rated and travel app, <br className="hidden sm:block" />
                        with 83M+ downloads
                    </div>

                    {/* FEATURES */}
                    <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 sm:gap-8 mt-6 text-[14px] sm:text-[15px]">
                        {[
                            "App-only deals",
                            "All travel sites. One place.",
                            "Safe, secure bookings",
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-500 flex items-center justify-center">
                                    <Check size={14} color="white" strokeWidth={5} />
                                </div>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    {/* ✅ DOWNLOAD BLOCK (FIXED) */}
                    <div className="w-full flex justify-center lg:justify-start mt-8 sm:mt-10">

                        <div className="flex items-center lg:justify-start w-full lg:gap-10">
                            <div className="bg-white p-2 rounded-xl shadow-sm">
                                <Image src="/qr.png" alt="qr" width={150} height={150} />
                            </div>
                            <div className="flex flex-col md:flex-row gap-3">
                             <Link href="https://apps.apple.com/your-app-link" target="_blank">
    <div className="h-14 w-[150px] relative">
      <Image
        src="/media/home/appstore.png"
        alt="App Store"
        fill
        className="object-contain"
      />
    </div>
  </Link>

  <Link href="https://play.google.com/store/apps/details?id=yourapp" target="_blank">
    <div className="h-14 w-[150px] relative">
      <Image
        src="/media/home/playstore.png"
        alt="Play Store"
        fill
        className="object-contain"
      />
    </div>
  </Link>
                            </div>
                        </div>
                    </div>



                </div>

                {/* RIGHT IMAGE */}
                <div className="w-full lg:w-[35%] flex justify-center lg:justify-end">
                    <div className="relative w-[250px] sm:w-[320px] lg:w-[400px] h-[300px] sm:h-[380px] lg:h-[460px]">
                        <Image
                            src="/media/home/app-banner.png"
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