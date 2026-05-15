// "use client";

// import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// import { CreditCard, Wallet, TrendingUp } from "lucide-react";

// import { paymentRatio } from "@/data/admin/HotelData";

// const COLORS = ["#2563eb", "#93c5fd"];

// export default function PaymentRatio() {
//   return (
//     <div
//       className="
//       bg-white
//       rounded-[28px]
//       border border-slate-200
//       shadow-sm
//       p-5
//       h-full
//       overflow-hidden
//     "
//     >
//       {/* Header */}
//       <div className="flex items-start justify-between">
//         {/* Left */}
//         <div>
//           <h2 className="text-[24px] font-bold text-slate-900 leading-tight">
//             Payment Analytics
//           </h2>

//           <p className="text-[13px] text-slate-500 mt-1">
//             Booking payment overview
//           </p>
//         </div>

//         {/* Badge */}
//         <div
//           className="
//           flex items-center gap-1.5
//           px-3 py-1.5
//           rounded-xl
//           bg-emerald-50
//           text-emerald-600
//           text-xs font-semibold
//         "
//         >
//           <TrendingUp size={14} />
//           +12%
//         </div>
//       </div>

//       {/* Chart */}
//       <div className="relative flex items-center justify-center py-4">
//         <div className="w-[220px] h-[220px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={paymentRatio}
//                 innerRadius={65}
//                 outerRadius={92}
//                 paddingAngle={4}
//                 dataKey="value"
//                 stroke="white"
//                 strokeWidth={5}
//               >
//                 {paymentRatio.map((entry, i) => (
//                   <Cell key={i} fill={COLORS[i]} />
//                 ))}
//               </Pie>
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Center */}
//         <div className="absolute inset-0 flex flex-col items-center justify-center">
//           <h2 className="text-[40px] font-bold text-slate-900 leading-none">
//             68%
//           </h2>

//           <p className="text-sm text-slate-500 mt-2">Prepaid</p>
//         </div>
//       </div>

//       {/* Bottom Cards */}
//       <div className="space-y-3">
//         {/* Prepaid */}
//         <div
//           className="
//           flex items-center justify-between
//           rounded-2xl
//           bg-blue-50
//           border border-blue-100
//           px-4 py-4
//         "
//         >
//           {/* Left */}
//           <div className="flex items-center gap-3">
//             <div
//               className="
//               w-11 h-11
//               rounded-xl
//               bg-white
//               text-blue-600
//               flex items-center justify-center
//               shadow-sm
//             "
//             >
//               <CreditCard size={18} />
//             </div>

//             <div>
//               <p className="text-[15px] font-semibold text-slate-900">
//                 Prepaid
//               </p>

//               <p className="text-xs text-slate-500 mt-1">Online payment</p>
//             </div>
//           </div>

//           {/* Right */}
//           <h3 className="text-[28px] font-bold text-blue-600">68%</h3>
//         </div>

//         {/* Offline */}
//         <div
//           className="
//           flex items-center justify-between
//           rounded-2xl
//           bg-slate-50
//           border border-slate-200
//           px-4 py-4
//         "
//         >
//           {/* Left */}
//           <div className="flex items-center gap-3">
//             <div
//               className="
//               w-11 h-11
//               rounded-xl
//               bg-white
//               border border-slate-200
//               text-slate-700
//               flex items-center justify-center
//             "
//             >
//               <Wallet size={18} />
//             </div>

//             <div>
//               <p className="text-[15px] font-semibold text-slate-900">
//                 Pay at Hotel
//               </p>

//               <p className="text-xs text-slate-500 mt-1">Offline payment</p>
//             </div>
//           </div>

//           {/* Right */}
//           <h3 className="text-[28px] font-bold text-slate-900">32%</h3>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { CreditCard, Wallet, TrendingUp } from "lucide-react";
import { paymentRatio } from "@/data/admin/HotelData";

const COLORS = ["#2563eb", "#e2e8f0"];

export default function PaymentRatio() {
  const prepaid = paymentRatio.find((p) => p.name === "Prepaid")?.value ?? 68;
  const payAtHotel =
    paymentRatio.find((p) => p.name === "Pay at Hotel")?.value ?? 32;

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Payment Analytics
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Booking payment overview
          </p>
        </div>
        <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 text-emerald-600 text-[11px] font-semibold">
          <TrendingUp size={10} />
          +12%
        </div>
      </div>

      {/* Donut chart */}
      <div className="relative flex items-center justify-center py-2">
        <div className="w-[140px] h-[140px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={paymentRatio}
                innerRadius={45}
                outerRadius={65}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
                startAngle={90}
                endAngle={-270}
              >
                {paymentRatio.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-2xl font-bold text-slate-900 leading-none">
            {prepaid}%
          </p>
          <p className="text-[10px] text-slate-400 mt-0.5">Prepaid</p>
        </div>
      </div>

      {/* Cards */}
      <div className="mt-3 space-y-2 flex-1">
        {/* Prepaid */}
        <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl px-3 py-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm">
              <CreditCard size={14} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800">Prepaid</p>
              <p className="text-[10px] text-slate-400">Online payment</p>
            </div>
          </div>
          <p className="text-lg font-bold text-blue-600">{prepaid}%</p>
        </div>

        {/* Pay at hotel */}
        <div className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl px-3 py-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-slate-500 border border-slate-100">
              <Wallet size={14} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800">
                Pay at Hotel
              </p>
              <p className="text-[10px] text-slate-400">Offline payment</p>
            </div>
          </div>
          <p className="text-lg font-bold text-slate-700">{payAtHotel}%</p>
        </div>

        {/* Bar breakdown */}
        <div className="pt-1">
          <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5">
            <span>Prepaid</span>
            <span>Pay at Hotel</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
            <div
              className="h-full bg-blue-500 rounded-l-full transition-all"
              style={{ width: `${prepaid}%` }}
            />
            <div
              className="h-full bg-slate-200 rounded-r-full transition-all"
              style={{ width: `${payAtHotel}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}