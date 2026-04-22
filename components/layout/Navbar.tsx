// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { useRouter, usePathname } from 'next/navigation';

// // ─── TYPES ─────────────────────────────
// interface User {
//     name: string;
//     email: string;
//     avatar?: string;
// }

// type TabType = 'flights' | 'hotels' | 'trains';

// // ─── AUTH HOOK ─────────────────────────
// function useAuth() {
//     const [user, setUser] = useState<User | null>(null);

//     useEffect(() => {
//         const stored = localStorage.getItem('navbar_user');
//         if (stored) setUser(JSON.parse(stored));
//     }, []);

//     const logout = () => {
//         localStorage.removeItem('navbar_user');
//         setUser(null);
//     };

//     return { user, setUser, logout };
// }

// // ─── TABS ──────────────────────────────
// const tabs = [
//     {
//         id: 'flights',
//         label: 'Flights',
//         href: '/flights',
//         icon: <i className="ri-flight-takeoff-line text-lg" />,
//     },
//     {
//         id: 'hotels',
//         label: 'Hotels',
//         href: '/hotels',
//         icon: <i className="ri-hotel-line text-lg" />,
//     },
//     {
//         id: 'trains',
//         label: 'Trains',
//         href: '/trains',
//         icon: <i className="ri-train-line text-lg" />,
//     },
// ];

// // ─── NAVBAR ────────────────────────────
// export default function Navbar() {
//     const router = useRouter();
//     const pathname = usePathname();
//     const { user, logout } = useAuth();

//     const [activeTab, setActiveTab] = useState<TabType | null>(null);
//     const [mobileOpen, setMobileOpen] = useState(false);
//     const [profileOpen, setProfileOpen] = useState(false);

//     const profileRef = useRef<HTMLDivElement>(null);

//     // active tab detection
//     useEffect(() => {
//         if (pathname.startsWith('/flights')) setActiveTab('flights');
//         else if (pathname.startsWith('/hotels')) setActiveTab('hotels');
//         else if (pathname.startsWith('/trains')) setActiveTab('trains');
//         else setActiveTab(null); // nothing active
//     }, [pathname]);

//     // close dropdown outside click
//     useEffect(() => {
//         function handleClick(e: any) {
//             if (profileRef.current && !profileRef.current.contains(e.target)) {
//                 setProfileOpen(false);
//             }
//         }
//         document.addEventListener('mousedown', handleClick);
//         return () => document.removeEventListener('mousedown', handleClick);
//     }, []);

//     return (
//         <nav className="fixed top-0 z-50 w-full py-1.5 backdrop-blur-xl bg-white/70 border-b border-white/20 shadow-sm">
//             <div className="max-w-[1400px] mx-auto px-6 h-[70px] flex items-center justify-between">

//                 {/* LOGO */}
//                 <Link href="/">
//                     <Image src="/logoo.png" alt="Logo" width={160} height={40} priority />
//                 </Link>

//                 {/* DESKTOP TABS */}
//                 <div className="hidden md:flex items-center gap-2 px-2.5 py-2 bg-white/60 backdrop-blur-lg border border-gray-200 rounded-full p-1 shadow-inner">
//                     {tabs.map((tab) => {
//                         const isActive = activeTab === tab.id;

//                         return (
//                             <button
//                                 key={tab.id}
//                                 onClick={() => {
//                                     setActiveTab(tab.id);
//                                     router.push(tab.href);
//                                 }}
//                                 className={`relative flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
//                 ${isActive
//                                         ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg scale-105'
//                                         : 'text-gray-600 hover:text-black hover:bg-gray-100'
//                                     }`}
//                             >
//                                 <span className={`transition ${isActive ? 'scale-110' : ''}`}>
//                                     {tab.icon}
//                                 </span>

//                                 {tab.label}

//                                 {isActive && (
//                                     <span className="absolute inset-0 rounded-full bg-blue-500/20 blur-md -z-10"></span>
//                                 )}
//                             </button>
//                         );
//                     })}
//                 </div>

//                 {/* RIGHT SIDE */}
//                 <div className="flex items-center gap-4">

//                     <Link href="/support" className="hidden md:block text-sm text-gray-700 hover:text-black">
//                         Support
//                     </Link>

//                     <Link href="/my-trips" className="hidden md:block text-sm text-gray-700 hover:text-black">
//                         My Trips
//                     </Link>

//                     {/* USER / LOGIN */}
//                     {user ? (
//                         <div className="relative" ref={profileRef}>
//                             <button
//                                 onClick={() => setProfileOpen(!profileOpen)}
//                                 className="flex items-center gap-2"
//                             >
//                                 <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white flex items-center justify-center">
//                                     {user.name[0]}
//                                 </div>
//                             </button>

//                             {/* DROPDOWN */}
//                             {profileOpen && (
//                                 <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border p-2">
//                                     <p className="px-3 py-2 text-sm font-medium">{user.name}</p>

//                                     <button
//                                         onClick={() => router.push('/profile')}
//                                         className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded-md"
//                                     >
//                                         Profile
//                                     </button>

//                                     <button
//                                         onClick={logout}
//                                         className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-gray-100 rounded-md"
//                                     >
//                                         Logout
//                                     </button>
//                                 </div>
//                             )}
//                         </div>
//                     ) : (
//                         <button
//                             onClick={() => router.push('/auth/login')}
//                             className="px-6 py-2 rounded-full text-sm font-semibold text-white 
//               bg-gradient-to-r from-blue-600 to-blue-800 
//               hover:scale-105 hover:shadow-lg transition-all duration-300"
//                         >
//                             Login
//                         </button>
//                     )}

//                     {/* MOBILE MENU BUTTON */}
//                     <button
//                         className="md:hidden text-2xl"
//                         onClick={() => setMobileOpen(!mobileOpen)}
//                     >
//                         ☰
//                     </button>
//                 </div>
//             </div>

//             {/* MOBILE MENU */}
//             {mobileOpen && (
//                 <div className="md:hidden px-6 pb-4 space-y-3 bg-white border-t">

//                     {tabs.map((tab) => (
//                         <button
//                             key={tab.id}
//                             onClick={() => {
//                                 router.push(tab.href);
//                                 setMobileOpen(false);
//                             }}
//                             className="block w-full text-left py-2 text-gray-700 hover:text-black"
//                         >
//                             {tab.label}
//                         </button>
//                     ))}

//                     <Link href="/support" className="block text-gray-700">
//                         Support
//                     </Link>

//                     <Link href="/my-trips" className="block text-gray-700">
//                         My Trips
//                     </Link>
//                 </div>
//             )}
//         </nav>
//     );
// }


'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';

// ─── TYPES ─────────────────────────────
interface User {
    name: string;
    email: string;
    avatar?: string;
}

type TabType = 'flights' | 'hotels' | 'trains';

// ─── AUTH HOOK ─────────────────────────
function useAuth() {
    const [user, setUser] = useState<User | null>(null);

    // Read user on mount
    useEffect(() => {
        const stored = localStorage.getItem('navbar_user');
        if (stored) setUser(JSON.parse(stored));
    }, []);

    // Re-read on storage event (works for same-tab via manual dispatchEvent)
    useEffect(() => {
        const sync = () => {
            const stored = localStorage.getItem('navbar_user');
            setUser(stored ? JSON.parse(stored) : null);
        };
        window.addEventListener('storage', sync);
        window.addEventListener('focus', sync);
        return () => {
            window.removeEventListener('storage', sync);
            window.removeEventListener('focus', sync);
        };
    }, []);

    const logout = () => {
        localStorage.removeItem('navbar_user');
        setUser(null);
    };

    return { user, setUser, logout };
}

// ─── TABS ──────────────────────────────
const tabs = [
    {
        id: 'flights',
        label: 'Flights',
        href: '/flights',
        icon: <i className="ri-flight-takeoff-line text-lg" />,
    },
    {
        id: 'hotels',
        label: 'Hotels',
        href: '/hotels',
        icon: <i className="ri-hotel-line text-lg" />,
    },
    {
        id: 'trains',
        label: 'Trains',
        href: '/trains',
        icon: <i className="ri-train-line text-lg" />,
    },
];

// ─── NAVBAR ────────────────────────────
export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const { user, logout } = useAuth();

    const [activeTab, setActiveTab] = useState<TabType | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const profileRef = useRef<HTMLDivElement>(null);

    // active tab detection
    useEffect(() => {
        if (pathname.startsWith('/flights')) setActiveTab('flights');
        else if (pathname.startsWith('/hotels')) setActiveTab('hotels');
        else if (pathname.startsWith('/trains')) setActiveTab('trains');
        else setActiveTab(null);
    }, [pathname]);

    // close profile dropdown on outside click
    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
                setProfileOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    return (
        <nav className="fixed top-0 z-50 w-full py-1.5 backdrop-blur-xl bg-white/70 border-b border-white/20 shadow-sm">
            <div className="max-w-[1400px] mx-auto px-6 h-[70px] flex items-center justify-between">

                {/* LOGO */}
                <Link href="/">
                    <Image src="/logoo.png" alt="Logo" width={160} height={40} priority />
                </Link>

                {/* DESKTOP TABS */}
                <div className="hidden md:flex items-center gap-2 px-2.5 py-2 bg-white/60 backdrop-blur-lg border border-gray-200 rounded-full p-1 shadow-inner">
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id as TabType);
                                    router.push(tab.href);
                                }}
                                className={`relative flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${isActive
                                        ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg scale-105'
                                        : 'text-gray-600 hover:text-black hover:bg-gray-100'
                                    }`}
                            >
                                <span className={`transition ${isActive ? 'scale-110' : ''}`}>
                                    {tab.icon}
                                </span>
                                {tab.label}
                                {isActive && (
                                    <span className="absolute inset-0 rounded-full bg-blue-500/20 blur-md -z-10" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* RIGHT SIDE */}
                <div className="flex items-center gap-4">
                    <Link href="/support" className="hidden md:block text-sm text-gray-700 hover:text-black">
                        Support
                    </Link>
                    <Link href="/my-trips" className="hidden md:block text-sm text-gray-700 hover:text-black">
                        My Trips
                    </Link>

                    {/* USER / LOGIN */}
                    {user ? (
                        <div className="relative" ref={profileRef}>
                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center gap-2 cursor-pointer"
                            >
                                {/* Avatar circle with first letter */}
                                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white flex items-center justify-center font-semibold text-sm uppercase">
                                    {user.name[0]}
                                </div>
                            </button>

                            {/* DROPDOWN */}
                            {profileOpen && (
                                <div className="absolute right-0 mt-3 w-52 bg-white rounded-xl shadow-lg border p-2 z-50">
                                    <div className="px-3 py-2 border-b mb-1">
                                        <p className="text-sm font-semibold truncate">{user.name}</p>
                                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                    </div>

                                    <button
                                        onClick={() => { router.push('/dashboard'); setProfileOpen(false); }}
                                        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded-md cursor-pointer"
                                    >
                                        Dashboard
                                    </button>


                                    <button
                                        onClick={() => { router.push('/profile'); setProfileOpen(false); }}
                                        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded-md cursor-pointer"
                                    >
                                        Profile
                                    </button>

                                    <button
                                        onClick={() => { router.push('/my-trips'); setProfileOpen(false); }}
                                        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded-md cursor-pointer"
                                    >
                                        My Trips
                                    </button>

                                    <button
                                        onClick={() => { logout(); setProfileOpen(false); }}
                                        className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-md cursor-pointer"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        /* Login button → goes to login page */
                        <button
                            onClick={() => router.push('/auth')}
                            className="px-6 py-2 rounded-full text-sm font-semibold text-white 
                bg-gradient-to-r from-blue-600 to-blue-800 
                hover:scale-105 hover:shadow-lg transition-all duration-300"
                        >
                            Login
                        </button>
                    )}

                    {/* MOBILE MENU BUTTON */}
                    <button
                        className="md:hidden text-2xl"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        ☰
                    </button>
                </div>
            </div>

            {/* MOBILE MENU */}
            {mobileOpen && (
                <div className="md:hidden px-6 pb-4 space-y-3 bg-white border-t">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => { router.push(tab.href); setMobileOpen(false); }}
                            className="block w-full text-left py-2 text-gray-700 hover:text-black"
                        >
                            {tab.label}
                        </button>
                    ))}
                    <Link href="/support" className="block text-gray-700">Support</Link>
                    <Link href="/my-trips" className="block text-gray-700">My Trips</Link>
                </div>
            )}
        </nav>
    );
}