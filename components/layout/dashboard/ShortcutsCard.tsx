import { Phone, ChevronRight } from 'lucide-react';

export default function ShortcutsCard() {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Shortcuts</h2>
      
      <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
              <Phone className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Contact Us
              </h3>
              <p className="text-sm text-gray-600">
                We&apos;re here to help if you have any concerns or questions about your recent booking.
              </p>
            </div> 
          </div>
          <ChevronRight className="text-gray-400" size={24} />
        </div>
      </div>
    </div>
  );
}
