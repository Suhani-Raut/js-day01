import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Globe, Newspaper, Radar, CloudLightning, ArrowRight } from 'lucide-react';
import bgVideo from "../assets/bg.mp4";

const features = [
  {
    title: 'Live Global Map',
    description: 'Monitor real-time disaster alerts worldwide using interactive satellite tools.',
    icon: Globe,
    link: '/map',
    color: 'bg-brand-500',
  },
  {
    title: 'Verified News Feed',
    description: 'Aggregated news coverage from top trusted sources covering active incidents.',
    icon: Newspaper,
    link: '/news',
    color: 'bg-blue-500',
  },
  {
    title: 'AI News Detection',
    description: 'Paste social media content to detect fake news and verify disaster context.',
    icon: Radar,
    link: '/detection',
    color: 'bg-purple-500',
  },
  {
    title: 'Weather Forecast',
    description: 'Hyper-local weather predictions and extreme condition warnings.',
    icon: CloudLightning,
    link: '/forecast',
    color: 'bg-alert',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-6 lg:px-12 flex flex-col items-center justify-center relative overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-[-20]"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-[-10]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[40vh] bg-brand-500/20 blur-[120px] rounded-full pointer-events-none z-10" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative text-center max-w-4xl mx-auto z-20 my-16">

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-block px-4 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 text-sm font-semibold mb-6 tracking-wide uppercase"
        >
          Intelligence at the Speed of Crisis
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-100 to-slate-400 leading-tight mb-8">
          Real-Time Disaster<br />Intelligence Platform
        </h1>

        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Aggregating critical data from satellites, real-time weather APIs, and social media to keep you ahead of emergencies. Monitor, analyze, and act immediately.
        </p>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
          <NavLink
            to="/map"
            className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-brand-500/20 transition-all group"
          >
            Launch Live Map
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </NavLink>
        </motion.div>
      </motion.div>

      {/* Features Grid */}
      <div className="relative z-20 w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 z-10">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
          >
            <NavLink
              to={feature.link}
              className="group block p-6 rounded-3xl bg-slate-900/40 border border-slate-800/60 hover:border-slate-700/80 hover:bg-slate-800/40 backdrop-blur-xl transition-all shadow-lg hover:shadow-2xl hover:-translate-y-1 relative overflow-hidden h-full"
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg ${feature.color} bg-opacity-20 backdrop-blur-md border border-white/10`}>
                <feature.icon className={`w-7 h-7 ${feature.color.replace('bg-', 'text-')} opacity-90`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-brand-300 transition-colors">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed font-medium">{feature.description}</p>
            </NavLink>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
