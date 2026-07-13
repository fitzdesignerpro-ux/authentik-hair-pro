import { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  color?: "blue" | "green" | "purple" | "orange" | "red" | "yellow" | "gray";
  delay?: number;
  className?: string;
}

const colorClasses = {
  blue: "from-blue-50 to-blue-100 border-blue-200 text-blue-700",
  green: "from-green-50 to-green-100 border-green-200 text-green-700",
  purple: "from-purple-50 to-purple-100 border-purple-200 text-purple-700",
  orange: "from-orange-50 to-orange-100 border-orange-200 text-orange-700",
  red: "from-red-50 to-red-100 border-red-200 text-red-700",
  yellow: "from-yellow-50 to-yellow-100 border-yellow-200 text-yellow-700",
  gray: "from-gray-50 to-gray-100 border-gray-200 text-gray-700",  // ✅ Ajout du gray
};

export default function StatCard({ 
  label, 
  value, 
  icon, 
  color = "blue", 
  delay = 0,
  className = ""
}: StatCardProps) {
  return (
    <div 
      className={`bg-gradient-to-br ${colorClasses[color]} rounded-xl border p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] animate-fade-in-up ${className}`} 
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider opacity-70">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className="p-3 bg-white/50 rounded-xl">
          {icon}
        </div>
      </div>
    </div>
  );
}