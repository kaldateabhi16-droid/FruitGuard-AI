import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import StatCard from '../components/StatCard';
import WeatherWidget from '../components/WeatherWidget';
import { SeverityBadge, FruitBadge } from '../components/StatusBadge';
import { 
  PlusCircle, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Gauge, 
  ArrowUpRight, 
  Sparkles,
  Layers
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/dashboard');
        setData(res.data);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
          <p className="text-xs text-slate-400 font-medium">Loading orchard telemetry...</p>
        </div>
      </div>
    );
  }

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];
  const SEVERITY_COLORS = {
    'Healthy': '#10b981',
    'Mild': '#84cc16',
    'Moderate': '#f59e0b',
    'Severe': '#ef4444'
  };

  const hasAnalyses = data && data.total_analyses > 0;

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 bg-gradient-to-r from-emerald-950/40 via-slate-900/80 to-slate-950">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Diagnostic & Weather Risk Engine Active</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            Welcome back, {user?.name || data?.user_name} 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Here is your live orchard health overview and disease monitoring telemetry.
          </p>
        </div>

        <Link
          to="/analyze"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-lime-400 hover:from-emerald-400 hover:to-lime-300 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
        >
          <PlusCircle className="w-5 h-5" />
          <span>+ New Analysis</span>
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Analyses"
          value={data?.total_analyses || 0}
          subtitle="Scanned samples to date"
          icon={Activity}
          color="blue"
        />
        <StatCard
          title="Healthy Fruits"
          value={data?.healthy_fruits || 0}
          subtitle="Pristine condition"
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          title="Diseased Fruits"
          value={data?.diseased_fruits || 0}
          subtitle="Pathogens identified"
          icon={AlertTriangle}
          color="rose"
        />
        <StatCard
          title="Average Severity"
          value={`${data?.average_severity || 0}%`}
          subtitle="Mean infection index"
          icon={Gauge}
          color="amber"
        />
      </div>

      {/* Live Microclimate Weather Widget */}
      <WeatherWidget />

      {hasAnalyses ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-panel rounded-3xl p-6 border border-slate-800/80">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  Scanned Fruit Distribution
                </h3>
                <span className="text-xs text-slate-400">By Crop Type</span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.fruit_distribution}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      innerRadius={45}
                      paddingAngle={4}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {data.fruit_distribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 border border-slate-800/80">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-amber-400" />
                  Severity Distribution
                </h3>
                <span className="text-xs text-slate-400">Threat Tiers</span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.severity_distribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {data.severity_distribution.map((entry, index) => (
                        <Cell
                          key={`sev-${index}`}
                          fill={SEVERITY_COLORS[entry.name] || '#10b981'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 border border-slate-800/80">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Recent Analyses</h3>
                <p className="text-xs text-slate-400">Latest samples evaluated by the deep learning pipeline</p>
              </div>
              <Link
                to="/history"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span>View Full History</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.recent_analyses.map((item) => (
                <Link
                  key={item.id}
                  to={`/result/${item.id}`}
                  className="glass-panel rounded-2xl p-4 border border-slate-800 hover:border-emerald-500/40 bg-slate-900/60 glass-card-hover block group"
                >
                  <div className="flex items-start gap-3.5">
                    <img
                      src={`http://localhost:8000${item.image_url}`}
                      alt={item.fruit}
                      className="w-16 h-16 rounded-xl object-cover border border-slate-800 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <FruitBadge fruit={item.fruit} />
                        <SeverityBadge level={item.severity} />
                      </div>
                      <h4 className="text-sm font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
                        {item.disease}
                      </h4>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                        <span>{item.confidence}% Conf.</span>
                        <span>{new Date(item.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center border border-slate-800 max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center mb-4 text-3xl">
            🍃
          </div>
          <h3 className="text-xl font-bold text-white">No Fruit Diagnoses Yet</h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto mt-2 leading-relaxed">
            You haven't analyzed any fruit photos yet. Upload your first sample image to run the AI disease classifier and receive custom treatment recommendations.
          </p>
          <Link
            to="/analyze"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Start Your First Analysis</span>
          </Link>
        </div>
      )}
    </div>
  );
}
