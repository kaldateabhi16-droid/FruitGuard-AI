import React from 'react';

export default function StatCard({ title, value, subtitle, icon: Icon, color = "emerald" }) {
  const colorMap = {
    emerald: {
      bg: "from-emerald-500/20 to-emerald-500/5",
      border: "border-emerald-500/30",
      text: "text-emerald-400",
      iconBg: "bg-emerald-500/20 text-emerald-400",
    },
    blue: {
      bg: "from-blue-500/20 to-blue-500/5",
      border: "border-blue-500/30",
      text: "text-blue-400",
      iconBg: "bg-blue-500/20 text-blue-400",
    },
    amber: {
      bg: "from-amber-500/20 to-amber-500/5",
      border: "border-amber-500/30",
      text: "text-amber-400",
      iconBg: "bg-amber-500/20 text-amber-400",
    },
    rose: {
      bg: "from-rose-500/20 to-rose-500/5",
      border: "border-rose-500/30",
      text: "text-rose-400",
      iconBg: "bg-rose-500/20 text-rose-400",
    },
    lime: {
      bg: "from-lime-500/20 to-lime-500/5",
      border: "border-lime-500/30",
      text: "text-lime-400",
      iconBg: "bg-lime-500/20 text-lime-400",
    },
  };

  const scheme = colorMap[color] || colorMap.emerald;

  return (
    <div className={`glass-panel rounded-2xl p-5 border ${scheme.border} bg-gradient-to-br ${scheme.bg} relative overflow-hidden glass-card-hover`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>
          <p className="text-3xl font-extrabold text-white mt-1">{value}</p>
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`w-12 h-12 rounded-2xl ${scheme.iconBg} flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
