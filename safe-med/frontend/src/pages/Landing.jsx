import React from 'react';

export default function Landing({ setView, user, handleUpgrade }) {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full filter blur-[120px] -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full filter blur-[100px] -z-10"></div>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs px-4 py-2 rounded-full font-semibold mb-6">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
          SaaS Drug Safety Platform
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none text-white font-display mb-6">
          Know Before <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-teal-400 text-glow">
            You Swallow
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          Scan medicine pill bottles with your camera. Our clinical-grade OCR and AI parses active ingredients to flag drug interaction risks before they become emergency room statistics.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button onClick={() => setView(user ? "dashboard" : "auth")} className="w-full sm:w-auto text-lg font-bold bg-gradient-to-r from-blue-500 via-indigo-600 to-blue-700 text-white px-8 py-4 rounded-2xl hover:shadow-2xl hover:shadow-blue-500/30 transition transform hover:-translate-y-0.5 active:scale-95">
            {user ? "Go to your Dashboard \u2192" : "Scan Your Bottles Now"}
          </button>
          <a href="#pricing" className="w-full sm:w-auto text-lg font-bold border border-white/10 hover:border-white/20 hover:bg-white/5 text-white px-8 py-4 rounded-2xl transition">
            View Pricing Tiers
          </a>
        </div>

        {/* Showcase */}
        <div className="mt-16 border border-white/10 p-3 rounded-3xl bg-slate-950/60 max-w-4xl mx-auto relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-3xl filter blur-xl opacity-50 group-hover:opacity-100 transition duration-700"></div>
          <div className="relative bg-slate-900/90 border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-left">
              <span className="text-[10px] font-extrabold text-blue-400 tracking-wider uppercase block mb-1">Interactive Showcase</span>
              <h3 className="text-xl md:text-2xl font-bold text-white font-display mb-3">Instant Label Parsing</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                High-accuracy optical character recognition extracts generic names, active ingredients, dosage strengths, and warning slips from curved pharmaceutical labels in real-time.
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <span className="text-green-400">✔</span> WebRTC Live Camera Support
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <span className="text-green-400">✔</span> Clinical Database Cross-References
                </div>
              </div>
            </div>
            
            <div className="flex-1 bg-slate-950 border border-white/10 rounded-2xl p-6 w-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
              <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
                <span className="text-xs font-bold text-slate-400">DRUG SCAN MONITOR</span>
                <span className="bg-red-500/15 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-500/20 animate-pulse">MODERATE RISK</span>
              </div>
              <div className="flex flex-col gap-3 text-left">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Drug A: Lisinopril</span>
                  <span className="text-sm text-white font-semibold">10mg Tablet (Rx)</span>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Drug B: Ibuprofen</span>
                  <span className="text-sm text-white font-semibold">400mg Capsule (OTC)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20 border-t border-white/5">
        <div className="text-center mb-16">
          <span className="text-xs font-extrabold text-indigo-400 tracking-widest uppercase block mb-2">SAAS SUBSCRIPTIONS</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-display">Simple, Transparent Pricing</h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto mt-3">
            Choose a plan designed to safeguard your family or integrate clinical checks into medical facility operations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {/* Free Tier */}
          <div className="bg-slate-900 border border-white/5 p-8 rounded-3xl flex flex-col justify-between hover:border-slate-800 transition">
            <div>
              <h3 className="text-xl font-bold text-white font-display mb-2">Free Sandbox</h3>
              <p className="text-xs text-slate-400 mb-6">Test drive label-scanning capabilities.</p>
              <span className="text-4xl font-black text-white">$0</span>
              <span className="text-slate-500 text-xs font-medium"> / month</span>
              <ul className="mt-8 flex flex-col gap-4 text-xs text-slate-300">
                <li className="flex items-center gap-2">✔ 5 Scans per Month</li>
                <li className="flex items-center gap-2">✔ Basic Interaction Checker</li>
                <li className="flex items-center gap-2 text-slate-500">✘ PDF Printable Reports</li>
                <li className="flex items-center gap-2 text-slate-500">✘ Priority Support Access</li>
              </ul>
            </div>
            <button onClick={() => handleUpgrade("free")} className="mt-8 w-full border border-white/10 hover:bg-white/5 py-3 rounded-xl font-bold text-xs text-white transition">
              {user && user.plan === "free" ? "Active Plan" : "Choose Sandbox"}
            </button>
          </div>

          {/* Pro Tier */}
          <div className="bg-slate-900 border border-blue-500/30 p-8 rounded-3xl flex flex-col justify-between relative shadow-2xl shadow-blue-500/5">
            <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-blue-500 border border-blue-400 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-widest shadow-lg shadow-blue-500/25">
              POPULAR CHOICE
            </div>
            <div>
              <h3 className="text-xl font-bold text-white font-display mb-2">SafeMed Pro</h3>
              <p className="text-xs text-slate-400 mb-6">Ideal for active patients and caregivers.</p>
              <span className="text-4xl font-black text-white">$9.99</span>
              <span className="text-slate-500 text-xs font-medium"> / month</span>
              <ul className="mt-8 flex flex-col gap-4 text-xs text-slate-300">
                <li className="flex items-center gap-2">✔ 100 Scans per Month</li>
                <li className="flex items-center gap-2">✔ Dynamic PDF Printable Reports</li>
                <li className="flex items-center gap-2">✔ High-Accuracy AI OCR Parsing</li>
                <li className="flex items-center gap-2">✔ Email Alerts & Care Reports</li>
              </ul>
            </div>
            <button onClick={() => handleUpgrade("pro")} className="mt-8 w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/20 py-3 rounded-xl font-bold text-xs text-white transition">
              {user && user.plan === "pro" ? "Active Plan" : "Upgrade to Pro"}
            </button>
          </div>

          {/* Enterprise Tier */}
          <div className="bg-slate-900 border border-white/5 p-8 rounded-3xl flex flex-col justify-between hover:border-slate-800 transition">
            <div>
              <h3 className="text-xl font-bold text-white font-display mb-2">Enterprise</h3>
              <p className="text-xs text-slate-400 mb-6">Designed for clinical practitioners & care homes.</p>
              <span className="text-4xl font-black text-white">$49.99</span>
              <span className="text-slate-500 text-xs font-medium"> / month</span>
              <ul className="mt-8 flex flex-col gap-4 text-xs text-slate-300">
                <li className="flex items-center gap-2">✔ Unlimited Label Scans</li>
                <li className="flex items-center gap-2">✔ Priority Clinical Pharmacologist AI</li>
                <li className="flex items-center gap-2">✔ Webhook Integrations & API Keys</li>
                <li className="flex items-center gap-2">✔ Dedicated Account Representative</li>
              </ul>
            </div>
            <button onClick={() => handleUpgrade("enterprise")} className="mt-8 w-full border border-white/10 hover:bg-white/5 py-3 rounded-xl font-bold text-xs text-white transition">
              {user && user.plan === "enterprise" ? "Active Plan" : "Inquire Enterprise"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
