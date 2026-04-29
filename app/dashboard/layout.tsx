import Sidebar from '@/components/layout/dashboard/Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-white pt-2">
      <Sidebar />
      <main className="flex-1 ">
        {children}
      </main>
    </div>
  );
}