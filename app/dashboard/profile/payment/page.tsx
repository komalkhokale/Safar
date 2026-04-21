import { CreditCard, Plus } from 'lucide-react';

export default function PaymentMethodPage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Preferred Payment Method</h1>
        
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Saved Cards</h2>
          
          {/* Saved Card */}
          <div className="border border-gray-200 rounded-lg p-4 mb-4 hover:border-green-500 transition-colors cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <CreditCard className="text-gray-400" size={32} />
                <div>
                  <p className="font-medium text-gray-900">•••• •••• •••• 4242</p>
                  <p className="text-sm text-gray-500">Expires 12/25</p>
                </div>
              </div>
              <input type="radio" name="payment" className="w-4 h-4 text-green-600" />
            </div>
          </div>

          {/* Add New Card Button */}
          <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-green-500 transition-colors flex items-center justify-center gap-2 text-gray-600 hover:text-green-600">
            <Plus size={20} />
            <span className="font-medium">Add New Card</span>
          </button>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Other Payment Options</h2>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-green-500 transition-colors cursor-pointer">
              <input type="radio" name="payment-type" className="w-4 h-4 text-green-600" />
              <span className="font-medium text-gray-700">UPI</span>
            </label>
            
            <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-green-500 transition-colors cursor-pointer">
              <input type="radio" name="payment-type" className="w-4 h-4 text-green-600" />
              <span className="font-medium text-gray-700">Net Banking</span>
            </label>
            
            <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-green-500 transition-colors cursor-pointer">
              <input type="radio" name="payment-type" className="w-4 h-4 text-green-600" />
              <span className="font-medium text-gray-700">Wallet</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}