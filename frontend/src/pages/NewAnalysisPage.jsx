import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  UploadCloud, 
  Image as ImageIcon, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Sparkles, 
  X,
  ShieldAlert
} from 'lucide-react';

export default function NewAnalysisPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState(null);
  const [invalidFruitError, setInvalidFruitError] = useState(null);

  const analysisSteps = [
    { title: "Image uploaded", desc: "Verifying format & dimensions" },
    { title: "Checking whether image is a fruit", desc: "Gatekeeper binary neural network" },
    { title: "Identifying fruit", desc: "Classifying across 6 crop species" },
    { title: "Detecting disease", desc: "High-precision pathology classification" },
    { title: "Estimating severity", desc: "Quantifying infection score & threat tier" },
    { title: "Preparing recommendation", desc: "Generating agronomic recovery advisory" }
  ];

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (PNG, JPG, JPEG, BMP).');
      return;
    }
    setError(null);
    setInvalidFruitError(null);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setError(null);
    setInvalidFruitError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const startAnalysis = async () => {
    if (!selectedFile) return;

    setAnalyzing(true);
    setError(null);
    setInvalidFruitError(null);
    setCurrentStep(0);

    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < 4) return prev + 1;
        return prev;
      });
    }, 450);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const res = await api.post('/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      clearInterval(stepInterval);
      setCurrentStep(5);

      if (res.data.status === 'invalid_fruit') {
        setInvalidFruitError(res.data.message);
        setAnalyzing(false);
      } else {
        setTimeout(() => {
          navigate(`/result/${res.data.analysis_id}`, { state: { resultData: res.data } });
        }, 800);
      }
    } catch (err) {
      clearInterval(stepInterval);
      setAnalyzing(false);
      setError(err.response?.data?.detail || 'Failed to process fruit diagnosis. Please try again.');
    }
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Deep Learning Diagnostics</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          New Fruit Health Analysis
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
          Upload a high-resolution photo of an apple, guava, mango, orange, papaya, or pomegranate to diagnose disease and calculate severity.
        </p>
      </div>

      {invalidFruitError && (
        <div className="glass-panel rounded-3xl p-6 border border-amber-500/40 bg-amber-500/10 flex flex-col sm:flex-row items-center gap-4 text-amber-200">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center flex-shrink-0 text-amber-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h4 className="font-bold text-white text-base">Invalid Fruit Image Detected</h4>
            <p className="text-xs text-amber-300/90 mt-1 leading-relaxed">{invalidFruitError}</p>
          </div>
          <button
            onClick={handleClear}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex-shrink-0"
          >
            Upload Different Photo
          </button>
        </div>
      )}

      {error && (
        <div className="glass-panel rounded-2xl p-4 border border-rose-500/40 bg-rose-500/10 flex items-center gap-3 text-rose-300 text-xs">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative">
        {!previewUrl ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-3xl p-10 sm:p-16 text-center cursor-pointer transition-all duration-300 bg-slate-900/30 hover:bg-slate-900/60 group"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => handleFileSelect(e.target.files?.[0])}
              accept="image/png, image/jpeg, image/jpg, image/bmp, image/webp"
              className="hidden"
            />

            <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400 mb-6 group-hover:scale-110 transition-transform shadow-xl shadow-emerald-500/10 text-3xl">
              📷
            </div>

            <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
              Upload Fruit Image
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Drag & drop your image here, or{' '}
              <span className="text-emerald-400 font-semibold underline underline-offset-4">browse files</span>
            </p>

            <div className="mt-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] font-medium text-slate-400">
              JPG • JPEG • PNG • BMP
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/90 aspect-square flex items-center justify-center group">
                <img
                  src={previewUrl}
                  alt="Fruit Preview"
                  className="w-full h-full object-cover"
                />
                {!analyzing && (
                  <button
                    onClick={handleClear}
                    title="Remove image"
                    className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/80 hover:bg-rose-600 text-white border border-slate-700 transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                {analyzing && (
                  <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4">
                    <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin mb-3" />
                    <p className="text-xs font-bold text-white uppercase tracking-wider">Processing Neural Model</p>
                    <p className="text-[11px] text-emerald-400 mt-1">Please do not close this window</p>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="mb-2">
                  <h3 className="text-base font-bold text-white">Diagnostics Pipeline</h3>
                  <p className="text-xs text-slate-400">Sequential neural network evaluation stages</p>
                </div>

                <div className="space-y-3">
                  {analysisSteps.map((step, idx) => {
                    const isDone = analyzing ? idx < currentStep : false;
                    const isCurrent = analyzing ? idx === currentStep : false;

                    return (
                      <div
                        key={step.title}
                        className={`flex items-start gap-3.5 p-3 rounded-xl border transition-all ${
                          isDone
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                            : isCurrent
                            ? 'bg-lime-500/10 border-lime-500/40 text-white animate-pulse'
                            : 'bg-slate-900/40 border-slate-800/60 text-slate-500'
                        }`}
                      >
                        <div className="mt-0.5">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : isCurrent ? (
                            <div className="w-4 h-4 rounded-full border-2 border-lime-400 border-t-transparent animate-spin" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-slate-700" />
                          )}
                        </div>
                        <div>
                          <div className={`text-xs font-bold ${isDone ? 'text-emerald-400' : isCurrent ? 'text-lime-300' : 'text-slate-400'}`}>
                            {isDone ? `✓ ${step.title}` : isCurrent ? `● ${step.title}` : `○ ${step.title}`}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {step.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!analyzing && (
                  <div className="pt-4 flex items-center gap-3">
                    <button
                      onClick={startAnalysis}
                      className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-lime-400 hover:from-emerald-400 hover:to-lime-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5"
                    >
                      <Search className="w-4 h-4" />
                      <span>Analyze Image 🔍</span>
                    </button>

                    <button
                      onClick={handleClear}
                      className="px-4 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 transition-colors"
                    >
                      Reset
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
