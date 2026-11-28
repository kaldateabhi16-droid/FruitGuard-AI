import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { SeverityBadge, FruitBadge } from '../components/StatusBadge';
import { 
  Search, 
  Filter, 
  Trash2, 
  ExternalLink, 
  Download, 
  PlusCircle, 
  Layers, 
  Calendar,
  AlertCircle
} from 'lucide-react';

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFruit, setSelectedFruit] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedFruit !== 'all') params.fruit = selectedFruit;
      if (selectedSeverity !== 'all') params.severity = selectedSeverity;

      const res = await api.get('/analyses', { params });
      setAnalyses(res.data);
    } catch (err) {
      console.error('Failed to fetch history:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [selectedFruit, selectedSeverity]);

  const handleDelete = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this analysis record?')) return;

    try {
      await api.delete(`/analyses/${id}`);
      setAnalyses(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      alert('Failed to delete analysis record.');
    }
  };

  const handleDownloadPdf = async (id, fruit, e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await api.get(`/analyses/${id}/report`, { responseType: 'blob' });
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `FruitGuard_Report_${fruit}_${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Failed to generate PDF report.');
    }
  };

  const filteredAnalyses = analyses.filter(item => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.fruit.toLowerCase().includes(q) ||
      item.disease.toLowerCase().includes(q) ||
      item.severity.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 bg-gradient-to-r from-emerald-950/30 via-slate-900/80 to-slate-950">
        <div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            Analysis History
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Complete archive of your fruit pathology evaluations and diagnostic records
          </p>
        </div>

        <Link
          to="/analyze"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex-shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ New Analysis</span>
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-800 flex flex-col md:flex-row items-center gap-4">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by fruit, disease, or severity..."
            className="w-full bg-slate-900/90 border border-slate-800 focus:border-emerald-500 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
          />
        </div>

        {/* Fruit Filter */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={selectedFruit}
            onChange={(e) => setSelectedFruit(e.target.value)}
            className="bg-slate-900/90 border border-slate-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none transition-all"
          >
            <option value="all">All Fruits</option>
            <option value="Apple">🍎 Apple</option>
            <option value="Guava">🍈 Guava</option>
            <option value="Mango">🥭 Mango</option>
            <option value="Orange">🍊 Orange</option>
            <option value="Papaya">🫐 Papaya</option>
            <option value="Pomegranate">🔴 Pomegranate</option>
          </select>

          {/* Severity Filter */}
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="bg-slate-900/90 border border-slate-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none transition-all"
          >
            <option value="all">All Severities</option>
            <option value="Healthy">Healthy</option>
            <option value="Mild">Mild</option>
            <option value="Moderate">Moderate</option>
            <option value="Severe">Severe</option>
          </select>
        </div>
      </div>

      {/* Content Grid / List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
            <p className="text-xs text-slate-400">Loading history records...</p>
          </div>
        </div>
      ) : filteredAnalyses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAnalyses.map((item) => (
            <Link
              key={item.id}
              to={`/result/${item.id}`}
              className="glass-panel rounded-3xl p-5 border border-slate-800 hover:border-emerald-500/40 bg-slate-900/60 glass-card-hover block group relative"
            >
              <div className="flex items-start gap-4">
                <img
                  src={`http://localhost:8000${item.image_url}`}
                  alt={item.fruit}
                  className="w-20 h-20 rounded-2xl object-cover border border-slate-800 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <FruitBadge fruit={item.fruit} />
                    <SeverityBadge level={item.severity} />
                  </div>
                  <h3 className="text-base font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
                    {item.disease}
                  </h3>
                  <div className="text-xs text-slate-400 mt-1">
                    Confidence: <strong className="text-white">{item.confidence}%</strong>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(item.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-semibold flex items-center gap-1 group-hover:underline">
                  <span>View Details</span>
                  <ExternalLink className="w-3 h-3" />
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => handleDownloadPdf(item.id, item.fruit, e)}
                    title="Download PDF"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => handleDelete(item.id, e)}
                    title="Delete record"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center border border-slate-800 max-w-xl mx-auto">
          <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No Matching Analyses Found</h3>
          <p className="text-xs text-slate-400 mt-1">
            Try adjusting your search query or filter settings.
          </p>
        </div>
      )}
    </div>
  );
}
