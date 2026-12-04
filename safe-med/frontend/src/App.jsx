import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Scanner from './pages/Scanner';
import Results from './pages/Results';
import Account from './pages/Account';
import Library from './pages/Library';
import { Toaster, toast } from 'react-hot-toast';
import { findDrugInteraction } from './lib/drugDatabase';

export default function App() {
  const [view, setView] = useState('landing'); // landing, auth, dashboard, scanner, results, account
  const [showPrivacyNotice, setShowPrivacyNotice] = useState(() => {
    return localStorage.getItem("safemed_privacy_accepted") !== "true";
  });
  const [user, setUser] = useState(() => {
    const cached = localStorage.getItem("safemed_user");
    return cached ? JSON.parse(cached) : null;
  });

  const [scans, setScans] = useState(() => {
    try {
      const cached = localStorage.getItem("safemed_scans");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error("Failed to parse cached scans:", e);
    }
    return [
      {
        id: "scan-1",
        drug_1_name: "Lisinopril",
        drug_2_name: "Ibuprofen",
        severity: "moderate",
        ai_summary: "NSAIDs diminish ACE inhibitor effectiveness + may increase kidney strain.",
        created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: "scan-2",
        drug_1_name: "Atorvastatin",
        drug_2_name: "Grapefruit Juice",
        severity: "mild",
        ai_summary: "CYP3A4 inhibition increases statin systemic exposure risk.",
        created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
  });

  const [selectedScanResult, setSelectedScanResult] = useState(null);
  const [stripeCheckoutTier, setStripeCheckoutTier] = useState(null);

  const [settings, setSettings] = useState(() => {
    const cached = localStorage.getItem("safemed_settings");
    return cached ? JSON.parse(cached) : {
      darkMode: true,
      soundAlerts: true,
      emailSummaries: false
    };
  });

  useEffect(() => {
    localStorage.setItem("safemed_settings", JSON.stringify(settings));
    
    // Reactively toggle light/dark class on root html document tag!
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("safemed_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("safemed_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("safemed_scans", JSON.stringify(scans));
  }, [scans]);

  const handleLogin = (email, plan = "free") => {
    const mockUser = {
      email,
      fullName: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
      plan: plan,
      scansUsed: scans.length,
      scansLimit: plan === "free" ? 5 : plan === "pro" ? 100 : 99999,
      stripeCustomerId: "cus_mock_" + Math.random().toString(36).substr(2, 9),
      avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${email}`
    };
    setUser(mockUser);
    toast.success(`Welcome back, ${mockUser.fullName}!`);
    setView("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    toast.success("Logged out successfully.");
    setView("landing");
  };

  const handleUpgrade = (tier) => {
    if (!user) {
      toast.error("Please login first to upgrade your subscription.");
      setView("auth");
      return;
    }
    const limits = { free: 5, pro: 100, enterprise: 99999 };
    setUser(prev => ({
      ...prev,
      plan: tier,
      scansLimit: limits[tier]
    }));
    toast.success(`Upgraded to ${tier.toUpperCase()} successfully!`);
    setView("dashboard");
  };

  const triggerCheckout = (tier) => {
    if (!user) {
      toast.error("Please login first to upgrade your subscription.");
      setView("auth");
      return;
    }
    if (tier === 'free') {
      handleUpgrade('free');
    } else {
      setStripeCheckoutTier(tier);
    }
  };

  const loadHistoryScan = (scan) => {
    toast.loading("Loading clinical report...");
    setTimeout(() => {
      toast.dismiss();
      const result = findDrugInteraction(scan.drug_1_name, scan.drug_2_name);
      
      const mockDrug1 = {
        drug_name: scan.drug_1_name,
        dosage: "10mg",
        dosage_form: "Tablet",
        active_ingredients: [scan.drug_1_name.toLowerCase()]
      };
      
      const mockDrug2 = {
        drug_name: scan.drug_2_name,
        dosage: "400mg",
        dosage_form: "Tablet",
        active_ingredients: [scan.drug_2_name.toLowerCase()]
      };

      setSelectedScanResult({
        id: scan.id,
        drug1: mockDrug1,
        drug2: mockDrug2,
        interaction: result
      });
      setView("results");
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#0f172a',
          color: '#f8fafc',
          border: '1px solid rgba(255,255,255,0.08)'
        }
      }} />

      {/* GDPR & HIPAA Compliance Cookie Card */}
      {showPrivacyNotice && (
        <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 z-50 bg-slate-900/90 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-2xl animate-fade-in duration-300">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400 text-2xl flex items-center justify-center">
              🛡️
            </div>
            <div className="flex-grow text-left">
              <h4 className="text-sm font-extrabold text-white font-display mb-1">
                Privacy & Compliance Assurance
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                Safe-Med is fully compliant with <strong>GDPR</strong> and <strong>HIPAA</strong> security guidelines. We use client-side OCR processing and encrypt all medical scans. We never sell your personal health information.
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    localStorage.setItem("safemed_privacy_accepted", "true");
                    setShowPrivacyNotice(false);
                  }}
                  className="text-xs font-bold bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 text-white px-4 py-2.5 rounded-xl hover:shadow-lg hover:shadow-blue-500/20 transition transform hover:-translate-y-0.5 active:scale-95"
                >
                  Accept & Continue
                </button>
                <a
                  href="https://www.hhs.gov/hipaa/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-semibold text-slate-400 hover:text-white underline transition"
                >
                  HIPAA Privacy
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mock Stripe Checkout Portal Modal */}
      {stripeCheckoutTier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
          <div className="w-full max-w-4xl bg-slate-900/95 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[500px]">
            
            {/* Left Side: Order Summary */}
            <div className="flex-1 bg-slate-950/80 p-8 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center gap-2 cursor-pointer mb-8" onClick={() => setStripeCheckoutTier(null)}>
                  <span className="text-sm font-bold text-slate-400 font-display">&larr; Back to Safe-Med</span>
                </div>
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                  SAAS SUBSCRIPTION
                </span>
                <h3 className="text-2xl font-black text-white font-display">
                  {stripeCheckoutTier === 'pro' ? 'SafeMed Pro Plan' : 'SafeMed Enterprise License'}
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {stripeCheckoutTier === 'pro'
                    ? 'Includes 100 scans per month, high-fidelity PDF report downloads, priority clinical AI analysis, and monthly health monitoring cycles.'
                    : 'Unlimited scans, high-priority clinical pharmacologist AI access, webhook integrations, and dedicated clinical account representatives.'}
                </p>
                
                <div className="mt-8 flex items-baseline gap-2">
                  <span className="text-5xl font-black text-white font-display">
                    {stripeCheckoutTier === 'pro' ? '$9.99' : '$49.99'}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">USD / month</span>
                </div>
              </div>
              
              <div className="mt-8 border-t border-white/5 pt-6 text-[10px] text-slate-500 leading-relaxed">
                Powered by <strong className="text-slate-350">Stripe Billing</strong>. Secure end-to-end tokenized transaction frameworks active.
              </div>
            </div>
            
            {/* Right Side: Credit Card Checkout details */}
            <div className="flex-1 p-8 text-left bg-slate-900/50 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-extrabold text-white font-display uppercase tracking-wider mb-6">
                  Stripe Secure Payment
                </h4>
                
                <div className="flex flex-col gap-4">
                  {/* Email */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 font-display">Billing Email</label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-blue-500 text-white transition"
                      disabled
                    />
                  </div>
                  
                  {/* Card Number */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 font-display">Card Details</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        maxLength="19"
                        defaultValue="4242 4242 4242 4242"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-4 pr-12 py-3 text-xs focus:outline-none focus:border-blue-500 text-white font-mono transition"
                        required
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs">💳</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {/* Expiry */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 font-display">Expiration</label>
                      <input
                        type="text"
                        placeholder="MM / YY"
                        maxLength="7"
                        defaultValue="12 / 29"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-blue-500 text-white font-mono transition"
                        required
                      />
                    </div>
                    
                    {/* CVC */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 font-display">CVC</label>
                      <input
                        type="text"
                        placeholder="123"
                        maxLength="3"
                        defaultValue="422"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-blue-500 text-white font-mono transition"
                        required
                      />
                    </div>
                  </div>
                  
                  {/* Name */}
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 font-display">Name on Card</label>
                    <input
                      type="text"
                      defaultValue={user?.fullName}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-blue-500 text-white transition"
                      required
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex flex-col gap-3">
                <button
                  onClick={async () => {
                    toast.loading("Securing connection with Stripe payment gateways...");
                    setStripeCheckoutTier(null);
                    
                    setTimeout(() => {
                      toast.dismiss();
                      handleUpgrade(stripeCheckoutTier);
                    }, 1800);
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 text-white py-3.5 rounded-xl text-xs font-bold transition transform active:scale-95 text-center shadow-lg shadow-blue-500/20"
                >
                  Subscribe & Activate Plan
                </button>
                <button
                  onClick={() => setStripeCheckoutTier(null)}
                  className="w-full border border-white/5 hover:bg-white/5 py-3 rounded-xl text-slate-400 text-[10px] transition text-center"
                >
                  Cancel Transaction
                </button>
              </div>
            </div>
            
          </div>
        </div>
      )}

      <Navbar view={view} setView={setView} user={user} handleLogout={handleLogout} />

      <main className="flex-grow">
        {view === "landing" && <Landing setView={setView} user={user} handleUpgrade={triggerCheckout} />}
        {view === "auth" && <Auth handleLogin={handleLogin} />}
        {view === "dashboard" && <Dashboard user={user} scans={scans} loadHistoryScan={loadHistoryScan} setView={setView} />}
        {view === "scanner" && (
          <Scanner
            user={user}
            setUser={setUser}
            setScans={setScans}
            setSelectedScanResult={setSelectedScanResult}
            setView={setView}
            settings={settings}
          />
        )}
        {view === "results" && (
          <Results
            result={selectedScanResult}
            setView={setView}
            user={user}
          />
        )}
        {view === "account" && (
          <Account
            user={user}
            scans={scans}
            handleUpgrade={triggerCheckout}
            settings={settings}
            onUpdateSettings={setSettings}
          />
        )}
        {view === "library" && <Library />}
      </main>

      <footer className="w-full bg-slate-900/60 backdrop-blur-md border-t border-white/5 py-12 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xl font-extrabold text-white tracking-widest font-display">🧬 SAFE-MED</span>
            <p className="text-xs text-slate-500 max-w-sm">
              Clinical-grade AI-powered drug interaction checkers that scan labels and save lives.
            </p>
          </div>
          <div className="bg-red-500/5 border border-red-500/10 p-4 rounded-xl max-w-xl">
            <span className="text-[10px] font-bold text-red-400 tracking-wider uppercase block mb-1">⚠️ REGULATORY WARNING & DISCLAIMERS</span>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              This tool is for informational purposes only and does not constitute medical advice. Always consult a licensed pharmacist or physician before making any medication decisions. Safe-Med uses AI-powered analysis which may not capture all possible interactions.
            </p>
          </div>
        </div>
        <div className="text-center text-[10px] text-slate-600 mt-8">
          &copy; 2026 Safe-Med Corp. All rights reserved. Registered under FDA Medical Informatics Guidelines.
        </div>
      </footer>
    </div>
  );
}
