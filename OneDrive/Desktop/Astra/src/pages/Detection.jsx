import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2, ShieldCheck, AlertOctagon, CheckCircle2, ChevronRight, FileSearch } from 'lucide-react';

export default function Detection() {
  const [inputText, setInputText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setAnalyzing(true);
    setResult(null);

    // Simulate AI analysis delay
    setTimeout(() => {
      setAnalyzing(false);
      // Fake detection logic based on keyword length to vary results
      const isFake = inputText.length % 2 === 0;
      setResult({
        status: isFake ? 'warning' : 'verified',
        confidence: isFake ? '43%' : '98%',
        message: isFake
          ? 'Potentially Misleading or Unverified'
          : 'Highly Credible / Verified Sources Found',
        details: isFake
          ? 'Keywords suggest sensationalism. No immediate cross-references found in trusted news APIs.'
          : 'Content matches ongoing events reported by Reuters, BBC, and local authorities.',
        icon: isFake ? AlertOctagon : ShieldCheck,
        color: isFake ? 'text-orange-500' : 'text-brand-400',
        bg: isFake ? 'bg-orange-500/10 border-orange-500/30' : 'bg-brand-500/10 border-brand-500/30',
      });
    }, 2500);
  };

  return (
    <div className="min-h-screen pt-32 pb-16 px-6 lg:px-12 bg-slate-950 flex flex-col items-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[30vh] bg-purple-900/10 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl text-center mb-12 z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-semibold mb-6">
          <FileSearch className="w-4 h-4" /> AI-Powered Verification
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-4 tracking-tight">
          Social Media Noise Detection
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Paste tweets, posts, or messages about disasters to instantly analyze their credibility against global news and satellite data.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        onSubmit={handleAnalyze}
        className="w-full max-w-3xl z-10 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 pointer-events-none" />
        
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste social media post here... (e.g., 'Massive earthquake just hit downtown! Buildings collapsing everywhere!')"
          className="w-full bg-slate-950/50 text-slate-100 placeholder-slate-500 border border-slate-700 rounded-2xl p-6 h-48 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none resize-none text-lg leading-relaxed relative z-10"
        />

        <div className="mt-6 flex justify-end">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={analyzing || !inputText.trim()}
            type="submit"
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-purple-500/20 transition-all z-10 relative overflow-hidden group"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Analyzing...
              </>
            ) : (
              <>
                Analyze Content
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
            
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
          </motion.button>
        </div>
      </motion.form>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 0.8 }}
            className={`w-full max-w-3xl mt-12 z-10 border rounded-3xl p-8 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center gap-8 ${result.bg}`}
          >
            <div className={`p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-inner flex-shrink-0 flex items-center justify-center w-24 h-24 ${result.color}`}>
              <result.icon className="w-12 h-12" />
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <h3 className={`text-2xl font-bold tracking-tight ${result.color}`}>
                  {result.message}
                </h3>
                {result.status === 'verified' && <CheckCircle2 className="w-6 h-6 text-brand-400" />}
              </div>
              
              <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-slate-400 mb-4 font-semibold uppercase tracking-wider">
                <span className="bg-slate-900 px-3 py-1 rounded-full border border-slate-700">AI Confidence: {result.confidence}</span>
                <span className="bg-slate-900 px-3 py-1 rounded-full border border-slate-700 flex items-center gap-1"><Search className="w-3 h-3"/> Web Scan Complete</span>
              </div>
              
              <p className="text-slate-300 leading-relaxed text-lg border-l-2 border-slate-700 pl-4 py-1 italic">
                "{result.details}"
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
