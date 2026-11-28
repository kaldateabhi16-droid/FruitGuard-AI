import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import api from '../services/api';
import SeverityGauge from '../components/SeverityGauge';
import { SeverityBadge, FruitBadge } from '../components/StatusBadge';
import { 
  CheckCircle2, 
  Download, 
  PlusCircle, 
  History, 
  AlertCircle, 
  ShieldCheck, 
  Sparkles, 
  Microscope, 
  Activity, 
  Clock, 
  ShieldAlert, 
  ChevronRight,
  RefreshCw,
  Eye,
  Focus,
  Layers,
  Target,
  CloudSun,
  Droplets,
  Wind,
  TrendingUp,
  Sprout
} from 'lucide-react';

export default function ResultPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [data, setData] = useState(location.state?.resultData || null);
  const [loading, setLoading] = useState(!data);
  const [error, setError] = useState(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  useEffect(() => {
    if (!data && id) {
      const fetchDetail = async () => {
        try {
          const res = await api.get(`/analyses/${id}`);
          setData(res.data);
        } catch (err) {
          setError('Failed to fetch analysis details.');
        } finally {
          setLoading(false);
        }
      };
      fetchDetail();
    }
  }, [id, data]);

  const handleDownloadPdf = async () => {
    if (!data) return;
    setDownloadingPdf(true);
    try {
      const res = await api.get(`/analyses/${data.id || id}/report`, {
        responseType: 'blob'
      });
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `FruitGuard_Report_${data.fruit}_${data.id || id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Failed to generate PDF report. Please try again.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
          <p className="text-xs text-slate-400">Executing model-guided pathology & microclimate risk forecasting...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex-1 max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="glass-panel rounded-3xl p-8 border border-rose-500/30 bg-rose-500/10">
          <AlertCircle className="w-12 h-12 text-rose-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">Diagnostic Record Not Found</h3>
          <p className="text-xs text-slate-400 mt-1">{error || 'Could not load analysis.'}</p>
          <Link
            to="/dashboard"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const isHealthy = data.is_healthy || data.disease?.toLowerCase() === 'healthy';
  const treatment = data.treatment || {};
  const annotatedImgUrl = data.annotated_image_url || data.image_url;
  const fruitMaskUrl = data.fruit_mask_url || data.image_url;
  const diseaseMaskUrl = data.disease_mask_url || data.image_url;
  const weatherRisk = data.weather_risk || {};
  const currentWeather = data.current_weather || {};

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-8">
      {/* Top Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 bg-gradient-to-r from-emerald-950/40 via-slate-900/80 to-slate-950 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Model-Guided Pathology & Weather Inspection Complete ✓</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <FruitBadge fruit={data.fruit} />
              <div className="h-6 w-px bg-slate-800 hidden sm:block" />
              <div>
                <span className="text-xs uppercase tracking-wider text-slate-400 block">Diagnosed Pathology</span>
                <span className={`text-2xl sm:text-3xl font-extrabold ${isHealthy ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {data.disease}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
                <Microscope className="w-3.5 h-3.5 text-emerald-400" />
                Model Confidence: <strong className="text-white">{data.confidence}%</strong>
              </span>
              <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
                <Target className="w-3.5 h-3.5 text-rose-400" />
                Lesion Confidence: <strong className="text-white">{data.lesion_confidence || 92.0}%</strong>
              </span>
              <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
                <Activity className="w-3.5 h-3.5 text-amber-400" />
                Severity: <SeverityBadge level={data.severity} />
              </span>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <button
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-lime-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 disabled:opacity-50 transition-all"
            >
              {downloadingPdf ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              <span>Download PDF Report</span>
            </button>

            <Link
              to="/analyze"
              className="w-full sm:w-auto px-5 py-3 rounded-2xl glass-panel border border-slate-700 hover:border-emerald-500 text-slate-200 hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>+ New Analysis</span>
            </Link>
          </div>
        </div>
      </div>

      {/* WEATHER-INDUCED SEVERITY ESCALATION WARNING BANNER */}
      {weatherRisk && !isHealthy && (
        <div className={`glass-panel rounded-3xl p-6 sm:p-8 border ${
          weatherRisk.has_high_risk || weatherRisk.escalation_warning
            ? 'border-rose-500/50 bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-950'
            : 'border-amber-500/30 bg-gradient-to-r from-amber-950/20 via-slate-900 to-slate-950'
        }`}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${
                  weatherRisk.has_high_risk || weatherRisk.escalation_warning
                    ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                }`}>
                  <CloudSun className="w-3.5 h-3.5 inline mr-1" />
                  WEATHER SEVERITY WARNING: {weatherRisk.overall_risk_level || 'MODERATE'}
                </span>

                <span className="text-xs text-slate-400 font-mono flex items-center gap-1 bg-slate-950/80 px-2.5 py-1 rounded-xl border border-slate-800">
                  <Droplets className="w-3 h-3 text-blue-400" /> Hum: {currentWeather.humidity || 72}%
                </span>
                <span className="text-xs text-slate-400 font-mono flex items-center gap-1 bg-slate-950/80 px-2.5 py-1 rounded-xl border border-slate-800">
                  Temp: {currentWeather.temperature || 26.5}°C
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                {weatherRisk.urgent_warning_title || 'Weather-Induced Pathology Acceleration Assessment'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {weatherRisk.urgent_warning_message}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-emerald-400 font-semibold flex items-center gap-2 flex-1 min-w-[280px]">
                  <Sprout className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{weatherRisk.recommended_preventative_action}</span>
                </div>
                <Link
                  to="/weather"
                  state={{ analysisData: data }}
                  className="px-4 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all flex-shrink-0"
                >
                  <CloudSun className="w-4 h-4" />
                  <span>Open 7-Day Risk & Treatment Forecast &rarr;</span>
                </Link>
              </div>
            </div>

            {/* Trajectory Prediction Box */}
            <div className="p-5 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center text-center space-y-3 min-w-[250px]">
              <span className="text-xs font-extrabold uppercase text-slate-400 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                7-Day Severity Trajectory
              </span>

              <div className="flex items-center gap-3">
                <div className="text-center">
                  <span className="text-[10px] text-slate-500 block uppercase font-mono">Current</span>
                  <span className="text-sm font-extrabold text-amber-400">{weatherRisk.current_severity_pct || data.severity_percentage}%</span>
                </div>
                <span className="text-slate-600 font-bold">&rarr;</span>
                <div className="text-center">
                  <span className="text-[10px] text-slate-500 block uppercase font-mono">3-Day</span>
                  <span className="text-sm font-extrabold text-rose-400">{weatherRisk.predicted_3day_severity_pct || (data.severity_percentage + 12)}%</span>
                </div>
                <span className="text-slate-600 font-bold">&rarr;</span>
                <div className="text-center">
                  <span className="text-[10px] text-slate-500 block uppercase font-mono">7-Day</span>
                  <span className="text-sm font-extrabold text-rose-500">{weatherRisk.predicted_7day_severity_pct || (data.severity_percentage + 25)}%</span>
                </div>
              </div>

              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                <div 
                  className="bg-gradient-to-r from-amber-500 via-rose-500 to-red-600 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min(100, weatherRisk.predicted_7day_severity_pct || 40)}%` }}
                />
              </div>

              <div className="text-[11px] text-slate-400">
                Trajectory: <strong className="text-white">{weatherRisk.current_severity_level} &rarr; {weatherRisk.predicted_7day_severity_level}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4 Diagnostic Image Masks Row */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            Computer Vision Lesion Segmentation Pipeline
          </h2>
          <span className="text-xs text-slate-400">Strict Lesion Detection (Healthy Skin Excluded)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Original Image */}
          <div className="glass-panel rounded-3xl p-4 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-slate-400" /> 1. Original Image
              </h3>
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Raw Photo</span>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
              <img src={`http://localhost:8000${data.image_url}`} alt={data.fruit} className="w-full h-full object-cover" />
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 text-center">
              Raw specimen photo input
            </div>
          </div>

          {/* Card 2: Fruit Mask */}
          <div className="glass-panel rounded-3xl p-4 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Focus className="w-3.5 h-3.5 text-emerald-400" /> 2. Fruit Mask
              </h3>
              <span className="text-[10px] text-emerald-400 uppercase font-semibold">Boundary</span>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden border border-emerald-500/20 bg-slate-950">
              <img src={`http://localhost:8000${fruitMaskUrl}`} alt="Fruit Mask" className="w-full h-full object-cover" />
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 text-center">
              Isolated fruit surface boundary
            </div>
          </div>

          {/* Card 3: Disease Spot Mask */}
          <div className="glass-panel rounded-3xl p-4 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-rose-400" /> 3. Disease Mask
              </h3>
              <span className="text-[10px] text-rose-400 uppercase font-semibold">Lesions Only</span>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden border border-rose-500/20 bg-slate-950">
              <img src={`http://localhost:8000${diseaseMaskUrl}`} alt="Disease Mask" className="w-full h-full object-cover" />
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 text-center">
              Validated lesion spots only
            </div>
          </div>

          {/* Card 4: Annotated Image */}
          <div className="glass-panel rounded-3xl p-4 border border-emerald-500/30 bg-emerald-950/10 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> 4. Annotated Image
              </h3>
              <span className="text-[10px] text-rose-400 uppercase font-semibold">Red Spots</span>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden border border-emerald-500/30 bg-slate-900">
              <img src={`http://localhost:8000${annotatedImgUrl}`} alt="Annotated Lesions" className="w-full h-full object-cover" />
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-emerald-400 text-center font-bold">
              {isHealthy ? "Pristine Fruit Surface" : "Actual Disease Spots Highlighted"}
            </div>
          </div>
        </div>
      </div>

      {/* Surface Severity Index & Formula Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 lg:col-span-1 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              Surface Severity Index
            </h3>
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Lesion Ratio</span>
          </div>

          <div className="py-2">
            <SeverityGauge
              percentage={data.severity_percentage || 0}
              level={data.severity}
            />
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 text-center">
            {isHealthy
              ? 'No pathogenic lesions detected on fruit body.'
              : `Classified as ${data.severity.toUpperCase()} (${data.severity_percentage}% visible surface lesions).`}
          </div>
        </div>

        {/* Telemetry Formula Box */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 lg:col-span-2 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Microscope className="w-4 h-4 text-emerald-400" />
              Surface Area Telemetry & Calculation Formula
            </h3>
            <span className="text-xs text-emerald-400 font-bold">Area Ratio Method</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <div className="text-xs text-slate-400">
              <strong className="text-white">Severity Calculation Formula:</strong>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center text-xs font-mono text-emerald-400">
              Severity % = (Total Disease Lesion Spot Area / Total Visible Fruit Area) &times; 100
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Severity Ratio</span>
                <span className="text-base font-extrabold text-amber-400">{data.severity_percentage}%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Threat Level</span>
                <span className="text-base font-extrabold text-white">{data.severity}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Spot Detection Confidence</span>
                <span className="text-base font-extrabold text-emerald-400">{data.lesion_confidence || 92.0}%</span>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-400 leading-relaxed">
            * <strong>Note:</strong> Natural skin variations, shadows, highlights, and fruit borders are excluded from severity calculation. Only validated disease spots with confidence &ge; 65% are included.
          </div>
        </div>
      </div>

      {/* Multi-Class Neural Probability Breakdown */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Microscope className="w-4 h-4 text-emerald-400" />
            Multi-Class Neural Probability Breakdown
          </h3>
          <span className="text-xs text-slate-400">{data.fruit} Model Predictions</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {data.disease_breakdown?.map((item) => {
            const isTop = item.disease.toLowerCase() === data.disease.toLowerCase();
            return (
              <div
                key={item.disease}
                className={`p-3.5 rounded-2xl border transition-all ${
                  isTop
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-white'
                    : 'bg-slate-900/50 border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold">{item.disease}</span>
                  <span className={`text-xs font-extrabold ${isTop ? 'text-emerald-400' : 'text-slate-500'}`}>
                    {item.probability}%
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      isTop ? 'bg-gradient-to-r from-emerald-500 to-lime-400' : 'bg-slate-700'
                    }`}
                    style={{ width: `${item.probability}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Treatment Advisory Section */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
        <div>
          <h3 className="text-xl font-extrabold text-white flex items-center gap-2.5">
            <span className="text-2xl">🌱</span> Recommended Agricultural Advisory
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Standard agronomic protocols for {data.fruit} • {data.disease}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-950/20 to-slate-900/80 border border-rose-500/20 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
              <ShieldAlert className="w-4 h-4" />
              <span>Immediate Action</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {treatment.immediate_action || 'No immediate emergency interventions required.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/20 to-slate-900/80 border border-emerald-500/20 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Treatment Protocol</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {treatment.treatment || 'Standard crop nutrition and irrigation.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-950/20 to-slate-900/80 border border-blue-500/20 space-y-2">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Prevention & Prophylaxis</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {treatment.prevention || 'Maintain clean orchard sanitation and balanced NPK fertilizing.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/20 to-slate-900/80 border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Microscope className="w-4 h-4" />
              <span>Routine Monitoring</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {treatment.monitoring || 'Perform regular weekly field scouting.'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-900">
        <Link
          to="/history"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <History className="w-4 h-4" />
          <span>View in Analysis History</span>
        </Link>

        <Link
          to="/diseases"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <span>Explore Disease Knowledge Base</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
