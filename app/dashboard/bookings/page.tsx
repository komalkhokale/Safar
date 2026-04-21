import { Calendar, MapPin, Users } from 'lucide-react';

export default function MyTripsPage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Trips</h1>
        
        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button className="px-4 py-2 font-medium text-green-600 border-b-2 border-green-600">
            Upcoming
          </button>
          <button className="px-4 py-2 font-medium text-gray-500 hover:text-gray-700">
            Completed
          </button>
          <button className="px-4 py-2 font-medium text-gray-500 hover:text-gray-700">
            Cancelled
          </button>
        </div>

        {/* Trip Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Mumbai to Goa
              </h3>
              <p className="text-sm text-gray-500">Booking ID: MUM2024001</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
              Confirmed
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-600">
              <Calendar size={18} />
              <span className="text-sm">25 Dec 2024 - 28 Dec 2024</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <MapPin size={18} />
              <span className="text-sm">Beach Resort, North Goa</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Users size={18} />
              <span className="text-sm">2 Adults</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Total Amount</p>
              <p className="text-xl font-bold text-gray-900">₹15,000</p>
            </div>
            <button className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
              View Details
            </button>
          </div>
        </div>

        {/* Empty State (when no trips) */}
        {/* <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Suitcase size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No trips yet</h3>
          <p className="text-gray-600 mb-6">Start planning your next adventure!</p>
          <button className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
            Book a Trip
          </button>
        </div> */}
      </div>
    </div>
  );
}