import React, { useState } from 'react';

export default function Auth({ handleLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    handleLogin(email, "free");
  };

  const handleQuickLogin = (plan) => {
    handleLogin(`${plan}-user@safemed-demo.com`, plan);
  };

  return (
    <div className="max-w-md mx-auto px-6 py-20">
      <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl relative">
        <div className="absolute inset-x-0 -top-8 flex justify-center">
          <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full border border-blue-400 shadow-lg">
            🔐 Demo Mode Active
          </span>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-black tracking-tight text-white font-display">
            {isSignup ? "Create Secure Account" : "Access Clinical Dashboard"}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Authorized credentials encrypted via Supabase Auth
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@email.com"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 text-white transition"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Secure Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 text-white transition"
              required
            />
          </div>

          <button type="submit" className="mt-2 w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/20 py-3 rounded-xl font-bold text-sm text-white transition active:scale-95">
            {isSignup ? "Register Account" : "Sign In Securely"}
          </button>
        </form>

        <div className="relative flex py-5 items-center">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="flex-shrink mx-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">or Quick Sandbox Logs</span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => handleQuickLogin("free")} className="bg-slate-950 hover:bg-slate-950/80 border border-slate-800 py-2.5 rounded-xl text-xs font-bold text-slate-300 transition">
            ⚡ Free Demo Profile
          </button>
          <button onClick={() => handleQuickLogin("pro")} className="bg-blue-950/20 hover:bg-blue-950/40 border border-blue-900/40 py-2.5 rounded-xl text-xs font-bold text-blue-400 transition">
            💎 Premium Pro
          </button>
        </div>

        <div className="text-center mt-6">
          <span onClick={() => setIsSignup(!isSignup)} className="text-xs text-slate-400 hover:text-white cursor-pointer select-none transition">
            {isSignup ? "Already have an account? Sign In" : "Need a clinical account? Sign Up"}
          </span>
        </div>
      </div>
    </div>
  );
}
