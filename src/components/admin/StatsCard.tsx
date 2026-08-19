import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  accent?: boolean;
}

export default function StatsCard({ title, value, subtitle, icon: Icon, trend, accent }: StatsCardProps) {
  const isPositive = (trend?.value ?? 0) >= 0;

  return (
    <div className={`rounded-lg border p-4 transition hover:bg-zinc-800/50 ${
      accent
        ? "bg-zinc-800 border-zinc-700"
        : "bg-zinc-900 border-zinc-800"
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs text-zinc-400 uppercase tracking-wide font-medium">{title}</p>
          <p className="text-2xl font-semibold text-zinc-100 mt-1">{value}</p>
        </div>
        <Icon size={18} className="text-zinc-600" />
      </div>
      
      {subtitle && <p className="text-xs text-zinc-500">{subtitle}</p>}
      
      {trend && (
        <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${isPositive ? "text-emerald-400" : "text-red-400"}`}>
          <span>{isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%</span>
          <span className="text-zinc-500">{trend.label}</span>
        </div>
      )}
    </div>
  );
}
