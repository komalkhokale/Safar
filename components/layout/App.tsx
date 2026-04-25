// "use client";

// import Image from "next/image";
// import { FaStar } from "react-icons/fa";
// import { Check } from "lucide-react";

// export default function DownloadSection() {
//     return (
//         <div className="w-full bg-white py-16 flex justify-center">
//             <div className="w-full max-w-7xl bg-[#f3f4f6] rounded-3xl shadow-sm px-16 py-14 flex items-center gap-10">

               
//                 <div className="w-[65%] flex flex-col items-start">

                  
//                     <div className="text-[36px] font-bold text-[#000000] leading-[1.25] tracking-tight text-center">
//                         <h3> Globally top-rated and travel app, <br/>with 83M+ downloads</h3>
//                         <h3></h3>
//                     </div>

                    
//                     <div className="flex gap-10 mt-6 text-[15px] text-gray-800">
//                         {[
//                             "App-only deals",
//                             "All travel sites. One place.",
//                             "Safe, secure bookings",
//                         ].map((item, i) => (
//                             <div key={i} className="flex items-center gap-2">
//                                 <div className="w-6 h-6 rounded-full bg-gray-500 flex items-center justify-center">
//                                     <Check size={14} />
//                                 </div>
//                                 <span>{item}</span>
//                             </div>
//                         ))}
//                     </div>

                  
//                     <div className="flex items-center gap-10 mt-10">

                     
//                         <div className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-center">
//                             <Image src="/qr.png" alt="qr" width={120} height={120} className="object-contain" />
//                         </div>

                        
//                         <div className="flex flex-col justify-center">

                        
//                             <div className="flex items-center gap-5">
//                                 <Image src="/appstore.png" alt="Download on App Store" width={200} height={100} className="object-contain" />
//                                 <Image src="/playstore.png" alt="Get it on Google Play" width={180} height={60} className="object-contain" />
//                             </div>

                          
//                             <div className="flex items-center gap-14 ml-5 mt-4">

                              
//                                 <div>
//                                     <div className="flex items-center gap-2">
//                                         <span className="text-[25px] font-semibold">4.7</span>
//                                         <div>
//                                             <div className="flex text-[#f59e0b]">
//                                                 {[...Array(5)].map((_, i) => (
//                                                     <FaStar key={i} size={20} />
//                                                 ))}
//                                             </div>
//                                             <p className="text-[13px] text-gray-500 mt-1">
//                                                 240,524+ reviews
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* GOOGLE */}
//                                 <div>
//                                     <div className="flex items-center gap-2">
//                                         <span className="text-[25px] font-semibold">4.7</span>
//                                         <div>
//                                             <div className="flex text-[#f59e0b]">
//                                                 {[...Array(5)].map((_, i) => (
//                                                     <FaStar key={i} size={20} />
//                                                 ))}
//                                             </div>
//                                             <p className="text-[13px] text-gray-500 mt-1">
//                                                 240,524+ reviews
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </div>

//                             </div>

//                         </div>
//                     </div>

//                 </div>

//                 {/* RIGHT IMAGE */}
//                 <div className="w-[30vw] flex justify-end">
//                     <div className="relative w-[40vw] h-[460px]">
//                         <Image
//                             src="/media/home/app-banner.png"
//                             alt="app"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// }




"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { Check } from "lucide-react";

export default function DownloadSection() {
    return (
        <div className="w-full bg-white py-10 sm:py-14 flex justify-center">
            <div className="w-full max-w-7xl bg-[#f3f4f6] rounded-3xl shadow-sm px-6 sm:px-10 lg:px-16 py-10 sm:py-12 lg:py-14 flex flex-col lg:flex-row items-center gap-10">

                {/* LEFT */}
                <div className="w-full lg:w-[65%] flex flex-col items-center lg:items-start text-center lg:text-left">

                    {/* HEADING */}
                    <div className="text-[24px] sm:text-[30px] lg:text-[36px] font-bold leading-tight">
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
                                    <Check size={12} />
                                </div>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    {/* ✅ DOWNLOAD BLOCK (FIXED) */}
                    <div className="w-full flex justify-center lg:justify-start mt-8 sm:mt-10">

                        <div className="flex items-center justify-between w-full max-w-[320px]">

                            {/* QR LEFT */}
                            <div className="bg-white p-2 rounded-xl shadow-sm">
                                <Image src="/qr.png" alt="qr" width={90} height={90} />
                            </div>

                            {/* RIGHT SIDE */}
                            <div className="flex flex-col gap-3">

                                <Image src="/appstore.png" alt="App Store" width={130} height={60} />
                                <Image src="/playstore.png" alt="Google Play" width={120} height={50} />

                            </div>

                        </div>
                    </div>

                    {/* REVIEWS */}
                    <div className="flex items-center justify-center lg:justify-start gap-8 sm:gap-10 mt-6 flex-wrap">

                        {[1, 2].map((_, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                                <span className="text-[20px] sm:text-[25px] font-semibold">4.7</span>
                                <div>
                                    <div className="flex text-[#f59e0b]">
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar key={i} size={16} />
                                        ))}
                                    </div>
                                    <p className="text-[12px] sm:text-[13px] text-gray-500">
                                        240,524+ reviews
                                    </p>
                                </div>
                            </div>
                        ))}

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