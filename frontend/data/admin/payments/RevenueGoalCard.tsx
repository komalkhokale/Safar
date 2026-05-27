"use client";

import React from "react";

import { Target, TrendingUp } from "lucide-react";

const RevenueGoalCard = () => {
  const target = 5000000;

  const achieved = 3640000;

  const progress = (achieved / target) * 100;

  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Revenue Goal</h2>

          <p className="text-sm text-gray-500 mt-1">
            Monthly revenue target progress
          </p>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
          <Target className="text-blue-600" size={28} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        {/* Target */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Target Revenue</p>

          <h3 className="text-3xl font-bold text-gray-900 mt-2">₹50,00,000</h3>
        </div>

        {/* Achieved */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Achieved</p>

            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-100">
              <TrendingUp className="text-green-600" size={15} />

              <span className="text-xs font-semibold text-green-700">
                +18.4%
              </span>
            </div>
          </div>

          <h3 className="text-3xl font-bold text-gray-900 mt-2">₹36,40,000</h3>
        </div>

        {/* Progress */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-500">Progress</p>

            <p className="text-lg font-bold text-blue-600">
              {progress.toFixed(0)}%
            </p>
          </div>

          <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueGoalCard;
