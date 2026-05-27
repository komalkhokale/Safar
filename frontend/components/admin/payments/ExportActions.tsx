"use client";

import React from "react";

import { Download, FileSpreadsheet, FileText } from "lucide-react";

const ExportActions = () => {
  const handleDownload = (type: string) => {
    const content =
      "Payment Dashboard Report\n\nRevenue: ₹24,50,000\nTransactions: 1,24,580";

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `payment-report.${type}`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex items-center justify-end gap-3 flex-wrap">
      {/* Excel */}
      <button
        onClick={() => handleDownload("xlsx")}
        className="h-11 px-5 rounded-2xl bg-green-600 hover:bg-green-700 transition-all text-white text-sm font-semibold flex items-center gap-2 shadow-sm"
      >
        <FileSpreadsheet size={18} />
        Export Excel
      </button>

      {/* CSV */}
      <button
        onClick={() => handleDownload("csv")}
        className="h-11 px-5 rounded-2xl bg-blue-600 hover:bg-blue-700 transition-all text-white text-sm font-semibold flex items-center gap-2 shadow-sm"
      >
        <Download size={18} />
        Export CSV
      </button>

      {/* PDF */}
      <button
        onClick={() => handleDownload("pdf")}
        className="h-11 px-5 rounded-2xl bg-red-600 hover:bg-red-700 transition-all text-white text-sm font-semibold flex items-center gap-2 shadow-sm"
      >
        <FileText size={18} />
        Download PDF
      </button>
    </div>
  );
};

export default ExportActions;
