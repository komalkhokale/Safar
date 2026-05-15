// "use client";

// import { useState } from "react";

// import {
//   Train,
//   IndianRupee,
//   Ban,
//   Ticket,
//   Clock3,
//   Activity,
// } from "lucide-react";

// import TrainStatsCard from "@/components/admin/trains/TrainStatsCard";
// import RevenueChart from "@/components/admin/trains/RevenueChart";
// import RouteBookings from "@/components/admin/trains/RouteBookings";
// import TopRoutes from "@/components/admin/trains/TopRoutes";
// import TrainBookingsTable from "@/components/admin/trains/TrainBookingsTable";

// import TatkalStats from "@/components/admin/trains/TatkalStats";
// import ClassWiseBookingChart from "@/components/admin/trains/ClassWiseBookingChart";
// import BookingStatusChart from "@/components/admin/trains/BookingStatusChart";
// import RefundAnalytics from "@/components/admin/trains/RefundAnalytics";
// import PeakTravelChart from "@/components/admin/trains/PeakTravelChart";

// export default function TrainsPage() {
//   const [filter, setFilter] = useState("today");

//   const stats: any = {
//     today: {
//       bookings: "1,240",
//       revenue: "₹2.4L",
//       cancelled: "24",
//       fare: "₹980",
//       waiting: "182",
//       occupancy: "78%",
//     },

//     week: {
//       bookings: "8,420",
//       revenue: "₹8.9L",
//       cancelled: "94",
//       fare: "₹1,120",
//       waiting: "642",
//       occupancy: "82%",
//     },

//     month: {
//       bookings: "24,820",
//       revenue: "₹18.4L",
//       cancelled: "482",
//       fare: "₹1,240",
//       waiting: "1,842",
//       occupancy: "84%",
//     },

//     year: {
//       bookings: "1.2L",
//       revenue: "₹92L",
//       cancelled: "4,920",
//       fare: "₹1,420",
//       waiting: "8,200",
//       occupancy: "91%",
//     },
//   };

//   const current = stats[filter as keyof typeof stats];

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-start justify-between">
//         {/* Left */}
//         <div>
//           <h1 className="text-[38px] font-bold text-slate-900">
//             Trains Dashboard
//           </h1>

//           <p className="text-[15px] text-slate-500 mt-2">
//             Train booking analytics and railway performance overview
//           </p>
//         </div>

//         {/* Filter */}
//         <select
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//           className="
//           h-12
//           px-5
//           rounded-2xl
//           border border-slate-200
//           bg-white
//           text-sm
//           font-medium
//           text-slate-700
//           outline-none
//           shadow-sm
//         "
//         >
//           <option value="today">Today</option>
//           <option value="week">Last Week</option>
//           <option value="month">Last Month</option>
//           <option value="year">Last Year</option>
//         </select>
//       </div>

//       {/* Main Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
//         <TrainStatsCard
//           title="Total Train Bookings"
//           value={current.bookings}
//           growth="+14%"
//           icon={<Train size={18} />}
//           color="blue"
//         />

//         <TrainStatsCard
//           title="Total Revenue"
//           value={current.revenue}
//           growth="+11%"
//           icon={<IndianRupee size={18} />}
//           color="emerald"
//         />

//         <TrainStatsCard
//           title="Cancelled Tickets"
//           value={current.cancelled}
//           growth="-3%"
//           icon={<Ban size={18} />}
//           color="red"
//         />

//         <TrainStatsCard
//           title="Average Fare"
//           value={current.fare}
//           growth="+6%"
//           icon={<Ticket size={18} />}
//           color="violet"
//         />

//         <TrainStatsCard
//           title="Waiting Tickets"
//           value={current.waiting}
//           growth="+9%"
//           icon={<Clock3 size={18} />}
//           color="orange"
//         />

//         <TrainStatsCard
//           title="Seat Occupancy"
//           value={current.occupancy}
//           growth="+5%"
//           icon={<Activity size={18} />}
//           color="cyan"
//         />
//       </div>

//       {/* Tatkal Stats */}
//       <TatkalStats />

//       {/* Revenue + Status */}
//       <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
//         <div className="xl:col-span-2">
//           <RevenueChart />
//         </div>

//         <div>
//           <BookingStatusChart />
//         </div>
//       </div>

//       {/* Class + Route */}
//       <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
//         <div className="xl:col-span-2">
//           <ClassWiseBookingChart />
//         </div>

//         <div>
//           <RouteBookings />
//         </div>
//       </div>

//       {/* Refund + Peak */}
//       <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
//         <RefundAnalytics />

//         <PeakTravelChart />
//       </div>

//       {/* Top Routes */}
//       <TopRoutes />

//       {/* Table */}
//       <TrainBookingsTable />
//     </div>
//   );
// }


// app/admin/trains/page.tsx
"use client";

import { useState } from "react";
import { Train, IndianRupee, Ban, Ticket, Clock3, Activity } from "lucide-react";

import TrainStatsCard from "@/components/admin/trains/TrainStatsCard";
import RevenueChart from "@/components/admin/trains/RevenueChart";
import RouteBookings from "@/components/admin/trains/RouteBookings";
import TrainBookingsTable from "@/components/admin/trains/TrainBookingsTable";
import TatkalStats from "@/components/admin/trains/TatkalStats";
import ClassWiseBookingChart from "@/components/admin/trains/ClassWiseBookingChart";
import BookingStatusChart from "@/components/admin/trains/BookingStatusChart";
import RefundAnalytics from "@/components/admin/trains/RefundAnalytics";
import PeakTravelChart from "@/components/admin/trains/PeakTravelChart";
import StatsDetailModal from "@/components/admin/trains/StatsDetailModal";

export default function TrainsPage() {
  const [filter, setFilter] = useState("today");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStat, setSelectedStat] = useState("");

  // Sample detailed breakdown data (static for demonstration)
  const detailsData = {
    tatkal: 242,
    waitlist: 50,
    rac: 35,
    confirmed: 1180,
    cancellations: 24,
    refunds: 10,
    classData: [
      { class: "Sleeper", bookings: 480 },
      { class: "3AC", bookings: 320 },
      { class: "2AC", bookings: 210 },
      { class: "1AC", bookings: 80 },
      { class: "Chair Car", bookings: 150 },
    ],
  };

  const stats: any = {
    today: {
      bookings: "1,240",
      revenue: "₹2.4L",
      cancelled: "24",
      fare: "₹980",
      waiting: "182",
      occupancy: "78%",
    },
    week: {
      bookings: "8,420",
      revenue: "₹8.9L",
      cancelled: "94",
      fare: "₹1,120",
      waiting: "642",
      occupancy: "82%",
    },
    month: {
      bookings: "24,820",
      revenue: "₹18.4L",
      cancelled: "482",
      fare: "₹1,240",
      waiting: "1,842",
      occupancy: "84%",
    },
    year: {
      bookings: "1.2L",
      revenue: "₹92L",
      cancelled: "4,920",
      fare: "₹1,420",
      waiting: "8,200",
      occupancy: "91%",
    },
  };
  const current = stats[filter as keyof typeof stats];

  // Handle card click to open modal
  const handleCardClick = (title: string) => {
    setSelectedStat(title);
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[38px] font-bold text-slate-900">
            Trains Dashboard
          </h1>
          <p className="text-[15px] text-slate-500 mt-2">
            Train booking analytics and railway performance overview
          </p>
        </div>
        {/* Filter */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="
            h-12 px-5 rounded-2xl border border-slate-200 bg-white
            text-sm font-medium text-slate-700 outline-none shadow-sm
          "
        >
          <option value="today">Today</option>
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <TrainStatsCard
          title="Total Train Bookings"
          value={current.bookings}
          growth="+14%"
          icon={<Train size={18} />}
          color="blue"
          onClick={() => handleCardClick("Total Train Bookings")}
        />
        <TrainStatsCard
          title="Total Revenue"
          value={current.revenue}
          growth="+11%"
          icon={<IndianRupee size={18} />}
          color="emerald"
          onClick={() => handleCardClick("Total Revenue")}
        />
        <TrainStatsCard
          title="Cancelled Tickets"
          value={current.cancelled}
          growth="-3%"
          icon={<Ban size={18} />}
          color="red"
          onClick={() => handleCardClick("Cancelled Tickets")}
        />
        <TrainStatsCard
          title="Average Fare"
          value={current.fare}
          growth="+6%"
          icon={<Ticket size={18} />}
          color="violet"
          onClick={() => handleCardClick("Average Fare")}
        />
        <TrainStatsCard
          title="Waiting Tickets"
          value={current.waiting}
          growth="+9%"
          icon={<Clock3 size={18} />}
          color="orange"
          onClick={() => handleCardClick("Waiting Tickets")}
        />
        <TrainStatsCard
          title="Seat Occupancy"
          value={current.occupancy}
          growth="+5%"
          icon={<Activity size={18} />}
          color="cyan"
          onClick={() => handleCardClick("Seat Occupancy")}
        />
      </div>

      {/* Tatkal Stats */}
      <TatkalStats />

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <BookingStatusChart />
        </div>
      </div>

      {/* Class + Route */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <ClassWiseBookingChart />
        </div>
        <div>
          <RouteBookings />
        </div>
      </div>

      {/* Refund + Peak */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <RefundAnalytics />
        <PeakTravelChart />
      </div>

      {/* Table */}
      <TrainBookingsTable />

      {/* Detail Modal */}
      <StatsDetailModal
        title={selectedStat}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        details={detailsData}
      />
    </div>
  );
}
