"use client";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-[#03011d] text-gray-200">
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
          <p className="text-sm text-gray-300 leading-relaxed">
            Book flights, hotels, trains and holiday packages easily at the best
            prices.
          </p>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Company</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Services</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer">Flights</li>
            <li className="hover:text-white cursor-pointer">Hotels</li>
            <li className="hover:text-white cursor-pointer">Trains</li>
            <li className="hover:text-white cursor-pointer">
              Holiday Packages
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Contact</h3>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex items-start gap-2 break-words">
              <Mail size={16} className="mt-1 text-blue-300" />
              <span>support@cognexiasafar.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-blue-300" />
              <span>+91 98765 43210</span>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-3 mt-4">
            <div className="p-2 rounded-full bg-white/10 hover:bg-blue-600 hover:text-white cursor-pointer transition">
              <FaFacebook size={16} />
            </div>
            <div className="p-2 rounded-full bg-white/10 hover:bg-pink-500 hover:text-white cursor-pointer transition">
              <FaInstagram size={16} />
            </div>
            <div className="p-2 rounded-full bg-white/10 hover:bg-blue-400 hover:text-white cursor-pointer transition">
              <FaTwitter size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400 text-center sm:text-left">
          <p>© 2026 Cognexia Safar. All rights reserved.</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
