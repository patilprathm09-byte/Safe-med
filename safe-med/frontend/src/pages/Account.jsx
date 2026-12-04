import React from 'react';

export default function Account({ user, scans, handleUpgrade, settings, onUpdateSettings }) {
  const percent = Math.min(((user?.scansUsed || 0) / (user?.scansLimit || 5)) * 100, 100);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-left">
      <div className="flex justify-between items-center mb-12">
        <div>
          <span className="text-xs font-extrabold text-teal-400 tracking-wider uppercase block mb-1">USER PORTAL</span>
          <h2 className="text-3xl font-extrabold text-white font-display">Account Management</h2>
        </div>
        <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-widest">
          {user?.plan} plan active
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 flex flex-col gap-6">
          {/* Profile Card */}
          <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 flex items-center gap-6">
            <img src={user?.avatarUrl} alt="Avatar" className="w-16 h-16 rounded-full border border-blue-500/20 bg-slate-800" />
            <div>
              <h3 className="text-xl font-bold text-white font-display">{user?.fullName}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{user?.email}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">Stripe Customer: {user?.stripeCustomerId}</p>
            </div>
          </div>

          {/* Detailed usage limits bar */}
          <div className="bg-slate-900 p-6 rounded-3xl border border-white/5">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Billing Cycle Quotas</span>
              <span className="text-xs text-slate-500">Resets monthly</span>
            </div>
            <div className="flex justify-between items-end mb-2">
              <span className="text-2xl font-black text-white">{user?.scansUsed} <span className="text-sm font-medium text-slate-500">scans consumed</span></span>
              <span className="text-xs font-medium text-slate-400">Limit: {user?.scansLimit === 99999 ? 'Unlimited' : user?.scansLimit}</span>
            </div>
            <div className="w-full h-3 bg-slate-950 border border-slate-800 rounded-full overflow-hidden">
              <div style={{ width: `${percent}%` }} className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full"></div>
            </div>
          </div>

          {/* SaaS Settings & Customization Panel */}
          <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 text-left">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4 font-display">SaaS Settings & Customization</span>
            <div className="flex flex-col gap-4">
              {/* Dark Mode */}
              <div className="flex justify-between items-center bg-slate-950 p-3.5 rounded-xl border border-white/5 animate-fade-in">
                <div>
                  <span className="text-xs font-bold text-white block">Medical Dark Mode</span>
                  <span className="text-[10px] text-slate-500">Enable high-contrast night theme</span>
                </div>
                <button
                  onClick={() => onUpdateSettings(prev => ({ ...prev, darkMode: !prev.darkMode }))}
                  className={`w-12 h-6 rounded-full p-1 transition duration-300 focus:outline-none flex ${settings?.darkMode ? 'bg-blue-600 justify-end' : 'bg-slate-700 justify-start'}`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-md"></span>
                </button>
              </div>

              {/* Sound Alerts */}
              <div className="flex justify-between items-center bg-slate-950 p-3.5 rounded-xl border border-white/5">
                <div>
                  <span className="text-xs font-bold text-white block">Auditory Warning Sounds</span>
                  <span className="text-[10px] text-slate-500">Play audio alerts on high risk flags</span>
                </div>
                <button
                  onClick={() => onUpdateSettings(prev => ({ ...prev, soundAlerts: !prev.soundAlerts }))}
                  className={`w-12 h-6 rounded-full p-1 transition duration-300 focus:outline-none flex ${settings?.soundAlerts ? 'bg-blue-600 justify-end' : 'bg-slate-700 justify-start'}`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-md"></span>
                </button>
              </div>

              {/* Email Digests */}
              <div className="flex justify-between items-center bg-slate-950 p-3.5 rounded-xl border border-white/5">
                <div>
                  <span className="text-xs font-bold text-white block">HIPAA Email Digests</span>
                  <span className="text-[10px] text-slate-500">Secure scans reports summaries</span>
                </div>
                <button
                  onClick={() => onUpdateSettings(prev => ({ ...prev, emailSummaries: !prev.emailSummaries }))}
                  className={`w-12 h-6 rounded-full p-1 transition duration-300 focus:outline-none flex ${settings?.emailSummaries ? 'bg-blue-600 justify-end' : 'bg-slate-700 justify-start'}`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-md"></span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Subscription Plan Picker inside account portal */}
        <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Subscription Tiers</span>
            <div className="flex flex-col gap-3">
              <div onClick={() => handleUpgrade("free")} className={`p-3.5 rounded-xl cursor-pointer border text-left transition ${user?.plan === 'free' ? 'bg-blue-950/20 border-blue-500/40 text-blue-300' : 'bg-slate-950 border-white/5 text-slate-400 hover:border-slate-800'}`}>
                <span className="text-xs font-bold block">Free Sandbox</span>
                <span className="text-[10px] text-slate-500">5 checks / month</span>
              </div>
              
              <div onClick={() => handleUpgrade("pro")} className={`p-3.5 rounded-xl cursor-pointer border text-left transition ${user?.plan === 'pro' ? 'bg-blue-950/20 border-blue-500/40 text-blue-300' : 'bg-slate-950 border-white/5 text-slate-400 hover:border-slate-800'}`}>
                <span className="text-xs font-bold block">Pro Subscription</span>
                <span className="text-[10px] text-slate-500">100 checks ($9.99/mo)</span>
              </div>

              <div onClick={() => handleUpgrade("enterprise")} className={`p-3.5 rounded-xl cursor-pointer border text-left transition ${user?.plan === 'enterprise' ? 'bg-blue-950/20 border-blue-500/40 text-blue-300' : 'bg-slate-950 border-white/5 text-slate-400 hover:border-slate-800'}`}>
                <span className="text-xs font-bold block">Enterprise License</span>
                <span className="text-[10px] text-slate-500">Unlimited ($49.99/mo)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
