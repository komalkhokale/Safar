"use client";

export default function TrainStatsCard({
  title,
  value,
  growth,
  icon,
  color,
}: any) {
  const colors: any = {
    blue: {
      bg: "bg-blue-50",
      text: "text-blue-600",
    },

    emerald: {
      bg: "bg-emerald-50",
      text: "text-emerald-600",
    },

    red: {
      bg: "bg-red-50",
      text: "text-red-600",
    },

    violet: {
      bg: "bg-violet-50",
      text: "text-violet-600",
    },

    orange: {
      bg: "bg-orange-50",
      text: "text-orange-600",
    },

    cyan: {
      bg: "bg-cyan-50",
      text: "text-cyan-600",
    },
  };

  return (
    <div
      className="
      bg-white
      border border-slate-200
      rounded-xl
      py-2
      px-4
      shadow-sm
      hover:shadow-md
      transition-all
    "
    >
      {/* Top */}
      <div className="flex items-start justify-between">
        {/* Left */}
        <div>
          <p className="text-[13px] font-medium text-slate-500">{title}</p>

          <h2 className="text-[24px] font-bold text-slate-900 mt-1">{value}</h2>
        </div>

        {/* Icon */}
        <div
          className={`
          w-11 h-11
          rounded-xl
          flex items-center justify-center
          ${colors[color].bg}
          ${colors[color].text}
        `}
        >
          {icon}
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-1">
        <span
          className={`
          text-[13px]
          font-semibold
          ${growth.includes("-") ? "text-red-600" : "text-emerald-600"}
        `}
        >
          {growth}
        </span>
      </div>
    </div>
  );
}
