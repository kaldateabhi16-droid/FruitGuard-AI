import React from 'react';
import { Link } from 'react-router-dom';
import { 
  UploadCloud, 
  ShieldCheck, 
  Microscope, 
  Sprout, 
  ArrowRight, 
  TrendingUp, 
  FolderArchive, 
  CheckCircle2, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const { user } = useAuth();

  const supportedFruits = [
    { name: "Apple", img: "/fruits/apple.jpg", diseases: "Blotch, Rot, Scab" },
    { name: "Guava", img: "/fruits/guava.jpg", diseases: "Anthracnose, Fruitfly" },
    { name: "Mango", img: "/fruits/mango.jpg", diseases: "Anthracnose, Alternaria" },
    { name: "Orange", img: "/fruits/orange.jpg", diseases: "Black Spot, Canker, Scab" },
    { name: "Papaya", img: "/fruits/papaya.jpg", diseases: "Anthracnose, Ring Spot" },
    { name: "Pomegranate", img: "/fruits/pomegranate.jpg", diseases: "Bacterial Blight, Cercospora" },
  ];

  const steps = [
    { step: "01", title: "Upload", desc: "Drag & drop your fruit photo", icon: UploadCloud },
    { step: "02", title: "Detect", desc: "Gatekeeper validates genuine fruit", icon: ShieldCheck },
    { step: "03", title: "Analyze", desc: "Multi-class model diagnoses condition", icon: Microscope },
    { step: "04", title: "Treat", desc: "Receive targeted recovery protocols", icon: Sprout },
  ];

  const features = [
    {
      icon: Microscope,
      title: "AI Disease Detection",
      description: "Identify diseases from fruit images with multi-tier deep learning architectures.",
      color: "text-emerald-400",
      border: "border-emerald-500/30",
      bg: "bg-emerald-500/10"
    },
    {
      icon: TrendingUp,
      title: "Severity Estimation",
      description: "Understand the estimated disease severity percentage and categorized threat tier.",
      color: "text-lime-400",
      border: "border-lime-500/30",
      bg: "bg-lime-500/10"
    },
    {
      icon: Sprout,
      title: "Treatment Recommendation",
      description: "Get useful immediate, organic, chemical, and preventive agronomic guidance.",
      color: "text-amber-400",
      border: "border-amber-500/30",
      bg: "bg-amber-500/10"
    },
    {
      icon: FolderArchive,
      title: "Analysis History",
      description: "Keep all previous diagnostic logs and exportable PDF certificates in one secure place.",
      color: "text-yellow-400",
      border: "border-yellow-500/30",
      bg: "bg-yellow-500/10"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full space-y-16">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Next-Gen Agricultural Intelligence</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Protect Your Fruits With AI 🍃
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Detect diseases, estimate severity, and get treatment recommendations using artificial intelligence.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to={user ? "/analyze" : "/signup"}
            className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-lime-400 hover:from-emerald-400 hover:to-lime-300 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all transform hover:scale-105"
          >
            <span>Start Free Analysis</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/diseases"
            className="px-7 py-3.5 rounded-2xl glass-panel border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white font-bold text-sm flex items-center gap-2 transition-all"
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Browse Disease Catalog</span>
          </Link>
        </div>
      </div>

      {/* 6 Supported Crops Cards with Fruit Photos */}
      <div className="space-y-4 text-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {supportedFruits.map((fruit) => (
            <div
              key={fruit.name}
              className="glass-panel rounded-2xl p-4 border border-slate-800/80 hover:border-emerald-500/40 bg-slate-900/60 transition-all duration-300 group hover:-translate-y-1 text-center flex flex-col items-center justify-center"
            >
              <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-slate-700 shadow-md group-hover:scale-110 transition-transform mb-3 bg-slate-950">
                <img
                  src={fruit.img}
                  alt={fruit.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                {fruit.name}
              </h3>
              <p className="text-[11px] text-slate-400 font-medium mt-1 truncate max-w-full">
                {fruit.diseases}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Step Diagnosis Workflow */}
      <div className="glass-panel rounded-3xl p-8 border border-slate-800/80 space-y-8 text-center">
        <div className="space-y-1">
          <span className="text-[11px] font-extrabold text-emerald-400 uppercase tracking-widest">Intuitive & Rapid</span>
          <h2 className="text-2xl font-bold text-white">Simple 4-Step Diagnosis Workflow</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 relative group">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-extrabold text-slate-500">{item.step}</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{item.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Features Grid */}
      <div className="space-y-8 text-center">
        <div className="space-y-1">
          <span className="text-[11px] font-extrabold text-emerald-400 uppercase tracking-widest">Advanced Capabilities</span>
          <h2 className="text-2xl font-bold text-white">Built for Orchard Precision & Maximum Yield</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-5xl mx-auto">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="glass-panel rounded-2xl p-6 border border-slate-800/80 space-y-3 hover:border-slate-700 transition-colors flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl ${feat.bg} border ${feat.border} flex items-center justify-center ${feat.color} flex-shrink-0 mt-0.5`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{feat.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{feat.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
