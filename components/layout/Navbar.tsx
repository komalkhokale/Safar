

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import {
    Plane,
    Hotel,
    TrainFront,
    Car,
    HeadphonesIcon,
    Briefcase,
    LayoutDashboard,
    User,
    LogOut,
    Menu,
    X,
    ChevronDown,
} from "lucide-react";

interface User {
    name: string;
    email: string;
    avatar?: string;
}

type TabType = "flights" | "hotels" | "trains" | "cabs";

function useAuth() {
    const readStoredUser = () => {
        if (typeof window === "undefined") return null;
        const stored = window.localStorage.getItem("navbar_user");
        if (!stored) return null;
        try {
            return JSON.parse(stored) as User;
        } catch {
            return null;
        }
    };

    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        setUser(readStoredUser());
    }, []);

    useEffect(() => {
        const sync = () => setUser(readStoredUser());
        window.addEventListener("storage", sync);
        window.addEventListener("focus", sync);
        return () => {
            window.removeEventListener("storage", sync);
            window.removeEventListener("focus", sync);
        };
    }, []);

    const logout = () => {
      localStorage.removeItem("navbar_user");
      setUser(null);
      window.location.href = "/"; // 🔥 ADD THIS LINE
    };

    return { user, logout };
}

const tabs = [
    { id: "flights", label: "Flights", href: "/flights", Icon: Plane },
    { id: "hotels", label: "Hotels", href: "/hotels", Icon: Hotel },
    { id: "trains", label: "Trains", href: "/trains", Icon: TrainFront },
    { id: "cabs", label: "Cabs", href: "/cabs", Icon: Car },
];

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const { user, logout } = useAuth();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    const profileRef = useRef<HTMLDivElement>(null);

    // ✅ hydration fix
    useEffect(() => {
        setMounted(true);
    }, []);

    const activeTab: TabType | null =
        pathname?.startsWith("/flights")
            ? "flights"
            : pathname?.startsWith("/hotels")
                ? "hotels"
                : pathname?.startsWith("/trains")
                    ? "trains"
                    : pathname?.startsWith("/cabs")
                        ? "cabs"
                        : null;

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
                setProfileOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    return (
        <>
            <nav className="fixed top-0 z-[9999] w-full backdrop-blur-xl bg-white/80 border-b border-slate-200/60 shadow-sm">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">

                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0">
                        <Image src="/logoo.png" alt="Logo" width={150} height={38} priority />
                    </Link>

                    {/* Tabs */}
                    <div className="hidden md:flex items-center gap-1 bg-slate-100/80 border border-slate-200 rounded-full px-2 py-1.5">
                        {tabs.map(({ id, label, href, Icon }) => {
                            const isActive = mounted && activeTab === id;

                            return (        
                                <button
                                    key={id}
                                    onClick={() => router.push(href)}
                                    className={`
                    relative flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-medium
                    transition-all duration-200 select-none cursor-pointer
                    ${isActive
                                            ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-200"
                                            : "text-slate-600 hover:text-slate-900 hover:bg-white hover:shadow-sm"}
                  `}
                                >
                                    <Icon
                                        size={20}
                                        className={isActive ? "text-white" : "text-slate-500"}
                                    />
                                    <span>{label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-2 sm:gap-3">

                        

                        {/* ✅ FIXED USER LOGIC (UI SAME) */}
                        {mounted && user ? (
                            <div className="relative" ref={profileRef}>
                                <button
                                    onClick={() => setProfileOpen(!profileOpen)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-slate-100 transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center font-semibold text-sm uppercase">
                                        {user.name[0]}
                                    </div>
                                    <span className="hidden sm:block text-sm font-medium text-slate-700">
                                        {user.name.split(" ")[0]}
                                    </span>
                                    <ChevronDown size={15} />
                                </button>

                                {profileOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
                                        <button
                                            onClick={() => router.push("/dashboard")}
                                            className="w-full px-4 py-2 text-left hover:bg-slate-50"
                                        >
                                            Dashboard
                                        </button>

                                        <button
                                            onClick={logout}
                                            className="w-full px-4 py-2 text-left text-red-500 hover:bg-red-50"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : mounted ? (
                            <button
                                onClick={() => router.push("/auth")}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700"
                            >
                                <User size={15} />
                                <span>Login</span>
                            </button>
                        ) : null}

                        {/* Mobile */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden"
                        >
                            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="md:hidden border-t bg-white">
                        <div className="p-4">
                            {tabs.map(({ id, label, href }) => (
                                <button
                                    key={id}
                                    onClick={() => {
                                        router.push(href);
                                        setMobileOpen(false);
                                    }}
                                    className="block w-full text-left py-2"
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </nav>

            <div className="h-[68px]" />
        </>
    );
}