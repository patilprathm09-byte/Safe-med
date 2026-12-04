import React from 'react';

export default function Navbar({ view, setView, user, handleLogout }) {
  const handleNavClick = (targetView) => {
    if (!user && (targetView === 'dashboard' || targetView === 'scanner' || targetView === 'library' || targetView === 'account')) {
      setView("auth");
    } else {
      setView(targetView);
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-slate-950/75 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView("landing")}>
        <span className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-teal-400 font-display">
          🧬 SAFE-MED
        </span>
        <span className="hidden sm:inline bg-blue-500/10 border border-blue-500/25 text-blue-400 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">
          v1.0
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <span onClick={() => setView("landing")} className={`hover:text-blue-400 transition cursor-pointer ${view === 'landing' ? 'text-blue-400' : 'text-slate-300'}`}>Product Overview</span>
        <span onClick={() => handleNavClick("dashboard")} className={`hover:text-blue-400 transition cursor-pointer ${view === 'dashboard' ? 'text-blue-400' : 'text-slate-300'}`}>Dashboard</span>
        {user && (
          <>
            <span onClick={() => handleNavClick("scanner")} className={`hover:text-blue-400 transition cursor-pointer flex items-center gap-1.5 ${view === 'scanner' ? 'text-blue-400' : 'text-slate-300'}`}>
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
              Interactive Scan
            </span>
            <span onClick={() => handleNavClick("library")} className={`hover:text-blue-400 transition cursor-pointer ${view === 'library' ? 'text-blue-400' : 'text-slate-300'}`}>Medicine Library</span>
          </>
        )}
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-sm font-semibold text-white">{user.fullName}</span>
              <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">{user.plan} account</span>
            </div>
            <div className="relative group cursor-pointer" onClick={() => setView("account")}>
              <img src={user.avatarUrl} alt="Avatar" className="w-10 h-10 rounded-full border border-blue-500/30 bg-slate-800" />
            </div>
            <button onClick={handleLogout} className="text-xs border border-white/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 px-3 py-1.5 rounded-lg transition">
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button onClick={() => setView("auth")} className="text-sm font-medium text-slate-300 hover:text-white transition">
              Sign In
            </button>
            <button onClick={() => setView("auth")} className="text-sm font-bold bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-2 rounded-xl hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 transition">
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
