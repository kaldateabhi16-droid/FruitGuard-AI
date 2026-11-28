import React from 'react';

export function SeverityBadge({ level }) {
  const lvl = level?.toLowerCase();
  if (lvl === 'healthy' || lvl === 'healthy / minimal') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
        Healthy
      </span>
    );
  } else if (lvl === 'mild') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-lime-500/10 text-lime-400 border border-lime-500/30">
        Mild
      </span>
    );
  } else if (lvl === 'moderate') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
        Moderate
      </span>
    );
  } else if (lvl === 'severe') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30">
        Severe
      </span>
    );
  } else {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/30">
        Critical
      </span>
    );
  }
}

export function FruitBadge({ fruit }) {
  const fruitImages = {
    Apple: '/fruits/apple.jpg',
    Guava: '/fruits/guava.jpg',
    Mango: '/fruits/mango.jpg',
    Orange: '/fruits/orange.jpg',
    Papaya: '/fruits/papaya.jpg',
    Pomegranate: '/fruits/pomegranate.jpg',
  };

  const img = fruitImages[fruit] || '/fruits/apple.jpg';

  return (
    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl text-xs font-bold bg-slate-900 border border-slate-800 text-slate-200 shadow-sm">
      <img src={img} alt={fruit} className="w-4 h-4 rounded-full object-cover border border-slate-700" />
      <span>{fruit}</span>
    </span>
  );
}
