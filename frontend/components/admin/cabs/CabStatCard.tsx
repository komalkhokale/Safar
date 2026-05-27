"use client";

import React from "react";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface CabStatCardProps {
  title: string; 
  value: string | number;
  change: number;
  icon: LucideIcon;
  color: "blue" | "green" | "purple" | "orange" | "teal" | "red" | "indigo";
  description?: string;
}

const colorMap = {
  blue: {
    bg: "bg-blue-50",
    icon: "text-blue-500",
    badge: "bg-blue-100 text-blue-700",
    ring: "ring-blue-100",
    glow: "shadow-blue-100",
  },
  green: {
    bg: "bg-emerald-50",
    icon: "text-emerald-500",
    badge: "bg-emerald-100 text-emerald-700",
    ring: "ring-emerald-100",
    glow: "shadow-emerald-100",
  },
  purple: {
    bg: "bg-violet-50",
    icon: "text-violet-500",
    badge: "bg-violet-100 text-violet-700",
    ring: "ring-violet-100",
    glow: "shadow-violet-100",
  },
  orange: {
    bg: "bg-orange-50",
    icon: "text-orange-500",
    badge: "bg-orange-100 text-orange-700",
    ring: "ring-orange-100",
    glow: "shadow-orange-100",
  },
  teal: {
    bg: "bg-teal-50",
    icon: "text-teal-500",
    badge: "bg-teal-100 text-teal-700",
    ring: "ring-teal-100",
    glow: "shadow-teal-100",
  },
  red: {
    bg: "bg-red-50",
    icon: "text-red-500",
    badge: "bg-red-100 text-red-700",
    ring: "ring-red-100",
    glow: "shadow-red-100",
  },
  indigo: {
    bg: "bg-indigo-50",
    icon: "text-indigo-500",
    badge: "bg-indigo-100 text-indigo-700",
    ring: "ring-indigo-100",
    glow: "shadow-indigo-100",
  },
};

export default function CabStatCard({
  title,
  value,
  change,
  icon: Icon,
  color,
  description,
}: CabStatCardProps) {
  const styles = colorMap[color];
  const isPositive = change >= 0;

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100",
        "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
        `hover:${styles.glow}`,
      )}
    >
      {/* Subtle background accent */}
      <div
        className={cn(
          "absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-20 blur-xl transition-opacity duration-300 group-hover:opacity-40",
          styles.bg,
        )}
      />

      <div className="relative">
        {/* Top row */}
        <div className="mb-4 flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              {title}
            </p>
          </div>
          <div className={cn("rounded-xl p-2.5", styles.bg)}>
            <Icon className={cn("h-5 w-5", styles.icon)} strokeWidth={1.8} />
          </div>
        </div>

        {/* Value */}
        <div className="mb-3">
          <span className="text-3xl font-bold text-gray-900">{value}</span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div
            className={cn(
              "flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
              isPositive
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600",
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {isPositive ? "+" : ""}
            {change}%
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs text-gray-400">Updated Live</span>
          </div>
        </div>

        {description && (
          <p className="mt-2 text-xs text-gray-400">{description}</p>
        )}
      </div>
    </div>
  );
}
