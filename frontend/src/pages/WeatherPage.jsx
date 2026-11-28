import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { getWeatherForecast, getWeatherAnalysesHistory } from '../services/weatherApi';
import { 
  CloudSun, 
  Search, 
  Droplets, 
  Wind, 
  CloudRain, 
  Thermometer, 
  AlertTriangle, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  Microscope, 
  Activity,
  Layers,
  Sprout,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  PlusCircle,
  FlaskConical,
  Bug,
  Leaf,
  ShieldQuestion
} from 'lucide-react';
import { FruitBadge } from '../components/StatusBadge';

export default function WeatherPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // State from navigation (e.g. from ResultPage or Scan history)
  const initialAnalysis = location.state?.analysisData || null;

  const [historyList, setHistoryList] = useState([]);
  const [selectedAnalysis, setSelectedAnalysis] = useState(initialAnalysis);
  const [historyLoading, setHistoryLoading] = useState(true);

  // Simulation mode (with all 6 commercial fruits including Orange and Papaya)
  const [manualMode, setManualMode] = useState(false);
  const [selectedFruit, setSelectedFruit] = useState('Apple');
  const [selectedDisease, setSelectedDisease] = useState('Scab');
  const [manualSeverity, setManualSeverity] = useState(15.0);

  // Weather & Location state
  const [cityInput, setCityInput] = useState('');
  const [selectedCity, setSelectedCity] = useState('New Delhi');

  // Forecast data & loading
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // All 6 Commercial Fruits & Pathologies
  const supportedCropDiseases = {
    Apple: ['Blotch', 'Rot', 'Scab', 'Healthy'],
    Guava: ['Anthracnose', 'Fruitfly', 'Healthy'],
    Mango: ['Alternaria', 'Anthracnose', 'Black_Mould_Rot', 'Stem_and_Rot', 'Healthy'],
    Orange: ['Black_Spot', 'Canker', 'Greening', 'Scab', 'Healthy'],
    Papaya: ['Anthracnose', 'Black_Spot', 'Phytophthora', 'Powdery_Mildew', 'Ring_Spot', 'Healthy'],
    Pomegranate: ['Alternaria', 'Anthracnose', 'Bacterial_Blight', 'Cercospora', 'Healthy']
  };

  const popularCities = ['New Delhi', 'Nashik', 'Shimla', 'Nagpur', 'Pune', 'Bengaluru', 'Lucknow', 'Kashmir', 'Hyderabad'];

  // Load history list on mount
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const records = await getWeatherAnalysesHistory();
        if (Array.isArray(records)) {
          setHistoryList(records);
          if (!initialAnalysis && records.length > 0) {
            setSelectedAnalysis(records[0]);
          }
        }
      } catch (err) {
        console.warn('Could not fetch analyses history:', err);
      } finally {
        setHistoryLoading(false);
      }
    };
    fetchHistory();
  }, []);

  // Fetch forecast whenever parameters change
  const fetchForecast = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (selectedCity) params.city = selectedCity;

      if (!manualMode && selectedAnalysis) {
        params.analysis_id = selectedAnalysis.id;
        params.fruit = selectedAnalysis.fruit;
        params.disease = selectedAnalysis.disease;
        params.severity = selectedAnalysis.severity_percentage ?? 15.0;
      } else {
        params.fruit = selectedFruit;
        params.disease = selectedDisease;
        params.severity = manualSeverity;
      }

      const res = await getWeatherForecast(params);
      setData(res);
    } catch (err) {
      console.error('Failed to fetch weather forecast:', err);
      setError('Unable to fetch live weather forecast telemetry. Please check connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForecast();
  }, [selectedAnalysis, manualMode, selectedFruit, selectedDisease, manualSeverity, selectedCity]);

  const handleCitySearch = (e) => {
    e.preventDefault();
    if (cityInput.trim()) {
      setSelectedCity(cityInput.trim());
    }
  };

  const handleAnalysisSelect = (analysisId) => {
    const found = historyList.find((item) => String(item.id) === String(analysisId));
    if (found) {
      setSelectedAnalysis(found);
      setManualMode(false);
    }
  };

  const weather = data?.weather?.current || {};
  const daily = data?.weather?.daily || [];
  const risk = data?.risk_assessment || {};
  const idealDay = risk?.ideal_treatment_day || {};
  const explainableFactors = risk?.explainable_risk_factors || [];
  const dailyForecast = risk?.daily_risk_forecast || [];
  const treatment = risk?.treatment_advisory || {};

  // Outcome styling for 5 standard project tiers
  const getTreatmentWindowStyle = (outcome) => {
    switch (outcome) {
      case 'Consider treatment now':
        return {
          badgeBg: 'bg-rose-500/10 border-rose-500/40 text-rose-400',
          bannerBg: 'from-rose-950/40 via-slate-900/90 to-slate-950 border-rose-500/40',
          accentColor: 'text-rose-400',
          icon: <AlertTriangle className="w-5 h-5 text-rose-400" />
        };
      case 'Treatment window approaching':
        return {
          badgeBg: 'bg-indigo-500/10 border-indigo-500/40 text-indigo-400',
          bannerBg: 'from-indigo-950/40 via-slate-900/90 to-slate-950 border-indigo-500/40',
          accentColor: 'text-indigo-400',
          icon: <Calendar className="w-5 h-5 text-indigo-400" />
        };
      case 'Monitor closely':
        return {
          badgeBg: 'bg-amber-500/10 border-amber-500/40 text-amber-400',
          bannerBg: 'from-amber-950/30 via-slate-900/90 to-slate-950 border-amber-500/40',
          accentColor: 'text-amber-400',
          icon: <Clock className="w-5 h-5 text-amber-400" />
        };
      case 'No immediate treatment signal':
        return {
          badgeBg: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400',
          bannerBg: 'from-emerald-950/30 via-slate-900/90 to-slate-950 border-emerald-500/40',
          accentColor: 'text-emerald-400',
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />
        };
      default:
        return {
          badgeBg: 'bg-slate-500/10 border-slate-500/40 text-slate-400',
          bannerBg: 'from-slate-900 via-slate-900 to-slate-950 border-slate-800',
          accentColor: 'text-slate-400',
          icon: <AlertCircle className="w-5 h-5 text-slate-400" />
        };
    }
  };

  const outcomeStyle = getTreatmentWindowStyle(risk?.treatment_window);

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-8">
      
      {/* Top Header Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 bg-gradient-to-r from-emerald-950/40 via-slate-900/80 to-slate-950 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <CloudSun className="w-4 h-4" />
              <span>Epidemiological Microclimate Risk & Spray Intelligence</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              7-Day Disease Risk & Treatment Forecast
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Integrates empirical image lesion severity with live Open-Meteo meteorological telemetry to forecast pathogen spore favorability and recommend precision agronomic treatments.
            </p>
          </div>

          {/* Location Search Bar & Quick City Pills */}
          <div className="space-y-2 max-w-md w-full">
            <form onSubmit={handleCitySearch} className="flex items-center gap-2 w-full">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search orchard city (e.g. Nashik, Shimla)..."
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex-shrink-0"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] text-slate-500 uppercase font-semibold flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-400" /> Orchard Hubs:
              </span>
              {popularCities.map((city) => (
                <button
                  key={city}
                  onClick={() => { setSelectedCity(city); setCityInput(city); }}
                  className={`px-2.5 py-0.5 rounded-lg text-[11px] font-medium transition-all ${
                    selectedCity === city
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold'
                      : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Disease Detection Connection Bar / Scan Selector */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Microscope className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white">
              Connected Diagnostic Scan Source
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setManualMode(!manualMode)}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:border-emerald-500 transition-all"
            >
              {manualMode ? 'Switch to Saved Scans' : 'Custom Simulation Mode'}
            </button>
            <Link
              to="/analyze"
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-md shadow-emerald-500/20"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Scan New Fruit</span>
            </Link>
          </div>
        </div>

        {/* Selected Scan Info or No Scan Warning */}
        {!manualMode ? (
          selectedAnalysis ? (
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {selectedAnalysis.image_url && (
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 flex-shrink-0">
                    <img 
                      src={`http://localhost:8000${selectedAnalysis.image_url}`} 
                      alt={selectedAnalysis.fruit} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                )}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <FruitBadge fruit={selectedAnalysis.fruit} />
                    <span className="text-sm font-extrabold text-white">
                      {selectedAnalysis.disease}
                    </span>
                    <span className="text-xs text-slate-400 font-mono bg-slate-950 px-2.5 py-0.5 rounded-lg border border-slate-800">
                      Scan ID #{selectedAnalysis.id}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span>
                      Empirical Measured Severity: <strong className="text-amber-400">{selectedAnalysis.severity_percentage ?? 15.0}%</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Classification: <strong className="text-white uppercase">{selectedAnalysis.severity || 'Moderate'}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* History Dropdown */}
              {historyList.length > 1 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 whitespace-nowrap">Select Scan:</span>
                  <select
                    value={selectedAnalysis.id}
                    onChange={(e) => handleAnalysisSelect(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {historyList.map((rec) => (
                      <option key={rec.id} value={rec.id}>
                        #{rec.id} - {rec.fruit} ({rec.disease}, {rec.severity_percentage}%)
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-slate-950/80 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-8 h-8 text-amber-400 flex-shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-white">No Diagnostic Scan Selected</h4>
                  <p className="text-xs text-slate-400">
                    Run an AI Disease Detection scan on your fruit photo first to measure surface infection and forecast microclimate risk.
                  </p>
                </div>
              </div>
              <Link
                to="/analyze"
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 whitespace-nowrap flex items-center gap-2"
              >
                <span>Scan Fruit Photo Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )
        ) : (
          /* Simulation Controls for all 6 commercial fruits including Orange & Papaya */
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-indigo-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-indigo-400" />
                Custom Pathogen Simulation Mode (6 Commercial Crops)
              </span>
              <span className="text-[11px] text-slate-400">Configure crop scenario</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-2">1. Select Commercial Crop</label>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(supportedCropDiseases).map((f) => (
                    <button
                      key={f}
                      onClick={() => {
                        setSelectedFruit(f);
                        setSelectedDisease(supportedCropDiseases[f][0]);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        selectedFruit === f
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-900 text-slate-300 border border-slate-800'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-2">2. Select Pathogen Condition</label>
                <div className="flex flex-wrap gap-2">
                  {(supportedCropDiseases[selectedFruit] || []).map((d) => (
                    <button
                      key={d}
                      onClick={() => setSelectedDisease(d)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        selectedDisease === d
                          ? 'bg-emerald-500/20 border border-emerald-500 text-emerald-400'
                          : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      {d.replace(/_/g, ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-2">
                  3. Calibrated Severity Level: <strong className="text-amber-400">{manualSeverity}%</strong>
                </label>
                <input
                  type="range"
                  min="0"
                  max="60"
                  step="1"
                  value={manualSeverity}
                  onChange={(e) => setManualSeverity(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                  <span>Healthy (0%)</span>
                  <span>Moderate (20%)</span>
                  <span>Severe (50%+)</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3">
          <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
          <p className="text-xs text-slate-400">Fetching live Open-Meteo telemetry & computing risk models...</p>
        </div>
      ) : error ? (
        <div className="glass-panel rounded-3xl p-8 border border-rose-500/30 bg-rose-500/10 text-center space-y-3">
          <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
          <h3 className="text-base font-bold text-white">Weather Telemetry Offline</h3>
          <p className="text-xs text-slate-400">{error}</p>
          <button
            onClick={fetchForecast}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs inline-flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Retry Connection
          </button>
        </div>
      ) : (
        <>
          {/* SECTION 1: TREATMENT WINDOW & EPIDEMIOLOGICAL OUTCOME BANNER */}
          <div className={`glass-panel rounded-3xl p-6 sm:p-8 border bg-gradient-to-r ${outcomeStyle.bannerBg} shadow-2xl relative overflow-hidden`}>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-4 max-w-3xl">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold border ${outcomeStyle.badgeBg}`}>
                    {outcomeStyle.icon}
                    <span>TREATMENT RECOMMENDATION: {risk.treatment_window}</span>
                  </div>

                  <span className="text-xs text-slate-400 font-mono bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <strong className="text-white">{weather.location_name || selectedCity}</strong>
                  </span>

                  <span className="text-xs text-slate-400 font-mono bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
                    Risk Category: <strong className={outcomeStyle.accentColor}>{risk.overall_risk_category}</strong>
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
                    {risk.treatment_window}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {risk.treatment_window_explanation}
                  </p>
                </div>

                {/* Ideal Treatment Day Callout Box */}
                {idealDay?.has_ideal_day && (
                  <div className="p-4 rounded-2xl bg-slate-950/90 border border-emerald-500/40 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-emerald-400 uppercase font-extrabold tracking-wider block">
                        Optimal Agricultural Intervention Timing
                      </span>
                      <p className="text-xs text-slate-200">
                        Target <strong className="text-white font-extrabold">{idealDay.ideal_day_name} (Day {idealDay.day_number})</strong> for fungicide/biocontrol spraying before moisture and spore dispersal thresholds escalate.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Live Microclimate Current Stats Card */}
              <div className="p-5 rounded-3xl bg-slate-950/90 border border-slate-800 space-y-3 min-w-[260px]">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Thermometer className="w-4 h-4 text-emerald-400" /> Live Microclimate
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono">Open-Meteo</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Temperature</span>
                    <span className="text-sm font-extrabold text-white">{weather.temperature ?? 24}°C</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Humidity</span>
                    <span className="text-sm font-extrabold text-blue-400">{weather.humidity ?? 65}%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Precipitation</span>
                    <span className="text-sm font-extrabold text-indigo-400">{weather.precipitation ?? 0.0} mm</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Wind Speed</span>
                    <span className="text-sm font-extrabold text-slate-300">{weather.wind_speed ?? 12} km/h</span>
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 text-center pt-1 font-mono">
                  Pathogen: {risk.pathogen_name || 'Fungal pathogen'}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: EXPANDED AGRICULTURAL TREATMENT & SPRAY ADVISORY */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-xl font-extrabold text-white flex items-center gap-2.5">
                  <Sprout className="w-5 h-5 text-emerald-400" />
                  Comprehensive Agricultural Treatment & Spray Protocols
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Field-ready agronomic interventions customized for {risk.fruit} • {risk.disease}
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-xl self-start sm:self-auto">
                Severity: {risk.measured_severity_pct}%
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Card 1: Immediate Field Emergency Action */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-950/25 to-slate-900/90 border border-rose-500/30 space-y-2.5">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                  <ShieldAlert className="w-4 h-4" />
                  <span>1. Immediate Field Action</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {treatment.immediate_action || 'Prune out visibly infected twigs and mummified fruits from trees to reduce primary inoculum load.'}
                </p>
              </div>

              {/* Card 2: Targeted Chemical Fungicide / Bactericide */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/25 to-slate-900/90 border border-emerald-500/30 space-y-2.5">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <FlaskConical className="w-4 h-4" />
                  <span>2. Chemical Spray Protocol</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {treatment.chemical_control || 'Apply certified systemic fungicide (Difenoconazole @ 0.5 ml/L or Captan 50% WP @ 2.5g/L) in rotation with Mancozeb.'}
                </p>
              </div>

              {/* Card 3: Organic & Bio-Control Solution */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-lime-950/25 to-slate-900/90 border border-lime-500/30 space-y-2.5">
                <div className="flex items-center gap-2 text-lime-400 font-bold text-sm">
                  <Leaf className="w-4 h-4" />
                  <span>3. Organic & Bio-Control</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {treatment.organic_biocontrol || 'Foliar spray of Trichoderma harzianum @ 5g/L or cold-pressed Neem Oil 10,000 ppm @ 3.0 ml/L with liquid spreader.'}
                </p>
              </div>

              {/* Card 4: Cultural & Orchard Sanitation */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-950/25 to-slate-900/90 border border-blue-500/30 space-y-2.5">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                  <Layers className="w-4 h-4" />
                  <span>4. Cultural & Sanitation Practices</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {treatment.cultural_practices || 'Maintain open canopy pruning to accelerate leaf drying and minimize overhead irrigation splash.'}
                </p>
              </div>

              {/* Card 5: Weather-Timed Spray Application Window */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/25 to-slate-900/90 border border-indigo-500/30 space-y-2.5">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
                  <Clock className="w-4 h-4" />
                  <span>5. Spray Timing & Weather Safety</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {treatment.spray_timing_guide || 'Spray early morning (6-9 AM) or late evening when wind speed is under 10 km/h and temperatures are moderate.'}
                </p>
              </div>

              {/* Card 6: Dosage, PPE & Safety Precautions */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/25 to-slate-900/90 border border-amber-500/30 space-y-2.5">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" />
                  <span>6. Dosage & Pre-Harvest Safety</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {treatment.safety_dosage_warning || 'Wear protective PPE, mask, and goggles. Ensure minimum 14-day Pre-Harvest Interval (PHI) before fruit picking.'}
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 3: 7-DAY ESTIMATED ENVIRONMENTAL RISK FORECAST CARDS */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  Estimated 7-Day Environmental Risk Index (0–100)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Microclimate pathogen growth favorability scores derived from ambient temperature, humidity, and rainfall
                </p>
              </div>
              <span className="text-xs text-slate-400 font-mono bg-slate-950 px-3 py-1 rounded-xl border border-slate-800 self-start sm:self-auto">
                Crop: <strong className="text-white">{risk.fruit} • {risk.disease}</strong>
              </span>
            </div>

            {/* Daily Risk Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {dailyForecast.map((df) => {
                const isHigh = df.risk_category === 'High Risk';
                const isMod = df.risk_category === 'Moderate Risk';
                return (
                  <div
                    key={df.day_number}
                    className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between space-y-2 ${
                      isHigh
                        ? 'bg-rose-950/20 border-rose-500/40 text-white'
                        : isMod
                        ? 'bg-amber-950/20 border-amber-500/40 text-white'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-white">{df.day_name}</span>
                        <span className="text-[10px] text-slate-500 font-mono">D{df.day_number}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono block">{df.temp}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">Risk Score:</span>
                        <span className={`font-mono font-extrabold ${isHigh ? 'text-rose-400' : isMod ? 'text-amber-400' : 'text-emerald-400'}`}>
                          {df.environmental_risk_score}
                        </span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ${
                            isHigh ? 'bg-rose-500' : isMod ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${Math.min(100, df.environmental_risk_score)}%` }}
                        />
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold text-center px-2 py-0.5 rounded-lg border ${
                      isHigh
                        ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                        : isMod
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    }`}>
                      {df.risk_category}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 4: EXPLAINABLE RISK FACTORS BREAKDOWN */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Explainable Epidemiological Risk Factors (5-Factor Breakdown)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Parameters driving the current agricultural risk level and treatment recommendations
                </p>
              </div>
              <span className="text-xs text-emerald-400 font-bold">Transparent Analytics</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {explainableFactors.map((fact, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2 hover:border-slate-700 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{fact.factor}</span>
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold border ${
                      fact.status === 'High'
                        ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                        : fact.status === 'Moderate'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    }`}>
                      {fact.status} Risk
                    </span>
                  </div>

                  <div className="text-xs font-mono text-emerald-400 bg-slate-950 px-2.5 py-1.5 rounded-xl border border-slate-800/80">
                    {fact.measured_value}
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {fact.impact}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 5: DAY-BY-DAY METEOROLOGICAL SCHEDULE TABLE */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                Detailed 7-Day Meteorological & Pathogen Growth Schedule
              </h3>
              <span className="text-xs text-slate-400 font-mono">{weather.location_name || selectedCity}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400 uppercase font-semibold">
                    <th className="py-3 px-4">Day & Date</th>
                    <th className="py-3 px-4">Sky Condition</th>
                    <th className="py-3 px-4">Temperature</th>
                    <th className="py-3 px-4">Rel. Humidity</th>
                    <th className="py-3 px-4">Precipitation</th>
                    <th className="py-3 px-4">Environmental Risk</th>
                    <th className="py-3 px-4">Microclimate Drivers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
                  {daily.map((day) => {
                    const isHigh = day.favorability === 'High Risk';
                    const isMod = day.favorability === 'Moderate Risk';
                    return (
                      <tr key={day.date} className="hover:bg-slate-900/50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">
                          {day.day_name} 
                          <span className="text-[10px] text-slate-500 font-mono block">{day.date}</span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">{day.weather_desc}</td>
                        <td className="py-3.5 px-4 font-mono whitespace-nowrap">{day.temp_min}°C – {day.temp_max}°C</td>
                        <td className="py-3.5 px-4 font-mono whitespace-nowrap">{day.humidity}%</td>
                        <td className="py-3.5 px-4 font-mono whitespace-nowrap">{day.precipitation} mm ({day.rain_probability}%)</td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                            isHigh 
                              ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' 
                              : isMod 
                              ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          }`}>
                            {day.favorability}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[11px] text-slate-400 max-w-md">
                          {day.reasons ? day.reasons.join(' ') : 'Standard meteorological baseline.'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
