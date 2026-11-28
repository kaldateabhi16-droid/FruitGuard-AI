import React from 'react';
import { Leaf, ShieldCheck, Cpu, Database } from 'lucide-react';

export default function Footer() {
  const crops = [
    { name: 'Apple', img: '/fruits/apple.jpg', color: 'border-rose-500/30 bg-rose-950/20' },
    { name: 'Guava', img: '/fruits/guava.jpg', color: 'border-emerald-500/30 bg-emerald-950/20' },
    { name: 'Mango', img: '/fruits/mango.jpg', color: 'border-amber-500/30 bg-amber-950/20' },
    { name: 'Orange', img: '/fruits/orange.jpg', color: 'border-orange-500/30 bg-orange-950/20' },
    { name: 'Papaya', img: '/fruits/papaya.jpg', color: 'border-yellow-500/30 bg-yellow-950/20' },
    { name: 'Pomegranate', img: '/fruits/pomegranate.jpg', color: 'border-red-500/30 bg-red-950/20' },
  ];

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
            <div className="flex flex-wrap gap-2 text-xs">
              {crops.map((crop) => (
                <div
                  key={crop.name}
                  className={`px-2.5 py-1 rounded-xl border flex items-center gap-2 font-bold text-slate-200 transition-all hover:scale-105 ${crop.color}`}
                >
                  <img
                    src={crop.img}
                    alt={crop.name}
                    className="w-5 h-5 rounded-full object-cover border border-slate-700 shadow-sm"
                  />
                  <span>{crop.name}</span>
                </div>
              ))}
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
          <div>&copy; {new Date().getFullYear()} FruitGuard AI. Precision Agriculture Systems.</div>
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
