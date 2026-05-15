// import Sidebar from "@/components/admin/Sidebar";
// import Header from "@/components/admin/Header";

// export default function AdminLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main */}
//       <div className="flex-1 ml-64 bg-zinc-100 min-h-screen">
//         <Header />

//         <div className="p-6">{children}</div>
//       </div>
//     </div>
//   );
// }

import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#f6f8fc] overflow-hidden">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 z-50 h-screen w-64">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="ml-64 w-[calc(100%-256px)] flex-1 overflow-x-hidden">
        {/* Header */}
        <Header />

        {/* Page */}
        <main className="p-5 lg:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}