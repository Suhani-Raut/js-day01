import React from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Wind, Thermometer, AlertTriangle, Droplets, Sun, CloudLightning, MapPin } from 'lucide-react';

const forecastData = {
  current: { temp: '28°C', condition: 'Heavy Thunderstorms', humidity: '85%', wind: '45 km/h', location: 'Mumbai, India' },
  alerts: [
    { title: 'Severe Thunderstorm Warning', time: 'Active until 8:00 PM', desc: 'Expect heavy rainfall and strong wind gusts.' },
    { title: 'Flash Flood Watch', time: 'Active for next 24 hrs', desc: 'Low-lying areas may experience rapid water accumulation.' },
  ],
  hourly: [
    { time: '12 PM', temp: '28°', icon: CloudLightning },
    { time: '1 PM', temp: '27°', icon: CloudRain },
    { time: '2 PM', temp: '26°', icon: CloudRain },
    { time: '3 PM', temp: '25°', icon: Droplets },
    { time: '4 PM', temp: '26°', icon: CloudLightning },
    { time: '5 PM', temp: '27°', icon: Sun },
  ]
};

export default function Forecast() {
  return (
    <div className="min-h-screen pt-32 pb-16 px-6 lg:px-12 bg-slate-950 flex justify-center">
      <div className="w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-semibold mb-4">
             <MapPin className="w-4 h-4" /> Detecting Location...
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-slate-400">
            Hyper-Local Forecast
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Weather Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-blue-950/40 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden h-full group"
          >
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full group-hover:bg-blue-400/20 transition-all duration-700" />
            <div className="flex justify-between items-start mb-12 relative z-10">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">{forecastData.current.location}</h2>
                <p className="text-blue-300 font-medium text-lg">{forecastData.current.condition}</p>
              </div>
              <CloudLightning className="w-20 h-20 text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.5)] animate-pulse" />
            </div>

            <div className="flex items-end gap-6 mb-12 relative z-10">
              <span className="text-8xl font-black text-white tracking-tighter">{forecastData.current.temp}</span>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-slate-700/50 pt-8 relative z-10">
              <div className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-slate-400 text-sm font-medium uppercase tracking-wider"><Thermometer className="w-4 h-4" /> Feels Like</span>
                <span className="text-2xl font-bold text-slate-200">32°C</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-slate-400 text-sm font-medium uppercase tracking-wider"><Droplets className="w-4 h-4" /> Humidity</span>
                <span className="text-2xl font-bold text-slate-200">{forecastData.current.humidity}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-slate-400 text-sm font-medium uppercase tracking-wider"><Wind className="w-4 h-4" /> Wind</span>
                <span className="text-2xl font-bold text-slate-200">{forecastData.current.wind}</span>
              </div>
            </div>
          </motion.div>

          {/* Alerts & Hourly */}
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-slate-900/60 backdrop-blur-xl border border-red-500/20 rounded-3xl p-6 shadow-2xl flex-1 flex flex-col"
            >
              <h3 className="text-xl font-bold text-red-400 mb-6 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 animate-pulse" /> Weather Alerts
              </h3>
              <div className="flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
                {forecastData.alerts.map((alert, i) => (
                  <div key={i} className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4">
                    <h4 className="font-bold text-red-200 mb-1">{alert.title}</h4>
                    <p className="text-red-400/80 text-xs mb-2">{alert.time}</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{alert.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-2xl"
            >
              <h3 className="text-lg text-slate-300 font-semibold mb-6 uppercase tracking-wider text-center">Hourly Forecast</h3>
              <div className="flex justify-between items-center">
                {forecastData.hourly.map((h, i) => (
                  <div key={i} className="flex flex-col items-center gap-3">
                    <span className="text-xs text-slate-400 font-medium">{h.time}</span>
                    <h.icon className="w-6 h-6 text-blue-400" />
                    <span className="font-bold text-white">{h.temp}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
