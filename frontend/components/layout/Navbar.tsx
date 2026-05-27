// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { useRouter, usePathname } from "next/navigation";
// import { useAuth } from "@/lib/AuthContext";

// import {
//   Plane,
//   Hotel,
//   TrainFront,
//   Car,
//   User,
//   Menu,
//   X,
//   Briefcase,
//   Heart,
// } from "lucide-react";

// type TabType = "flights" | "hotels" | "trains" | "cabs";

// const tabs = [
//   { id: "flights", label: "Flights", href: "/flights", Icon: Plane },
//   { id: "hotels", label: "Hotels", href: "/hotels", Icon: Hotel },
//   { id: "trains", label: "Trains", href: "/trains", Icon: TrainFront },
//   { id: "cabs", label: "Cabs", href: "/cabs", Icon: Car },
// ];

// export default function Navbar() {
//   const router = useRouter();
//   const pathname = usePathname();
//   const { user, logout } = useAuth();

//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);

//   const profileRef = useRef<HTMLDivElement>(null);

//   const activeTab: TabType | null = pathname?.startsWith("/flights")
//     ? "flights"
//     : pathname?.startsWith("/hotels")
//       ? "hotels"
//       : pathname?.startsWith("/trains")
//         ? "trains"
//         : pathname?.startsWith("/cabs")
//           ? "cabs"
//           : null;

//   useEffect(() => {
//     function handleClick(e: MouseEvent) {
//       if (
//         profileRef.current &&
//         !profileRef.current.contains(e.target as Node)
//       ) {
//         setProfileOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClick);
//     return () => document.removeEventListener("mousedown", handleClick);
//   }, []);

//   const userInitial = user?.name?.[0] ?? "U";

//   return (
//     <>
//       <nav className="fixed top-0 z-[9999] w-full backdrop-blur-xl bg-white/80 border-b border-slate-200/60 shadow-sm">
//         <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-[75px] flex items-center justify-between gap-4">
//           {/* Logo */}
//           <Link href="/" className="flex-shrink-0">
//             <img
//               src="/logoo.png"
//               alt="Logo"
//               width={180}
//               height={38}
//             />
//           </Link>

//           {/* Tabs */}
//           <div className="hidden md:flex items-center gap-1 bg-slate-100/80 border border-slate-200 rounded-full px-2 py-1.5">
//             {tabs.map(({ id, label, href, Icon }) => {
//               const isActive = activeTab === id;
//               return (
//                 <button
//                   key={id}
//                   onClick={() => router.push(href)}
//                   className={`
//                     relative flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-medium
//                     transition-all duration-200 select-none cursor-pointer
//                     ${
//                       isActive
//                         ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-200"
//                         : "text-slate-600 hover:text-slate-900 hover:bg-white hover:shadow-sm"
//                     }
//                   `}
//                 >
//                   <Icon
//                     size={20}
//                     className={isActive ? "text-white" : "text-slate-500"}
//                   />
//                   <span>{label}</span>
//                 </button>
//               );
//             })}
//           </div>

//           {/* Right Section */}
//           <div className="flex items-center gap-1 sm:gap-2">
//             {user && (
//               <>
//                 <button
//                   onClick={() => router.push("/my-trips")}
//                   className={`
//                     hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium
//                     transition-all duration-200 cursor-pointer
//                     ${
//                       pathname?.startsWith("/my-trips")
//                         ? "bg-blue-50 text-blue-600"
//                         : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
//                     }
//                   `}
//                 >
//                   <Briefcase
//                     size={16}
//                     className={
//                       pathname?.startsWith("/my-trips")
//                         ? "text-blue-600"
//                         : "text-slate-500"
//                     }
//                   />
//                   <span>My Trips</span>
//                 </button>

//                 <button
//                   onClick={() => router.push("/wishlist")}
//                   className={`
//                     hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium
//                     transition-all duration-200 cursor-pointer
//                     ${
//                       pathname?.startsWith("/wishlist")
//                         ? "bg-rose-50 text-rose-500"
//                         : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
//                     }
//                   `}
//                 >
//                   <Heart
//                     size={16}
//                     className={
//                       pathname?.startsWith("/wishlist")
//                         ? "text-rose-500 fill-rose-500"
//                         : "text-slate-500"
//                     }
//                   />
//                   <span>Wishlist</span>
//                 </button>

//                 <div className="hidden sm:block w-px h-6 bg-slate-200 mx-1" />
//               </>
//             )}

//             {user ? (
//               <div className="relative" ref={profileRef}>
//                 <button
//                   onClick={() => setProfileOpen(!profileOpen)}
//                   className="flex items-center gap-2 px-2 py-1.5 rounded-full hover:bg-slate-100 transition-colors"
//                 >
//                   <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center font-semibold text-sm uppercase">
//                     {userInitial}
//                   </div>
//                 </button>

//                 {profileOpen && (
//                   <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
//                     <div className="px-4 py-3 border-b border-slate-100">
//                       <p className="text-sm font-semibold text-slate-800 truncate">
//                         {user.name}
//                       </p>
//                       <p className="text-xs text-slate-400 truncate">
//                         {user.email}
//                       </p>
//                     </div>

//                     <button
//                       onClick={() => {
//                         router.push("/dashboard");
//                         setProfileOpen(false);
//                       }}
//                       className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
//                     >
//                       Dashboard
//                     </button>

//                     <button
//                       onClick={() => {
//                         router.push("/my-trips");
//                         setProfileOpen(false);
//                       }}
//                       className="sm:hidden w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
//                     >
//                       <Briefcase size={15} className="text-slate-400" />
//                       My Trips
//                     </button>

//                     <button
//                       onClick={() => {
//                         router.push("/wishlist");
//                         setProfileOpen(false);
//                       }}
//                       className="sm:hidden w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
//                     >
//                       <Heart size={15} className="text-slate-400" />
//                       Wishlist
//                     </button>

//                     <div className="border-t border-slate-100">
//                       <button
//                         onClick={logout}
//                         className="w-full px-4 py-2.5 text-left text-sm text-red-500 hover:bg-red-50"
//                       >
//                         Logout
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <button
//                 onClick={() => router.push("/auth")}
//                 className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700"
//               >
//                 <User size={15} />
//                 <span>Login</span>
//               </button>
//             )}

//             <button
//               onClick={() => setMobileOpen(!mobileOpen)}
//               className="md:hidden ml-1"
//             >
//               {mobileOpen ? <X size={22} /> : <Menu size={22} />}
//             </button>
//           </div>
//         </div>

//         {mobileOpen && (
//           <div className="md:hidden border-t bg-white">
//             <div className="p-4 flex flex-col gap-1">
//               {tabs.map(({ id, label, href, Icon }) => (
//                 <button
//                   key={id}
//                   onClick={() => {
//                     router.push(href);
//                     setMobileOpen(false);
//                   }}
//                   className="flex items-center gap-3 w-full text-left py-2.5 px-2 rounded-xl text-slate-700 hover:bg-slate-50"
//                 >
//                   <Icon size={18} className="text-slate-400" />
//                   {label}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}
//       </nav>

//       <div className="h-[68px]" />
//     </>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

import {
  Plane,
  Hotel,
  TrainFront,
  Car,
  User,
  Menu,
  X,
  Briefcase,
  Heart,
} from "lucide-react";

type TabType = "flights" | "hotels" | "trains" | "cabs";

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

  const profileRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // ✅ Admin pages pe navbar hide
  if (pathname?.startsWith("/admin")) return null;

  const activeTab: TabType | null = pathname?.startsWith("/flights")
    ? "flights"
    : pathname?.startsWith("/hotels")
      ? "hotels"
      : pathname?.startsWith("/trains")
        ? "trains"
        : pathname?.startsWith("/cabs")
          ? "cabs"
          : null;


  const userInitial = user?.name?.[0] ?? "U";

  return (
    <>
      <nav className="fixed top-0 z-[9999] w-full backdrop-blur-xl bg-white/80 border-b border-slate-200/60 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-[75px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <img src="/logoo.png" alt="Logo" width={180} height={38} />
          </Link>

          {/* Tabs */}
          <div className="hidden md:flex items-center gap-1 bg-slate-100/80 border border-slate-200 rounded-full px-2 py-1.5">
            {tabs.map(({ id, label, href, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => router.push(href)}
                  className={`
                    relative flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-medium
                    transition-all duration-200 select-none cursor-pointer
                    ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-200"
                        : "text-slate-600 hover:text-slate-900 hover:bg-white hover:shadow-sm"
                    }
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

          {/* Right Section */}
          <div className="flex items-center gap-1 sm:gap-2">
            {user && (
              <>
                <button
                  onClick={() => router.push("/my-trips")}
                  className={`
                    hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium
                    transition-all duration-200 cursor-pointer
                    ${
                      pathname?.startsWith("/my-trips")
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }
                  `}
                >
                  <Briefcase
                    size={16}
                    className={
                      pathname?.startsWith("/my-trips")
                        ? "text-blue-600"
                        : "text-slate-500"
                    }
                  />
                  <span>My Trips</span>
                </button>

                <button
                  onClick={() => router.push("/wishlist")}
                  className={`
                    hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium
                    transition-all duration-200 cursor-pointer
                    ${
                      pathname?.startsWith("/wishlist")
                        ? "bg-rose-50 text-rose-500"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }
                  `}
                >
                  <Heart
                    size={16}
                    className={
                      pathname?.startsWith("/wishlist")
                        ? "text-rose-500 fill-rose-500"
                        : "text-slate-500"
                    }
                  />
                  <span>Wishlist</span>
                </button>

                <div className="hidden sm:block w-px h-6 bg-slate-200 mx-1" />
              </>
            )}

            {user ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-full hover:bg-slate-100 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center font-semibold text-sm uppercase">
                    {userInitial}
                  </div>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-800 truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        {user.email}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        router.push("/dashboard");
                        setProfileOpen(false);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      Dashboard
                    </button>

                    <button
                      onClick={() => {
                        router.push("/my-trips");
                        setProfileOpen(false);
                      }}
                      className="sm:hidden w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <Briefcase size={15} className="text-slate-400" />
                      My Trips
                    </button>

                    <button
                      onClick={() => {
                        router.push("/wishlist");
                        setProfileOpen(false);
                      }}
                      className="sm:hidden w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <Heart size={15} className="text-slate-400" />
                      Wishlist
                    </button>

                    <div className="border-t border-slate-100">
                      <button
                        onClick={logout}
                        className="w-full px-4 py-2.5 text-left text-sm text-red-500 hover:bg-red-50"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => router.push("/auth")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700"
              >
                <User size={15} />
                <span>Login</span>
              </button>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden ml-1"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="p-4 flex flex-col gap-1">
              {tabs.map(({ id, label, href, Icon }) => (
                <button
                  key={id}
                  onClick={() => {
                    router.push(href);
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-3 w-full text-left py-2.5 px-2 rounded-xl text-slate-700 hover:bg-slate-50"
                >
                  <Icon size={18} className="text-slate-400" />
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