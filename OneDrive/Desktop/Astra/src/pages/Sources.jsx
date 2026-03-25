import React from 'react';
import { motion } from 'framer-motion';
import { Database, Satellite, CloudHail, MessageCircle, ExternalLink, Cpu } from 'lucide-react';

const sources = [
  {
    id: 1,
    name: 'X (Twitter) Firehose API',
    description: 'Real-time social media event stream processing and natural language analysis for early warning detection.',
    icon: MessageCircle,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
    border: 'border-sky-500/30',
    status: 'Operational',
  },
  {
    id: 2,
    name: 'Global Weather API',
    description: 'Hyper-local meteorological data, extreme weather alerts, and predictive modeling for climate-related disasters.',
    icon: CloudHail,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    status: 'Operational',
  },
  {
    id: 3,
    name: 'Sentinel-2 Satellite Feed',
    description: 'High-resolution multispectral imagery for environmental monitoring and post-disaster damage assessment.',
    icon: Satellite,
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
    border: 'border-brand-500/30',
    status: 'Degraded',
  },
  {
    id: 4,
    name: 'Astra AI Core Engine',
    description: 'Proprietary neural network for cross-referencing multi-source data to eliminate noise and verify crisis events.',
    icon: Cpu,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    status: 'Operational',
  },
];

export default function Sources() {
  return (
    <div className="min-h-screen pt-32 pb-16 px-6 lg:px-12 bg-slate-950 flex flex-col items-center">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-900/10 blur-[150px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl text-center mb-16 z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-semibold mb-6 uppercase tracking-wider">
          <Database className="w-4 h-4" /> System Architecture
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-slate-400 mb-6 tracking-tight">
          Data Integration Partners
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Astra relies on a robust network of APIs and satellite datastreams. We continuously sync with these providers to ensure accuracy and low latency during critical events.
        </p>
      </motion.div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 z-10">
        {sources.map((source, index) => (
          <motion.div
            key={source.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={`group bg-slate-900/40 backdrop-blur-xl border ${source.border} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden flex flex-col h-full`}
          >
            <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-3xl ${source.bg} opacity-50 group-hover:opacity-100 transition-opacity`} />
            
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${source.bg} border ${source.border}`}>
                <source.icon className={`w-7 h-7 ${source.color}`} />
              </div>
              
              <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 border ${
                source.status === 'Operational' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
              }`}>
                <span className={`w-2 h-2 rounded-full ${source.status === 'Operational' ? 'bg-emerald-500 animate-pulse' : 'bg-yellow-500'}`} />
                {source.status}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-indigo-300 transition-colors">
              {source.name}
            </h3>
            
            <p className="text-slate-400 mb-8 leading-relaxed font-medium flex-1">
              {source.description}
            </p>

            <div className="mt-auto pt-6 border-t border-slate-800/60">
              <button className={`flex items-center gap-2 text-sm font-semibold uppercase tracking-wider ${source.color} hover:opacity-80 transition-opacity`}>
                View Documentation <ExternalLink className="w-4 h-4 ml-1" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
