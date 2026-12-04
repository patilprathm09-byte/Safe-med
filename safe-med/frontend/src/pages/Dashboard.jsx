import React from 'react';

// Severity configurations
const SEVERITY_BADGES = {
  safe: 'bg-green-500/20 text-green-300 border border-green-500/30',
  mild: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
  moderate: 'bg-orange-500/20 text-orange-300 border border-orange-500/30',
  severe: 'bg-red-500/20 text-red-300 border border-red-500/30',
  contraindicated: 'bg-red-900/40 text-red-100 border border-red-700/50 animate-pulse'
};

export default function Dashboard({ user, scans, loadHistoryScan, setView }) {
  const scansUsed = user ? user.scansUsed : 0;
  const scansLimit = user ? user.scansLimit : 5;
  const percent = Math.min((scansUsed / scansLimit) * 100, 100);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="text-left">
          <span className="text-xs font-extrabold text-blue-400 tracking-wider uppercase block mb-1">CLINICAL HUB</span>
          <h2 className="text-3xl font-extrabold text-white font-display">Welcome Back, {user?.fullName}!</h2>
          <p className="text-sm text-slate-400 mt-1">Review active scans, download reports, or initiate a new bottle scan.</p>
        </div>
        <button onClick={() => setView("scanner")} className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/20 text-white font-bold text-sm px-6 py-3.5 rounded-2xl flex items-center gap-2 active:scale-95 transition">
          ➕ Scan Pill Bottles
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {/* Limit Meter */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 md:col-span-2 text-left">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Scan Allocation</span>
            <span className="bg-teal-500/10 text-teal-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-teal-500/20 uppercase tracking-widest">{user?.plan} plan</span>
          </div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-3xl font-black text-white">{scansUsed} <span className="text-slate-500 text-sm font-medium">/ {scansLimit === 99999 ? 'Unlimited' : scansLimit} monthly scans</span></span>
            <span className="text-xs font-bold text-slate-400">{Math.round(percent)}% usage</span>
          </div>
          <div className="w-full h-3 bg-slate-950 border border-slate-800 rounded-full overflow-hidden">
            <div style={{ width: `${percent}%` }} className="h-full bg-gradient-to-r from-blue-400 to-teal-400 rounded-full transition-all duration-500"></div>
          </div>
          {user?.plan === "free" && (
            <p className="text-xs text-slate-500 mt-3">
              You are approaching your threshold. Consider upgrading to avoid scanning locks.
            </p>
          )}
        </div>

        {/* Metrics Grid */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 flex flex-col justify-between text-left">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Diagnostics</span>
          <div className="my-3 flex justify-between items-center">
            <span className="text-slate-400 text-sm">Interaction History</span>
            <span className="text-2xl font-black text-white">{scans.length} checks</span>
          </div>
          <div className="border-t border-slate-800/80 pt-3 flex justify-between items-center">
            <span className="text-slate-400 text-sm">High Risks Flagged</span>
            <span className="text-lg font-bold text-red-500">
              {scans.filter(s => s.severity === 'severe' || s.severity === 'contraindicated').length} flags
            </span>
          </div>
        </div>
      </div>

      {/* SVG Analytics Charts Visuals */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        
        {/* SVG Bar Chart: Scans Severity Frequencies */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 text-left">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4 font-display">Severity Outbreak Analytics</span>
          
          <div className="relative h-48 flex items-end justify-between gap-2 px-4 pb-6 pt-4 bg-slate-950/60 border border-white/5 rounded-xl overflow-hidden">
            {/* Safe Bar */}
            <div className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <div className="text-[10px] font-bold text-green-400">
                {scans.filter(s => s.severity === 'safe').length}
              </div>
              <div 
                style={{ height: `${Math.max((scans.filter(s => s.severity === 'safe').length / Math.max(scans.length, 1)) * 100, 10)}%` }} 
                className="w-full bg-gradient-to-t from-green-600 to-green-400 rounded-t-md hover:scale-105 transition-all duration-500 shadow-lg shadow-green-500/10"
              ></div>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-display">Safe</span>
            </div>

            {/* Mild Bar */}
            <div className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <div className="text-[10px] font-bold text-amber-400">
                {scans.filter(s => s.severity === 'mild').length}
              </div>
              <div 
                style={{ height: `${Math.max((scans.filter(s => s.severity === 'mild').length / Math.max(scans.length, 1)) * 100, 10)}%` }} 
                className="w-full bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-md hover:scale-105 transition-all duration-500 shadow-lg shadow-amber-500/10"
              ></div>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-display">Mild</span>
            </div>

            {/* Moderate Bar */}
            <div className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <div className="text-[10px] font-bold text-orange-400">
                {scans.filter(s => s.severity === 'moderate').length}
              </div>
              <div 
                style={{ height: `${Math.max((scans.filter(s => s.severity === 'moderate').length / Math.max(scans.length, 1)) * 100, 10)}%` }} 
                className="w-full bg-gradient-to-t from-orange-600 to-orange-400 rounded-t-md hover:scale-105 transition-all duration-500 shadow-lg shadow-orange-500/10"
              ></div>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-display">Mod</span>
            </div>

            {/* Severe Bar */}
            <div className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <div className="text-[10px] font-bold text-red-400">
                {scans.filter(s => s.severity === 'severe').length}
              </div>
              <div 
                style={{ height: `${Math.max((scans.filter(s => s.severity === 'severe').length / Math.max(scans.length, 1)) * 100, 10)}%` }} 
                className="w-full bg-gradient-to-t from-red-600 to-red-400 rounded-t-md hover:scale-105 transition-all duration-500 shadow-lg shadow-red-500/10"
              ></div>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-display">Sev</span>
            </div>

            {/* Contraindicated Bar */}
            <div className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <div className="text-[10px] font-bold text-red-600">
                {scans.filter(s => s.severity === 'contraindicated').length}
              </div>
              <div 
                style={{ height: `${Math.max((scans.filter(s => s.severity === 'contraindicated').length / Math.max(scans.length, 1)) * 100, 10)}%` }} 
                className="w-full bg-gradient-to-t from-red-900 to-red-600 rounded-t-md hover:scale-105 transition-all duration-500 shadow-lg shadow-red-700/25 animate-pulse"
              ></div>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-display">Contra</span>
            </div>
          </div>
        </div>

        {/* SVG Line Graph: Scan Activity History over Last 7 Days */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/5 text-left">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4 font-display">7-Day Scanning Frequency Trends</span>
          
          <div className="bg-slate-950/60 border border-white/5 rounded-xl p-4 h-48 relative flex items-center justify-center">
            {/* High fidelity SVG line chart */}
            <svg className="w-full h-full overflow-visible" viewBox="0 0 300 100">
              <defs>
                <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* Grid Lines */}
              <line x1="0" y1="20" x2="300" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="0" y1="80" x2="300" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              
              {/* Curved Wave Line */}
              <path 
                d="M 10 75 Q 50 25 100 65 T 200 15 T 290 40" 
                fill="none" 
                stroke="#3b82f6" 
                strokeWidth="3.5" 
                strokeLinecap="round"
                className="drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]"
              />
              
              {/* Filled Glow Gradient */}
              <path 
                d="M 10 75 Q 50 25 100 65 T 200 15 T 290 40 L 290 100 L 10 100 Z" 
                fill="url(#chart-glow)" 
              />

              {/* Pulsing Highlight Dot */}
              <circle cx="200" cy="15" r="4.5" fill="#10b981" className="animate-ping" />
              <circle cx="200" cy="15" r="3" fill="#10b981" />
              
              {/* Axis indicators */}
              <text x="10" y="98" fill="rgba(255,255,255,0.3)" fontSize="7" fontWeight="bold">Mon</text>
              <text x="100" y="98" fill="rgba(255,255,255,0.3)" fontSize="7" fontWeight="bold">Wed</text>
              <text x="200" y="98" fill="rgba(255,255,255,0.3)" fontSize="7" fontWeight="bold">Fri</text>
              <text x="280" y="98" fill="rgba(255,255,255,0.3)" fontSize="7" fontWeight="bold">Sun</text>
            </svg>
          </div>
        </div>
        
      </div>

      {/* Historical List */}
      <div className="bg-slate-900 rounded-3xl border border-white/5 overflow-hidden">
        <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center">
          <h3 className="font-bold text-white font-display">Diagnostic Scan Archive</h3>
          <span className="text-xs text-slate-500">Records secured under health-privacy guidelines</span>
        </div>
        
        {scans.length === 0 ? (
          <div className="text-center py-16 px-6">
            <p className="text-sm text-slate-500">No drug-interaction scans logged yet.</p>
            <button onClick={() => setView("scanner")} className="mt-4 text-xs font-bold text-blue-400 hover:text-blue-300">
              Run your first test now &rarr;
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-slate-950/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Medication Pair Checked</th>
                  <th className="px-6 py-4">Clinical Severity Alert</th>
                  <th className="px-6 py-4 hidden md:table-cell">Diagnostic Snippet</th>
                  <th className="px-6 py-4">Scan Date</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {scans.map(s => {
                  const badgeClass = SEVERITY_BADGES[s.severity] || SEVERITY_BADGES.safe;
                  return (
                    <tr key={s.id} className="hover:bg-white/[0.02] transition">
                      <td className="px-6 py-4 font-semibold text-white">
                        {s.drug_1_name} <span className="text-slate-500 font-normal">⟺</span> {s.drug_2_name}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${badgeClass}`}>
                          {s.severity.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-400 text-xs hidden md:table-cell max-w-xs truncate">
                        {s.ai_summary}
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-500">
                        {new Date(s.created_at).toLocaleDateString(undefined, {
                          month: 'short', day: 'numeric', year: 'numeric'
                        })}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => loadHistoryScan(s)} className="text-xs font-bold text-blue-400 hover:text-blue-300 transition">
                          Open Report &rarr;
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
