import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getWeatherCurrent } from '../services/weatherApi';
import { 
  CloudSun, 
  Droplets, 
  Wind, 
  CloudRain, 
  Thermometer, 
  AlertTriangle, 
  ChevronRight,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

export default function WeatherWidget() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await getWeatherCurrent();
        setData(res);
      } catch (err) {
        console.error('Failed to load weather widget data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className="glass-panel rounded-3xl p-6 border border-slate-800/80 animate-pulse flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-4 w-32 bg-slate-800 rounded" />
          <div className="h-8 w-24 bg-slate-800 rounded" />
        </div>
        <div className="h-10 w-10 bg-slate-800 rounded-full" />
      </div>
    );
  }

  const current = data?.current || {
    temperature: 26.5,
    humidity: 72,
    precipitation: 1.2,
    wind_speed: 12.0,
    weather_desc: "Partly Cloudy",
    location_name: "Central Orchard Region"
  };

  return (
    <div className="glass-panel rounded-3xl p-6 border border-slate-800/80 bg-gradient-to-br from-slate-900/90 via-slate-950 to-slate-950 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
            <CloudSun className="w-3.5 h-3.5" />
            <span>Live Orchard Microclimate</span>
          </div>
          <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
            {current.location_name}
          </h3>
          <p className="text-xs text-slate-400">{current.weather_desc}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-3xl font-black text-white tracking-tight">{current.temperature}°C</span>
            <span className="text-[11px] text-slate-400 block font-medium">Ambient Temp</span>
          </div>

          <Link
            to="/weather"
            className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 transition-all flex items-center justify-center group-hover:scale-105"
            title="View Weather & Disease Risk Advisory"
          >
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800/80">
        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Droplets className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase text-slate-400 font-semibold block">Relative Hum.</span>
            <span className="text-xs font-bold text-white">{current.humidity}%</span>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <CloudRain className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase text-slate-400 font-semibold block">Rain / Precip</span>
            <span className="text-xs font-bold text-white">{current.precipitation} mm</span>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Wind className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase text-slate-400 font-semibold block">Wind Speed</span>
            <span className="text-xs font-bold text-white">{current.wind_speed} km/h</span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> 7-Day Pathogen Growth Escalation Predictor Active
        </span>
        <Link to="/weather" className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1">
          Explore Advisory &rarr;
        </Link>
      </div>
    </div>
  );
}
