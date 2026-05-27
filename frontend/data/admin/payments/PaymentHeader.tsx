"use client";

import React from "react";

import { Wallet2, Download } from "lucide-react";

interface PaymentHeaderProps {
  activeFilter: string;
}

const PaymentHeader = ({ activeFilter }: PaymentHeaderProps) => {
  const handleDownload = () => {
    const content = `
Payment Dashboard Report

Total Revenue: ₹24,50,000
Transactions: 1,24,580
`;

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "payment-report.pdf";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
      
       
        <div>
          <h1 className="text-[22px] font-semibold text-gray-900">
               Payment Dashboard
          </h1>
          <p className="text-gray-500 text-sm mt-1">
           Monitor transactions, settlements and revenue
          </p>
        </div>
     

      {/* Right */}
      <div className="flex items-center gap-4 flex-wrap">
        {/* Revenue Card */}
        <div className="bg-white border border-gray-200 rounded-3xl px-5 py-4 shadow-sm flex items-center gap-4 min-w-[250px]">
          <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
            <Wallet2 className="text-green-600" size={26} />
          </div>

          <div>
            <p className="text-sm font-medium text-gray-500">
              {activeFilter} Revenue
            </p>

            <h2 className="text-[22px] font-bold text-gray-900 mt-1">
              ₹24,50,000
            </h2>
          </div>
        </div>

        {/* PDF Button */}
        <button
          onClick={handleDownload}
          className="h-12 px-5 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 transition-all duration-300 text-gray-800 text-sm font-semibold flex items-center gap-2 shadow-sm"
        >
          <Download size={18} />
          Export PDF
        </button>
      </div>
      </div>
    </div>
    
  );
};

export default PaymentHeader;
