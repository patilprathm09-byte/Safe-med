import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { generatePDFReport } from '../utils/pdfGenerator';

const SEVERITY_CONFIG = {
  safe: {
    color: '#22c55e',       // green-500
    bg: 'rgba(34, 197, 94, 0.1)',
    border: 'rgba(34, 197, 94, 0.3)',
    text: 'text-green-400',
    badge: 'bg-green-500/20 text-green-300 border border-green-500/30',
    label: 'No Known Interaction',
    icon: '✅',
    description: 'These medications are safe to take together.'
  },
  mild: {
    color: '#f59e0b',       // amber-500
    bg: 'rgba(245, 158, 11, 0.1)',
    border: 'rgba(245, 158, 11, 0.3)',
    text: 'text-amber-400',
    badge: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    label: 'Mild Interaction',
    icon: '⚠️',
    description: 'Minor interaction. Monitor for unusual symptoms.'
  },
  moderate: {
    color: '#f97316',       // orange-500
    bg: 'rgba(249, 115, 22, 0.1)',
    border: 'rgba(249, 115, 22, 0.3)',
    text: 'text-orange-400',
    badge: 'bg-orange-500/20 text-orange-300 border border-orange-500/30',
    label: 'Moderate Interaction',
    icon: '🔶',
    description: 'Significant interaction. Consult your pharmacist.'
  },
  severe: {
    color: '#ef4444',       // red-500
    bg: 'rgba(239, 68, 68, 0.1)',
    border: 'rgba(239, 68, 68, 0.3)',
    text: 'text-red-400',
    badge: 'bg-red-500/20 text-red-300 border border-red-500/30',
    label: 'Severe Interaction',
    icon: '🚨',
    description: 'Serious risk. Contact your doctor immediately.'
  },
  contraindicated: {
    color: '#7f1d1d',       // red-900
    bg: 'rgba(127, 29, 29, 0.2)',
    border: 'rgba(185, 28, 28, 0.5)',
    text: 'text-red-100',
    badge: 'bg-red-900/40 text-red-100 border border-red-700/50 animate-pulse',
    label: 'CONTRAINDICATED',
    icon: '☠️',
    description: 'DO NOT take together. Seek medical advice urgently.'
  }
};

export default function Results({ result, setView, user }) {
  if (!result) return null;
  const data = result.interaction;
  const cfg = SEVERITY_CONFIG[data.severity] || SEVERITY_CONFIG.safe;

  const [isSpeaking, setIsSpeaking] = useState(false);

  const toggleVoiceAssistant = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const msg = new SpeechSynthesisUtterance();
    msg.text = `Clinical Drug Interaction Assessment. Rating: ${data.severity.toUpperCase()}. Score: ${data.severity_score} out of 10. ` +
               `Active ingredients checked: ${result.drug1.drug_name} and ${result.drug2.drug_name}. ` +
               `Mechanism details: ${data.mechanism} ` +
               `Patient advisory guidelines: ${data.patient_advice}`;
    
    msg.onend = () => setIsSpeaking(false);
    msg.onerror = () => setIsSpeaking(false);
    
    setIsSpeaking(true);
    window.speechSynthesis.speak(msg);
  };

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const handleDownloadPDF = () => {
    if (user && user.plan === "free") {
      toast.error("PDF reports are a premium Pro feature! Please upgrade to continue.");
      setView("account");
      return;
    }
    generatePDFReport(result);
    toast.success("Clinical PDF report generated successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Risk Alert Header */}
      <div style={{ backgroundColor: cfg.bg, borderColor: cfg.border }} className="border p-8 rounded-3xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-2xl transition duration-500">
        <div className="text-left">
          <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400 block mb-2">CLINICAL RISK RATING</span>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{cfg.icon}</span>
            <h2 style={{ color: cfg.color }} className="text-3xl font-black font-display tracking-tight uppercase">
              {cfg.label}
            </h2>
          </div>
          <p className="text-sm text-slate-300 mt-2 font-medium">
            {cfg.description}
          </p>
        </div>
        
        <div className="flex flex-col items-center bg-black/30 px-6 py-4 rounded-2xl border border-white/5">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SEVERITY GRADE</span>
          <span style={{ color: cfg.color }} className="text-4xl font-black font-display mt-1">{data.severity_score}/10</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Diagnostic details */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 flex justify-between items-center gap-6">
            <div className="flex-1 text-center bg-slate-950 p-4 rounded-2xl border border-white/5">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">MEDICATION A</span>
              <span className="text-lg font-bold text-white block">{result.drug1.drug_name}</span>
              <span className="text-xs text-blue-400 font-medium">{result.drug1.dosage} {result.drug1.dosage_form || 'Tablet'}</span>
            </div>
            <span className="text-2xl font-black text-slate-600">⟺</span>
            <div className="flex-1 text-center bg-slate-950 p-4 rounded-2xl border border-white/5">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">MEDICATION B</span>
              <span className="text-lg font-bold text-white block">{result.drug2.drug_name}</span>
              <span className="text-xs text-blue-400 font-medium">{result.drug2.dosage} {result.drug2.dosage_form || 'Tablet'}</span>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 text-left">
            <h4 className="font-bold text-white font-display mb-3">Pharmacological Mechanism</h4>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {data.mechanism}
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 text-left">
            <h4 className="font-bold text-white font-display mb-4">Adverse Clinical Symptoms</h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-300">
              {data.clinical_effects.map((eff, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  {eff}
                </li>
              ))}
              {data.clinical_effects.length === 0 && (
                <li className="text-slate-500 text-xs italic">No severe adverse effects commonly documented.</li>
              )}
            </ul>
          </div>
        </div>

        {/* Management & Advice sidebar */}
        <div className="flex flex-col gap-6">
          <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 text-left">
            <h4 className="font-bold text-white font-display mb-3">Patient Guideline</h4>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {data.patient_advice}
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-white/5 text-left">
            <h4 className="font-bold text-white font-display mb-3">Medical References</h4>
            <ul className="flex flex-col gap-2 text-[10px] text-slate-400 leading-normal">
              {data.references.map((ref, i) => (
                <li key={i}>📁 {ref}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <button onClick={handleDownloadPDF} className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/20 py-3.5 rounded-xl font-bold text-sm text-white transition active:scale-95">
              📄 DOWNLOAD PDF REPORT
            </button>
            {user && user.plan === 'free' && (
              <span className="text-[9px] text-slate-500 text-center block -mt-1">
                *Upgrade to premium tier to enable PDF downloads
              </span>
            )}
            <button 
              onClick={toggleVoiceAssistant} 
              className={`w-full font-bold text-sm py-3.5 rounded-xl transition active:scale-95 text-center flex items-center justify-center gap-2 ${
                isSpeaking 
                  ? 'bg-red-750 hover:bg-red-650 text-white border border-red-500/30' 
                  : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/20'
              }`}
            >
              {isSpeaking ? '⏹️ STOP ACCESSIBILITY VOICE' : '🔊 READOUT ADVISORY'}
            </button>
            <button onClick={() => setView("scanner")} className="w-full border border-white/10 hover:bg-white/5 py-3 rounded-xl font-semibold text-xs text-slate-300 transition">
              🔁 RESCAN / BOTTLE CHECK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
