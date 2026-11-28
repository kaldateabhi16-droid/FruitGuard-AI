import React from 'react';

export default function SeverityGauge({ percentage = 0, level = "Healthy", size = 180 }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getColor = (lvl) => {
    switch (lvl?.toLowerCase()) {
      case 'healthy':
        return {
          stroke: '#10b981',
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/30',
          text: 'text-emerald-400',
          label: 'Healthy'
        };
      case 'mild':
        return {
          stroke: '#84cc16',
          bg: 'bg-lime-500/10',
          border: 'border-lime-500/30',
          text: 'text-lime-400',
          label: 'Mild'
        };
      case 'moderate':
        return {
          stroke: '#f59e0b',
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/30',
          text: 'text-amber-400',
          label: 'Moderate'
        };
      case 'severe':
        return {
          stroke: '#ef4444',
          bg: 'bg-rose-500/10',
          border: 'border-rose-500/30',
          text: 'text-rose-400',
          label: 'Severe'
        };
      default:
        return {
          stroke: '#10b981',
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/30',
          text: 'text-emerald-400',
          label: level
        };
    }
  };

  const config = getColor(level);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
          {/* Background Ring */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            className="text-slate-800/80 stroke-current"
            strokeWidth="14"
            fill="transparent"
          />
          {/* Progress Ring */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke={config.stroke}
            strokeWidth="14"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Content */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-extrabold tracking-tight text-white">
            {percentage}%
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
            Severity
          </span>
        </div>
      </div>

      {/* Level Badge */}
      <div className={`mt-3 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${config.bg} ${config.border} ${config.text}`}>
        {level}
      </div>

      {/* Visual Progress Bar */}
      <div className="w-full max-w-xs mt-4 bg-slate-800/90 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-700/50">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${percentage}%`, backgroundColor: config.stroke }}
        />
      </div>
    </div>
  );
}
