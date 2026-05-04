import CabResult from "@/components/cabs/CabResult";
import CabSearch from "@/components/cabs/CabSearch";

function page() {
  return (
    <div className="w-full bg-slate-50 min-h-screen py-6">
      
      {/* Main centered wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <CabSearch />
        <CabResult />

      </div>
    </div>
  );
}

export default page;