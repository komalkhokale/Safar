

// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useRouter, usePathname } from "next/navigation";
// import {
//     Plane,
//     Hotel,
//     TrainFront,
//     Car,
//     HeadphonesIcon,
//     Briefcase,
//     LayoutDashboard,
//     User,
//     LogOut,
//     Menu,
//     X,
//     ChevronDown,
// } from "lucide-react";

// interface User {
//     name: string;
//     email: string;
//     avatar?: string;
// }

// type TabType = "flights" | "hotels" | "trains" | "cabs";

// function useAuth() {
//     const readStoredUser = () => {
//         if (typeof window === "undefined") return null;
//         const stored = window.localStorage.getItem("navbar_user");
//         if (!stored) return null;
//         try {
//             return JSON.parse(stored) as User;
//         } catch {
//             return null;
//         }
//     };

//     const [user, setUser] = useState<User | null>(null);

//     useEffect(() => {
//         setUser(readStoredUser());
//     }, []);

//     useEffect(() => {
//         const sync = () => setUser(readStoredUser());
//         window.addEventListener("storage", sync);
//         window.addEventListener("focus", sync);
//         return () => {
//             window.removeEventListener("storage", sync);
//             window.removeEventListener("focus", sync);
//         };
//     }, []);

//     const logout = () => {
//         localStorage.removeItem("navbar_user");
//         setUser(null);
//     };

//     return { user, logout };
// }

// const tabs = [
//     { id: "flights", label: "Flights", href: "/flights", Icon: Plane },
//     { id: "hotels", label: "Hotels", href: "/hotels", Icon: Hotel },
//     { id: "trains", label: "Trains", href: "/trains", Icon: TrainFront },
//     { id: "cabs", label: "Cabs", href: "/cabs", Icon: Car },
// ];

// export default function Navbar() {
//     const router = useRouter();
//     const pathname = usePathname();
//     const { user, logout } = useAuth();

//     const [mobileOpen, setMobileOpen] = useState(false);
//     const [profileOpen, setProfileOpen] = useState(false);
//     const [mounted, setMounted] = useState(false);

//     const profileRef = useRef<HTMLDivElement>(null);

//     // ✅ hydration fix
//     useEffect(() => {
//         setMounted(true);
//     }, []);

//     const activeTab: TabType | null =
//         pathname?.startsWith("/flights")
//             ? "flights"
//             : pathname?.startsWith("/hotels")
//                 ? "hotels"
//                 : pathname?.startsWith("/trains")
//                     ? "trains"
//                     : pathname?.startsWith("/cabs")
//                         ? "cabs"
//                         : null;

//     useEffect(() => {
//         function handleClick(e: MouseEvent) {
//             if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
//                 setProfileOpen(false);
//             }
//         }
//         document.addEventListener("mousedown", handleClick);
//         return () => document.removeEventListener("mousedown", handleClick);
//     }, []);

//     useEffect(() => {
//         setMobileOpen(false);
//     }, [pathname]);

//     return (
//         <>
//             <nav className="fixed top-0 z-50 w-full backdrop-blur-xl bg-white/80 border-b border-slate-200/60 shadow-sm">
//                 <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">

//                     {/* Logo */}
//                     <Link href="/" className="flex-shrink-0">
//                         <Image src="/logoo.png" alt="Logo" width={150} height={38} priority />
//                     </Link>

//                     {/* Tabs */}
//                     <div className="hidden md:flex items-center gap-1 bg-slate-100/80 border border-slate-200 rounded-full px-2 py-1.5">
//                         {tabs.map(({ id, label, href, Icon }) => {
//                             const isActive = mounted && activeTab === id;

//                             return (
//                                 <button
//                                     key={id}
//                                     onClick={() => router.push(href)}
//                                     className={`
//                     relative flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-medium
//                     transition-all duration-200 select-none cursor-pointer
//                     ${isActive
//                                             ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-200"
//                                             : "text-slate-600 hover:text-slate-900 hover:bg-white hover:shadow-sm"}
//                   `}
//                                 >
//                                     <Icon
//                                         size={20}
//                                         className={isActive ? "text-white" : "text-slate-500"}
//                                     />
//                                     <span>{label}</span>
//                                 </button>
//                             );
//                         })}
//                     </div>

//                     {/* Right */}
//                     <div className="flex items-center gap-2 sm:gap-3">

                        

//                         {/* ✅ FIXED USER LOGIC (UI SAME) */}
//                         {mounted && user ? (
//                             <div className="relative" ref={profileRef}>
//                                 <button
//                                     onClick={() => setProfileOpen(!profileOpen)}
//                                     className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-slate-100 transition-colors"
//                                 >
//                                     <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center font-semibold text-sm uppercase">
//                                         {user.name[0]}
//                                     </div>
//                                     <span className="hidden sm:block text-sm font-medium text-slate-700">
//                                         {user.name.split(" ")[0]}
//                                     </span>
//                                     <ChevronDown size={15} />
//                                 </button>

//                                 {profileOpen && (
//                                     <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
//                                         <button
//                                             onClick={() => router.push("/dashboard")}
//                                             className="w-full px-4 py-2 text-left hover:bg-slate-50"
//                                         >
//                                             Dashboard
//                                         </button>

//                                         <button
//                                             onClick={logout}
//                                             className="w-full px-4 py-2 text-left text-red-500 hover:bg-red-50"
//                                         >
//                                             Logout
//                                         </button>
//                                     </div>
//                                 )}
//                             </div>
//                         ) : mounted ? (
//                             <button
//                                 onClick={() => router.push("/auth")}
//                                 className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700"
//                             >
//                                 <User size={15} />
//                                 <span>Login</span>
//                             </button>
//                         ) : null}

//                         {/* Mobile */}
//                         <button
//                             onClick={() => setMobileOpen(!mobileOpen)}
//                             className="md:hidden"
//                         >
//                             {mobileOpen ? <X size={22} /> : <Menu size={22} />}
//                         </button>
//                     </div>
//                 </div>

//                 {/* Mobile Menu */}
//                 {mobileOpen && (
//                     <div className="md:hidden border-t bg-white">
//                         <div className="p-4">
//                             {tabs.map(({ id, label, href }) => (
//                                 <button
//                                     key={id}
//                                     onClick={() => {
//                                         router.push(href);
//                                         setMobileOpen(false);
//                                     }}
//                                     className="block w-full text-left py-2"
//                                 >
//                                     {label}
//                                 </button>
//                             ))}
//                         </div>
//                     </div>
//                 )}
//             </nav>

//             <div className="h-[68px]" />
//         </>
//     );
// }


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
    User,
    Menu,
    X,
    ChevronDown,
    Heart,
    Briefcase,
    Building2,
    MapPin,
    Globe,
} from "lucide-react";

interface UserType {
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
            return JSON.parse(stored) as UserType;
        } catch {
            return null;
        }
    };

    const [user, setUser] = useState<UserType | null>(null);

    useEffect(() => { setUser(readStoredUser()); }, []);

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
    const [currencyOpen, setCurrencyOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    const profileRef = useRef<HTMLDivElement>(null);
    const currencyRef = useRef<HTMLDivElement>(null);

    useEffect(() => { setMounted(true); }, []);

    const activeTab: TabType | null =
        pathname?.startsWith("/flights") ? "flights"
            : pathname?.startsWith("/hotels") ? "hotels"
                : pathname?.startsWith("/trains") ? "trains"
                    : pathname?.startsWith("/cabs") ? "cabs"
                        : null;

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
            if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) setCurrencyOpen(false);
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    useEffect(() => { setMobileOpen(false); }, [pathname]);

    return (
      <>
        <nav className="fixed top-0 z-50 w-full bg-white shadow-md mb-10 py-5 mb-[100vw]">
          {/* ══════════════════════════════════════
                    TOP BAR — Logo | Centre Links | Currency
                ══════════════════════════════════════ */}
          <div className="border-b border-slate-100">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-[56px] flex items-center gap-4">
              {/* Logo */}
              <Link href="/" className="flex-shrink-0 mr-2">
                <Image
                  src="/logoo.png"
                  alt="Logo"
                  width={200}
                  height={40}
                  priority
                  className="object-contain"
                />
              </Link>

              {/* Centre links */}
              <div className="hidden lg:flex items-center flex-1 justify-center">
                <TopBarLink
                  href="/list-property"
                  icon={<Building2 size={20} className="text-orange-500" />}
                  title="List Your Property"
                  subtitle="Grow your business!"
                />

                <div className="w-px h-8 bg-slate-200 mx-1" />


                <TopBarLink
                  href="/mybiz"
                  icon={
                    <span className="flex items-center justify-center w-8 h-8 rounded-md bg-red-600 text-white font-bold text-[9px] leading-tight text-center">
                      my
                      <br />
                      Biz
                    </span>
                  }
                  title={
                    <span className="text-red-600 font-bold">
                      Introducing myBiz
                    </span>
                  }
                  subtitle="Business Travel Solution"
                />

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


                <div className="w-px h-8 bg-slate-200 mx-1" />

                <TopBarLink
                  href="/trips"
                  icon={<MapPin size={20} className="text-slate-400" />}
                  title="My Trips"
                  subtitle="Manage your bookings"
                />

                <div className="w-px h-8 bg-slate-200 mx-1" />

                <TopBarLink
                  href="/wishlist"
                  icon={<Heart size={20} className="text-red-400" />}
                  title="Wishlist"
                  subtitle="Save favourites"
                />
              </div>

              <div className="ml-auto flex-shrink-0">
                {mounted && user ? (
                  <div className="relative" ref={profileRef}>
                    <button
                      onClick={() => setProfileOpen(!profileOpen)}
                      className="flex items-center gap-2 px-2 py-2 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors text-sm font-semibold"
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center font-bold text-xs uppercase">
                        {user.name[0]}
                      </div>
                      <span>{user.name.split(" ")[0]}</span>
                      <ChevronDown size={13} />
                    </button>
                    {profileOpen && (
                      <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
                        <div className="px-4 py-3 border-b border-slate-100">
                          <p className="text-sm font-semibold text-slate-800">
                            {user.name}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {user.email}
                          </p>
                        </div>
                        <button
                          onClick={() => router.push("/dashboard")}
                          className="w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 text-slate-700"
                        >
                          Dashboard
                        </button>

                        <button
                          onClick={logout}
                          className="w-full px-4 py-2.5 text-left text-sm text-red-500 hover:bg-red-50 border-t border-slate-100"
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : mounted ? (
                  <button
                    onClick={() => router.push("/auth")}
                    className="flex items-center gap-2 px-2 py-2 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors text-sm font-semibold"
                  >
                    <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                      <User size={11} />
                    </div>
                    <span>Login</span>
                    <ChevronDown size={13} />
                  </button>
                ) : null}
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden ml-auto p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* ══════════════════════════════════════
                    BOTTOM BAR — Tabs centred + Login right
                ══════════════════════════════════════ */}
          {/* <div className="hidden md:block my-5 bg-[#0C314B] fit-content w-fit mx-auto">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-[48px] flex items-center relative">
              
              <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1">
                {tabs.map(({ id, label, href, Icon }) => {
                  const isActive = mounted && activeTab === id;
                  return (
                    <button
                      key={id}
                      onClick={() => router.push(href)}
                      className={`
                      flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium
                      transition-all duration-200 select-none cursor-pointer
                      ${
                        isActive
                          ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-200"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                      }
                    `}
                    >
                  
                      <Icon
                        size={35}
                        className={isActive ? "text-white" : "text-white"}
                      />
                      <span className="text-white">{label}</span>
                     
                    </button>
                  );
                })}
              </div>

              {/* Login — pinned to right */}
          {/* </div>
          </div> */}

          <div className="hidden md:block mt-2 bg-[#0C314B] w-fit mx-auto rounded-full">
            <div className="px-4 sm:px-6 h-[48px] flex items-center relative">
              {/* Tabs */}
              <div className="flex items-center gap-2">
                {tabs.map(({ id, label, href, Icon }) => {
                  const isActive = mounted && activeTab === id;

                  return (
                    <button
                      key={id}
                      onClick={() => router.push(href)}
                      className={`
              flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium
              transition-all duration-200
              ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-white hover:bg-white/10"
              }
            `}
                    >
                      <Icon size={20} className="text-white" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════
                    MOBILE MENU
                ══════════════════════════════════════ */}
          {mobileOpen && (
            <div className="lg:hidden border-t bg-white shadow-lg">
              <div className="max-w-[1400px] mx-auto px-4 py-3 space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest px-2 pt-1 pb-1">
                  Book
                </p>
                {tabs.map(({ id, label, href, Icon }) => (
                  <button
                    key={id}
                    onClick={() => {
                      router.push(href);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                    ${mounted && activeTab === id ? "bg-blue-50 text-blue-600" : "text-slate-700 hover:bg-slate-50"}`}
                  >
                    <Icon size={17} /> {label}
                  </button>
                ))}

                <div className="border-t border-slate-100 pt-2 mt-2">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest px-2 pb-1">
                    More
                  </p>
                  <MobileLink
                    href="/list-property"
                    icon={<Building2 size={16} className="text-orange-500" />}
                    label="List Your Property"
                    onClick={() => setMobileOpen(false)}
                  />
                  <MobileLink
                    href="/mybiz"
                    icon={<Briefcase size={16} className="text-red-600" />}
                    label="myBiz — Business Travel"
                    onClick={() => setMobileOpen(false)}
                  />
                  <MobileLink
                    href="/trips"
                    icon={<MapPin size={16} className="text-slate-500" />}
                    label="My Trips"
                    onClick={() => setMobileOpen(false)}
                  />
                  <MobileLink
                    href="/wishlist"
                    icon={<Heart size={16} className="text-red-400" />}
                    label="Wishlist"
                    onClick={() => setMobileOpen(false)}
                  />
                </div>

                {mounted && !user && (
                  <div className="border-t border-slate-100 pt-3">
                    <button
                      onClick={() => {
                        router.push("/auth");
                        setMobileOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-blue-600 text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors"
                    >
                      <User size={15} /> Login or Create Account
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </nav>

        {/* Spacer: 56 (top bar) + 48 (bottom bar) = 104px desktop | 56px mobile */}
        <div className="h-[56px] md:h-[104px]" />
      </>
    );
}

/* ─── Helpers ─── */

function TopBarLink({
    href,
    icon,
    title,
    subtitle,
}: {
    href: string;
    icon: React.ReactNode;
    title: React.ReactNode;
    subtitle: string;
}) {
    return (
        <Link
            href={href}
            className="flex items-center gap-2.5 px-4 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
        >
            <div className="flex-shrink-0">{icon}</div>
            <div className="leading-tight">
                <p className="text-xs font-semibold text-slate-800 whitespace-nowrap">{title}</p>
                <p className="text-[10px] text-slate-400 whitespace-nowrap">{subtitle}</p>
            </div>
        </Link>
    );
}

function MobileLink({
    href,
    icon,
    label,
    onClick,
}: {
    href: string;
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
}) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
            {icon}{label}
        </Link>
    );
}    