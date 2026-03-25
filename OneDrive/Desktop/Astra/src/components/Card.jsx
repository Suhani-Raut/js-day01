import React from 'react';

export default function Card({ children }) {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform">
      <h3 className="text-xl font-semibold text-slate-100">{children}</h3>
    </div>
  );
}
