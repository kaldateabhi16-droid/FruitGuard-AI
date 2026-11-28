import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FruitBadge } from '../components/StatusBadge';
import { 
  BookOpen, 
  Search, 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  ChevronDown, 
  ShieldCheck, 
  Microscope,
  HelpCircle
} from 'lucide-react';

export default function DiseaseKnowledgePage() {
  const [catalog, setCatalog] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedFruit, setSelectedFruit] = useState('Apple');
  const [searchQuery, setSearchQuery] = useState('');

  const fruits = ['Apple', 'Guava', 'Mango', 'Orange', 'Papaya', 'Pomegranate'];

  useEffect(() => {
    const fetchKnowledge = async () => {
      try {
        const res = await api.get('/diseases');
        setCatalog(res.data);
      } catch (err) {
        console.error('Failed to load disease knowledge base:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchKnowledge();
  }, []);

  const currentDiseases = catalog[selectedFruit] || [];
  const filteredDiseases = currentDiseases.filter(d => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      d.name.toLowerCase().includes(q) ||
      d.symptoms.toLowerCase().includes(q) ||
      d.treatment.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-8">
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 bg-gradient-to-r from-emerald-950/30 via-slate-900/80 to-slate-950">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold w-fit mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Agricultural Pathology Repository</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          Disease Knowledge Base
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
          Comprehensive reference guide for symptoms, immediate actions, treatment protocols, and prevention techniques across all 6 supported fruit crops.
        </p>
      </div>

      {/* Fruit Tab Selector */}
      <div className="flex flex-wrap items-center gap-2 pb-2">
        {fruits.map((fruit) => {
          const isSelected = selectedFruit === fruit;
          return (
            <button
              key={fruit}
              onClick={() => setSelectedFruit(fruit)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 scale-105'
                  : 'glass-panel border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              <FruitBadge fruit={fruit} />
            </button>
          );
        })}
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Search ${selectedFruit} diseases, symptoms...`}
          className="w-full bg-slate-900/90 border border-slate-800 focus:border-emerald-500 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
        />
      </div>

      {/* Disease Cards Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
            <p className="text-xs text-slate-400">Loading pathology encyclopedia...</p>
          </div>
        </div>
      ) : filteredDiseases.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDiseases.map((d) => (
            <div
              key={d.name}
              className="glass-panel rounded-3xl p-6 border border-slate-800 bg-slate-900/70 space-y-4 hover:border-emerald-500/30 transition-all shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className={`w-3 h-3 rounded-full ${d.is_healthy ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  <h3 className="text-lg font-bold text-white">{d.name}</h3>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  d.is_healthy ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {d.is_healthy ? 'Healthy' : 'Pathogen'}
                </span>
              </div>

              {/* Symptoms */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Microscope className="w-3.5 h-3.5" /> Symptoms & Manifestation
                </span>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                  {d.symptoms}
                </p>
              </div>

              {/* Immediate Action */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" /> Immediate Action
                </span>
                <p className="text-xs text-slate-300 leading-relaxed bg-rose-950/20 p-3 rounded-xl border border-rose-500/20">
                  {d.immediate_action}
                </p>
              </div>

              {/* Treatment */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-lime-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Treatment Protocol
                </span>
                <p className="text-xs text-slate-300 leading-relaxed bg-lime-950/20 p-3 rounded-xl border border-lime-500/20">
                  {d.treatment}
                </p>
              </div>

              {/* Prevention */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Prevention & Care
                </span>
                <p className="text-xs text-slate-300 leading-relaxed bg-blue-950/20 p-3 rounded-xl border border-blue-500/20">
                  {d.prevention}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center border border-slate-800 max-w-xl mx-auto">
          <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No Diseases Found</h3>
          <p className="text-xs text-slate-400 mt-1">
            No pathology matching "{searchQuery}" in {selectedFruit}.
          </p>
        </div>
      )}
    </div>
  );
}
