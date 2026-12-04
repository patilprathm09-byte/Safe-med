import React, { useState } from 'react';
import { PRESETS } from '../lib/drugDatabase';

export default function Library() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPresets = PRESETS.filter(p => {
    const query = searchQuery.toLowerCase();
    return p.name.toLowerCase().includes(query) || 
           p.brand.toLowerCase().includes(query) || 
           p.generic.toLowerCase().includes(query) ||
           p.active_ingredients.some(i => i.toLowerCase().includes(query));
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 text-left animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <span className="text-xs font-extrabold text-teal-400 tracking-wider uppercase block mb-1">DRUG DIRECTORY</span>
          <h2 className="text-3xl font-extrabold text-white font-display">Clinical Medicine Library</h2>
          <p className="text-sm text-slate-400 mt-1">Search active generic monographs, FDA warnings, and active substance formulations.</p>
        </div>
        
        <div className="w-full md:w-80 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search generic or brand names..."
            className="w-full bg-slate-900 border border-slate-700/80 rounded-2xl pl-10 pr-4 py-3.5 text-xs focus:outline-none focus:border-blue-500 text-white transition"
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPresets.map(p => (
          <div key={p.id} className="bg-slate-900 p-6 rounded-3xl border border-white/5 flex flex-col justify-between hover:border-blue-500/30 hover:scale-[1.01] transition duration-300 relative group animate-fade-in">
            <div className="absolute top-4 right-4 bg-slate-950 border border-white/5 text-slate-400 text-[9px] font-bold px-2 py-0.5 rounded-full font-display">
              {p.dosage_form}
            </div>
            
            <div>
              <div className="mb-4 text-left">
                <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${p.type === 'Rx' ? 'bg-blue-500/10 text-blue-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                  {p.type === 'Rx' ? 'Prescription (Rx)' : 'Over-the-Counter (OTC)'}
                </span>
                <h3 className="text-xl font-bold text-white font-display mt-2">{p.name}</h3>
                <span className="text-xs text-slate-500 font-medium italic block mt-0.5">{p.brand} ({p.dosage})</span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-6 text-left">
                {p.info}
              </p>

              <div className="border-t border-white/5 pt-4 mb-4 text-left">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Active Ingredients</span>
                <div className="flex flex-wrap gap-1.5">
                  {p.active_ingredients.map((ing, idx) => (
                    <span key={idx} className="bg-slate-955 border border-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-md font-medium capitalize">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 text-left">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1 font-display">Manufacturer Registry</span>
              <span className="text-[11px] text-slate-350 font-semibold">{p.manufacturer}</span>
            </div>
          </div>
        ))}
        
        {filteredPresets.length === 0 && (
          <div className="col-span-full text-center py-16">
            <span className="text-3xl block mb-2">🔎</span>
            <p className="text-sm text-slate-500">No generic or brand drug profiles matching "{searchQuery}" found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
