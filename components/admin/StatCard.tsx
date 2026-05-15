import { ArrowUp, ArrowDown } from "lucide-react";

export default function StatCard({
  title,
  value,
  change,
  positive = true,
  icon,
  color,
}: any) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
      <div>
        <p className="text-xs text-gray-500">{title}</p>
        <h2 className="text-lg font-semibold">{value}</h2>

        <div
          className={`flex items-center text-xs mt-1 ${
            positive ? "text-green-500" : "text-red-500"
          }`}
        >
          {positive ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
          <span>{change}</span>
        </div>
      </div>

      <div className={`p-3 rounded-full ${color}`}>{icon}</div>
    </div>
  );
}
