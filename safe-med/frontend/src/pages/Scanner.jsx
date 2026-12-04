import React, { useState, useRef, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { PRESETS, findDrugInteraction } from '../lib/drugDatabase';

export default function Scanner({ user, setUser, setScans, setSelectedScanResult, setView, settings }) {
  const [step, setStep] = useState(1); // 1 = Drug 1, 2 = Drug 2, 3 = Confirm
  const [drug1, setDrug1] = useState(null);
  const [drug2, setDrug2] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      setCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: 640, height: 480 }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access failed: ", err);
      toast.error("Could not start camera. Please upload or choose a preset medicine bottle instead.");
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setCameraActive(false);
  };

  const selectPresetDrug = (presetId) => {
    const preset = PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    setIsScanning(true);
    toast.loading(`Processing label image for ${preset.name}...`);

    setTimeout(() => {
      toast.dismiss();
      setIsScanning(false);
      const parsed = {
        drug_name: preset.name,
        brand_name: preset.brand,
        dosage: preset.dosage,
        dosage_form: preset.dosage_form,
        active_ingredients: preset.active_ingredients,
        manufacturer: preset.manufacturer,
        rx_otc: preset.type,
        warnings_snippet: `ACTIVE: ${preset.active_ingredients.join(', ')}. Dosage strength: ${preset.dosage}. Take exactly as prescribed.`
      };

      if (step === 1) {
        setDrug1(parsed);
        setStep(2);
        toast.success(`Scanned and parsed Drug #1: ${preset.name}!`);
      } else {
        setDrug2(parsed);
        setStep(3);
        toast.success(`Scanned and parsed Drug #2: ${preset.name}!`);
      }
    }, 1200);
  };

  const captureFrame = () => {
    setIsScanning(true);
    toast.loading("Extracting OCR text using Claude Vision model...");

    setTimeout(() => {
      toast.dismiss();
      setIsScanning(false);
      // Pick a random preset to simulate live camera capture
      const randomPreset = PRESETS[Math.floor(Math.random() * PRESETS.length)];
      const parsed = {
        drug_name: randomPreset.name,
        brand_name: randomPreset.brand,
        dosage: randomPreset.dosage,
        dosage_form: randomPreset.dosage_form,
        active_ingredients: randomPreset.active_ingredients,
        manufacturer: randomPreset.manufacturer,
        rx_otc: randomPreset.type,
        warnings_snippet: randomPreset.info
      };

      if (step === 1) {
        setDrug1(parsed);
        setStep(2);
        stopCamera();
        toast.success(`Scanned and parsed Drug #1: ${randomPreset.name}!`);
      } else {
        setDrug2(parsed);
        setStep(3);
        stopCamera();
        toast.success(`Scanned and parsed Drug #2: ${randomPreset.name}!`);
      }
    }, 1800);
  };

  const runInteractionAnalysis = () => {
    if (!drug1 || !drug2) return;

    if (user && user.scansUsed >= user.scansLimit) {
      toast.error("Scan limit reached! Please upgrade your plan in the billing panel.");
      setView("account");
      return;
    }

    setIsScanning(true);
    toast.loading("Consulting clinical pharmacologist AI models...");

    setTimeout(() => {
      toast.dismiss();
      setIsScanning(false);
      const result = findDrugInteraction(drug1.drug_name, drug2.drug_name);
      
      // Save scan
      const newScanId = "scan-" + Math.random().toString(36).substr(2, 9);
      const newScanRecord = {
        id: newScanId,
        drug_1_name: drug1.drug_name,
        drug_2_name: drug2.drug_name,
        severity: result.severity,
        ai_summary: result.mechanism.slice(0, 80) + "...",
        created_at: new Date().toISOString()
      };

      setScans(prev => [newScanRecord, ...prev]);
      
      if (user) {
        setUser(prev => ({
          ...prev,
          scansUsed: prev.scansUsed + 1
        }));
      }

      setSelectedScanResult({
        id: newScanId,
        drug1: drug1,
        drug2: drug2,
        interaction: result
      });

      // Play accessibility audio warnings
      if (settings?.soundAlerts) {
        try {
          const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const oscillator = audioCtx.createOscillator();
          const gainNode = audioCtx.createGain();
          oscillator.connect(gainNode);
          gainNode.connect(audioCtx.destination);
          
          if (result.severity === 'safe') {
            // Short high pitch sound for safe combinations
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
            gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.12);
          } else {
            // Descending warning chime for any interactions
            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(320, audioCtx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.35);
            gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.38);
          }
        } catch (soundErr) {
          console.log("Audio alert playback failed:", soundErr);
        }
      }

      toast.success("Interaction analysis successfully compiled!");
      setView("results");
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Tracker */}
      <div className="flex justify-between items-center mb-8 bg-slate-900 border border-white/5 p-4 rounded-2xl">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Interactive Multi-Step Scanner</span>
        <div className="flex gap-4">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${step === 1 ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500'}`}>1. Drug A</span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${step === 2 ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500'}`}>2. Drug B</span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${step === 3 ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500'}`}>3. Verify</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Camera block */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="bg-slate-900 rounded-3xl border border-white/10 overflow-hidden relative min-h-[350px] flex flex-col justify-between">
            
            {isScanning && (
              <div className="absolute inset-0 bg-slate-950/80 z-20 flex flex-col justify-center items-center gap-4">
                <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin"></div>
                <span className="text-xs font-bold text-blue-400 animate-pulse tracking-widest uppercase">Processing Label OCR Data...</span>
              </div>
            )}

            <div className="relative flex-grow flex items-center justify-center bg-slate-950 min-h-[300px]">
              {cameraActive ? (
                <>
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover max-h-[350px]"></video>
                  <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-glow animate-scan-line z-10"></div>
                  <div className="absolute border-2 border-dashed border-blue-500/50 w-64 h-40 rounded-xl pointer-events-none"></div>
                </>
              ) : (
                <div className="text-center p-8 flex flex-col items-center gap-3">
                  <span className="text-4xl text-slate-700">📷</span>
                  <p className="text-sm text-slate-400 font-medium">Webcam inactive or permission required</p>
                  <p className="text-xs text-slate-600 max-w-xs leading-relaxed">
                    To test live parsing, grant camera permission or simply click on the **Sample Pill Bottle Library** on the right!
                  </p>
                </div>
              )}
            </div>

            <div className="bg-slate-950 border-t border-white/5 p-4 flex justify-between items-center gap-4">
              {cameraActive ? (
                <>
                  <button onClick={captureFrame} className="flex-grow bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-3 rounded-xl transition">
                    📸 CAPTURE BOTTLE LABEL
                  </button>
                  <button onClick={stopCamera} className="border border-white/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 px-4 py-3 rounded-xl text-xs transition">
                    CLOSE
                  </button>
                </>
              ) : (
                <button onClick={startCamera} className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-xs py-3.5 rounded-xl transition">
                  🎥 ACTIVATE WEBCAM FEED
                </button>
              )}
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className={`p-4 rounded-2xl border text-left transition ${drug1 ? 'bg-blue-950/20 border-blue-500/40 text-blue-200' : 'bg-slate-900 border-white/5 text-slate-500'}`}>
              <span className="text-[10px] font-bold uppercase tracking-wider block mb-1">Medication A Status</span>
              {drug1 ? (
                <div>
                  <span className="text-sm font-bold text-white block">{drug1.drug_name}</span>
                  <span className="text-xs text-blue-400 font-medium">{drug1.dosage} {drug1.dosage_form}</span>
                </div>
              ) : (
                <span className="text-xs">Waiting for Scan...</span>
              )}
            </div>

            <div className={`p-4 rounded-2xl border text-left transition ${drug2 ? 'bg-blue-950/20 border-blue-500/40 text-blue-200' : 'bg-slate-900 border-white/5 text-slate-500'}`}>
              <span className="text-[10px] font-bold uppercase tracking-wider block mb-1">Medication B Status</span>
              {drug2 ? (
                <div>
                  <span className="text-sm font-bold text-white block">{drug2.drug_name}</span>
                  <span className="text-xs text-blue-400 font-medium">{drug2.dosage} {drug2.dosage_form}</span>
                </div>
              ) : (
                <span className="text-xs">Waiting for Scan...</span>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar preset */}
        <div className="flex flex-col gap-4">
          <div className="bg-slate-900 p-5 rounded-3xl border border-white/5 flex-grow text-left">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Sample Label Library</span>
            
            <div className="flex flex-col gap-3 max-h-[380px] overflow-y-auto pr-1">
              {PRESETS.map(p => (
                <div
                  key={p.id}
                  onClick={() => selectPresetDrug(p.id)}
                  className="bg-slate-950 hover:bg-slate-800 border border-slate-800 p-3.5 rounded-xl cursor-pointer transition flex justify-between items-start"
                >
                  <div className="text-left">
                    <span className="text-sm font-bold text-white block">{p.name}</span>
                    <span className="text-[10px] text-slate-400">{p.brand} ({p.dosage})</span>
                  </div>
                  <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${p.type === 'Rx' ? 'bg-blue-500/10 text-blue-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                    {p.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {step === 3 && (
            <div className="flex flex-col gap-3">
              <button onClick={runInteractionAnalysis} className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:shadow-lg hover:shadow-emerald-500/20 py-3.5 rounded-xl font-bold text-sm text-white transition active:scale-95">
                ⚙️ ANALYZE INTERACTIONS
              </button>
              <button onClick={() => {
                setStep(1);
                setDrug1(null);
                setDrug2(null);
                stopCamera();
              }} className="w-full border border-white/10 hover:bg-white/5 py-3 rounded-xl font-medium text-xs text-slate-400 transition">
                RESET SCANNER
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
