import os

footer_content = """import React from 'react';
import { Leaf, ShieldCheck, Cpu, Database } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white">FruitGuard AI</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering farmers, agronomists, and fruit growers with next-generation deep learning disease diagnosis & severity quantification.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Supported Crops</h4>
            <div className="flex flex-wrap gap-2 text-xs text-slate-400">
              <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 font-semibold text-slate-200">{"\uD83C\uDF4E"} Apple</span>
              <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 font-semibold text-slate-200">{"\uD83C\uDF48"} Guava</span>
              <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 font-semibold text-slate-200">{"\uD83E\uDD6D"} Mango</span>
              <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 font-semibold text-slate-200">{"\uD83C\uDF4A"} Orange</span>
              <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 font-semibold text-slate-200">{"\uD83E\uDED0"} Papaya</span>
              <span className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 font-semibold text-slate-200">{"\uD83D\uDD34"} Pomegranate</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Engine Specs</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li className="flex items-center gap-2"><Cpu className="w-3.5 h-3.5 text-emerald-400" /> 8 Deep Neural Networks</li>
              <li className="flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Automated Gatekeeper Model</li>
              <li className="flex items-center gap-2"><Database className="w-3.5 h-3.5 text-emerald-400" /> SQLite + JWT Secured Storage</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Platform</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Built with React, Vite, Tailwind CSS, FastAPI, and TensorFlow Keras Models.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <div>{"\u00A9"} {new Date().getFullYear()} FruitGuard AI. Precision Agriculture Systems.</div>
          <div className="flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Agricultural Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
"""

badge_content = """import React from 'react';

export function SeverityBadge({ level }) {
  const lvl = level?.toLowerCase();
  if (lvl === 'healthy') {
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
  } else {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30">
        Severe
      </span>
    );
  }
}

export function FruitBadge({ fruit }) {
  const fruitEmojis = {
    Apple: "\uD83C\uDF4E",
    Guava: "\uD83C\uDF48",
    Mango: "\uD83E\uDD6D",
    Orange: "\uD83C\uDF4A",
    Papaya: "\uD83E\uDED0",
    Pomegranate: "\uD83D\uDD34"
  };

  const emoji = fruitEmojis[fruit] || "\uD83C\uDF43";

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-900 border border-slate-800 text-slate-200">
      <span>{emoji}</span>
      <span>{fruit}</span>
    </span>
  );
}
"""

paths = [
    r"C:\Users\Lenovo\OneDrive\Desktop\FruitGuard\frontend\src\components",
    r"C:\Users\Lenovo\Desktop\FruitGuard\frontend\src\components",
    r"C:\Users\Lenovo\.gemini\antigravity\scratch\fruitguard\frontend\src\components"
]

for p in paths:
    if os.path.exists(p):
        with open(os.path.join(p, "Footer.jsx"), "w", encoding="utf-8") as f:
            f.write(footer_content)
        with open(os.path.join(p, "StatusBadge.jsx"), "w", encoding="utf-8") as f:
            f.write(badge_content)

print("SUCCESSFULLY UPDATED FOOTER AND STATUSBADGE")
