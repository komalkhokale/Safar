// 'use client'

// import { useState } from "react";
// import { useRouter } from "next/navigation"; 

// export default function CabSearch() {
//   const router = useRouter()  

//   const [pickup, setPickup] = useState("");
//   const [drop, setDrop] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");

//   const handleSearch = () => {
   
//     if (!pickup || !drop) return;
//     if (pickup === drop) {
//       alert("Pickup & destination same nahi chalnar");
//       return;
//     }

//     // URLSearchParams बनवा
//     const params = new URLSearchParams({
//       from: pickup,
//       to: drop,
//       date,
//       time,
//     });

//     // Redirect
//     router.push(`/search?${params.toString()}`);
//   };

//   return (
//     <div className="bg-white rounded-2xl border border-gray-200 px-6 py-5">
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">

//         {/* Pickup */}
//         <div>
//           <label className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1.5">
//             Pickup
//           </label>
//           <div className="relative">
//             <span className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-emerald-500 rounded-full" />
//             <input
//               type="text"
//               value={pickup}
//               onChange={(e) => setPickup(e.target.value)}
//               placeholder="Enter pickup location"
//               className="w-full pl-7 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
//             />
//           </div>
//         </div>

//         {/* Drop */}
//         <div>
//           <label className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1.5">
//             Drop
//           </label>
//           <div className="relative">
//             <span className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-orange-500 rounded-sm" />
//             <input
//               type="text"
//               value={drop}
//               onChange={(e) => setDrop(e.target.value)}
//               placeholder="Enter drop location"
//               className="w-full pl-7 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
//             />
//           </div>
//         </div>

//         {/* Date */}
//         <div>
//           <label className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1.5">
//             Date
//           </label>
//           <input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Time */}
//         <div>
//           <label className="block text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-1.5">
//             Time
//           </label>
//           <input
//             type="time"
//             value={time}
//             onChange={(e) => setTime(e.target.value)}
//             className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Button */}
//         <div className="md:col-span-4 lg:col-span-1">
//           <button
//             onClick={handleSearch}
//             className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2 px-5 rounded-lg transition-colors"
//           >
//             Search Cabs
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, CalendarDays, Clock } from "lucide-react";

export default function CabSearch() {
  const router = useRouter();

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSearch = () => {
    if (!pickup || !drop) return;

    if (pickup === drop) {
      alert("Pickup & destination same nahi chalnar");
      return;
    }

    const params = new URLSearchParams({
      from: pickup,
      to: drop,
      date,
      time,
    });

    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 border border-gray-200 w-4xl">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">

        {/* Pickup */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Pickup</label>
          <div className="flex items-center gap-3 border border-gray-300 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 transition">
            <MapPin size={18} className="text-blue-500" />
            <input
              type="text"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="Enter pickup"
              className="w-full outline-none text-base"
            />
          </div>
        </div>

        {/* Drop */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Drop</label>
          <div className="flex items-center gap-3 border border-gray-300 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 transition">
            <MapPin size={18} className="text-blue-500" />
            <input
              type="text"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              placeholder="Enter destination"
              className="w-full outline-none text-base"
            />
          </div>
        </div>

        {/* Date */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Date</label>

          <div className="flex items-center border border-gray-300 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full outline-none text-base bg-transparent appearance-none"
            />

          </div>
        </div>

        {/* Time */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Time</label>
          <div className="flex items-center gap-3 border border-gray-300 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full outline-none text-base"
            />
          </div>
        </div>

        {/* Button */}
        <div className="flex items-end">
          <button
            onClick={handleSearch}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            Search Ride
          </button>
        </div>

      </div>
    </div>
  );
}