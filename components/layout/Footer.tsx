// "use client";

// import Image from "next/image";
// import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
// import { Mail, Phone } from "lucide-react";

// export default function Footer() {
//     return (
//         <footer className="bg-gray-100 mt-16">

//             {/* TOP */}
//             <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

//                 {/* BRAND */}
//                 <div className="-mt-5 relative w-[14vw] h-[4vw]">
//                     <Image fill src="/logoo.png" alt="Cognexia Safar logo" className="object-contain" />
//                     <p className="text-sm text-gray-600 -mt-5">
//                         Book flights, hotels, trains and holiday packages easily at the best prices.
//                     </p>
//                 </div>

//                 {/* COMPANY */}
//                 <div>
//                     <h3 className="text-sm font-semibold text-gray-900 mb-3">
//                         Company
//                     </h3>
//                     <ul className="space-y-2 text-sm text-gray-600">
//                         <li className="hover:text-black cursor-pointer">About Us</li>
//                         <li className="hover:text-black cursor-pointer">Careers</li>
//                         <li className="hover:text-black cursor-pointer">Blog</li>
//                         <li className="hover:text-black cursor-pointer">Contact</li>
//                     </ul>
//                 </div>

//                 {/* SERVICES */}
//                 <div>
//                     <h3 className="text-sm font-semibold text-gray-900 mb-3">
//                         Services
//                     </h3>
//                     <ul className="space-y-2 text-sm text-gray-600">
//                         <li className="hover:text-black cursor-pointer">Flights</li>
//                         <li className="hover:text-black cursor-pointer">Hotels</li>
//                         <li className="hover:text-black cursor-pointer">Trains</li>
//                         <li className="hover:text-black cursor-pointer">Holiday Packages</li>
//                     </ul>
//                 </div>

//                 {/* CONTACT */}
//                 <div>
//                     <h3 className="text-sm font-semibold text-gray-900 mb-3">
//                         Contact
//                     </h3>

//                     <div className="space-y-3 text-sm text-gray-600">
//                         <div className="flex items-center gap-2">
//                             <Mail size={16} />
//                             support@cognexiasafar.com
//                         </div>

//                         <div className="flex items-center gap-2">
//                             <Phone size={16} />
//                             +91 98765 43210
//                         </div>
//                     </div>

//                     {/* SOCIAL */}
//                     <div className="flex gap-3 mt-4">
//                         <div className="p-2 rounded-full bg-white shadow hover:bg-blue-600 hover:text-white cursor-pointer transition">
//                             <FaFacebook size={16} />
//                         </div>
//                         <div className="p-2 rounded-full bg-white shadow hover:bg-pink-500 hover:text-white cursor-pointer transition">
//                             <FaInstagram size={16} />
//                         </div>
//                         <div className="p-2 rounded-full bg-white shadow hover:bg-blue-400 hover:text-white cursor-pointer transition">
//                             <FaTwitter size={16} />
//                         </div>
//                     </div>
//                 </div>

//             </div>

//             {/* BOTTOM */}
//             <div className="border-t border-gray-200">
//                 <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">

//                     <p>© 2026 Cognexia Safar. All rights reserved.</p>

//                     <div className="flex gap-4 mt-2 sm:mt-0">
//                         <span className="hover:text-black cursor-pointer">Privacy Policy</span>
//                         <span className="hover:text-black cursor-pointer">Terms</span>
//                     </div>

//                 </div>
//             </div>

//         </footer>
//     );
// }



"use client";

import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";


export default function Footer() {
    return (
        <footer className="bg-gray-100 mt-16">

            {/* TOP */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                {/* BRAND */}
                <div className="flex flex-col gap-3">
                    <Image
                        src="/logoo.png"
                        alt="logo"
                        width={170}
                        height={40}
                        className="object-contain"
                    />

                    <p className="text-sm text-gray-600 leading-relaxed -mt-10">
                        Book flights, hotels, trains and holiday packages easily at the best prices.
                    </p>
                </div>

                {/* COMPANY */}
                <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">
                        Company
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li className="hover:text-black cursor-pointer">About Us</li>
                        <li className="hover:text-black cursor-pointer">Careers</li>
                        <li className="hover:text-black cursor-pointer">Blog</li>
                        <li className="hover:text-black cursor-pointer">Contact</li>
                    </ul>
                </div>

                {/* SERVICES */}
                <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">
                        Services
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li className="hover:text-black cursor-pointer">Flights</li>
                        <li className="hover:text-black cursor-pointer">Hotels</li>
                        <li className="hover:text-black cursor-pointer">Trains</li>
                        <li className="hover:text-black cursor-pointer">Holiday Packages</li>
                    </ul>
                </div>

                {/* CONTACT */}
                <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">
                        Contact
                    </h3>

                    <div className="space-y-3 text-sm text-gray-600">
                        <div className="flex items-start gap-2 break-words">
                            <Mail size={16} className="mt-1" />
                            <span>support@cognexiasafar.com</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Phone size={16} />
                            <span>+91 98765 43210</span>
                        </div>
                    </div>

                    {/* SOCIAL */}
                    <div className="flex gap-3 mt-4">
                        <div className="p-2 rounded-full bg-white shadow hover:bg-blue-600 hover:text-white cursor-pointer transition">
                            <FaFacebook size={16} />
                        </div>
                        <div className="p-2 rounded-full bg-white shadow hover:bg-pink-500 hover:text-white cursor-pointer transition">
                            <FaInstagram size={16} />
                        </div>
                        <div className="p-2 rounded-full bg-white shadow hover:bg-blue-400 hover:text-white cursor-pointer transition">
                            <FaTwitter size={16} />
                        </div>
                    </div>
                </div>

            </div>

            {/* BOTTOM */}
            <div className="border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 text-center sm:text-left">

                    <p>© 2026 Cognexia Safar. All rights reserved.</p>
                    <div className="flex gap-4 mt-2 sm:mt-0">
                        <Link href="/privacy-policy" className="hover:text-black">
                            Privacy Policy
                        </Link>

                        <Link href="/terms-of-service" className="hover:text-black">
                            Terms of Service
                        </Link>
                    </div>

                </div>
            </div>

        </footer>
    );
}