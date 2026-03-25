import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, MapPin, Activity, Bell, X } from 'lucide-react';

export const mockAlerts = [
  { id: 1, type: 'Earthquake', location: 'Tokyo, Japan', severity: 'High', time: '2 mins ago', color: 'text-red-500' },
  { id: 2, type: 'Flood Warning', location: 'Kerala, India', severity: 'Medium', time: '15 mins ago', color: 'text-orange-500' },
  { id: 3, type: 'Wildfire', location: 'California, USA', severity: 'Critical', time: '1 hr ago', color: 'text-rose-600' },
];

export default function LiveMap() {
  const [alerts, setAlerts] = useState(mockAlerts);

  return (
    <div className="relative h-screen w-full bg-slate-900 overflow-hidden pt-20">
      {/* Map Placeholder Container */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-luminosity">
        {/* Simple iframe for openstreetmap to look like a real map */}
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(80%) contrast(120%)' }}
          src="https://www.openstreetmap.org/export/embed.html?bbox=-140,-50,140,70&layer=mapnik"
          allowFullScreen
          title="Live Global Map"
        ></iframe>
      </div>

      {/* Floating Status Indicator */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="absolute top-24 left-6 md:left-12 z-20 flex items-center gap-3 bg-slate-900/80 backdrop-blur-xl border border-slate-700 p-3 pr-5 rounded-full shadow-2xl"
      >
        <div className="relative flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.8)]"></span>
        </div>
        <span className="text-white font-bold tracking-wider text-sm">LIVE SATELLITE FEED</span>
      </motion.div>

      {/* Floating Alerts Panel */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-44 left-6 md:left-12 w-full max-w-sm z-20 flex flex-col gap-4 pointer-events-none"
      >
        <div className="flex items-center gap-2 mb-2 pointer-events-auto">
          <Activity className="text-brand-400 w-5 h-5" />
          <h2 className="text-white font-semibold flex-1">Active Alerts</h2>
          <span className="bg-red-500/20 text-red-400 text-xs px-2 py-0.5 rounded-full border border-red-500/30">
            {alerts.length} New
          </span>
        </div>

        <AnimatePresence>
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ x: -20, opacity: 0, scale: 0.95 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: -50, opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-4 rounded-2xl shadow-xl hover:bg-slate-800/80 transition-colors pointer-events-auto cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 to-orange-500"></div>
              
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className={`w-5 h-5 ${alert.color}`} />
                  <span className="font-bold text-slate-100">{alert.type}</span>
                </div>
                <button
                  onClick={() => setAlerts(alerts.filter(a => a.id !== alert.id))}
                  className="text-slate-500 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                <MapPin className="w-4 h-4" />
                <span>{alert.location}</span>
              </div>
              
              <div className="flex justify-between items-center text-xs">
                <span className={`px-2 py-1 rounded-md bg-slate-800 border font-semibold ${
                  alert.severity === 'Critical' ? 'border-red-500/30 text-red-400' :
                  alert.severity === 'High' ? 'border-orange-500/30 text-orange-400' :
                  'border-yellow-500/30 text-yellow-400'
                }`}>
                  {alert.severity}
                </span>
                <span className="text-slate-500 flex items-center gap-1">
                  <Bell className="w-3 h-3" /> {alert.time}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Decorative Overlay Gradients */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_40px_rgba(2,6,23,1)] z-10" />
    </div>
  );
}
