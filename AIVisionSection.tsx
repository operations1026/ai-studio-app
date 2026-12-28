import React, { useState } from 'react';
import { 
  Eye, 
  Scan, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Activity, 
  Cpu, 
  Camera, 
  ShieldCheck,
  BarChart3,
  SlidersHorizontal
} from 'lucide-react';

interface AIVisionSectionProps {
  onOpenConsultation: () => void;
}

export const AIVisionSection: React.FC<AIVisionSectionProps> = ({ onOpenConsultation }) => {
  const [selectedSample, setSelectedSample] = useState<'printed' | 'non_printed' | 'abnormal'>('printed');

  return (
    <section id="ai-vision" className="py-16 lg:py-24 bg-slate-950 border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5" />
            <span>INTELLIGENT MACHINE VISION</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            AI Camera-Based Bag Counting.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400">
              More Than Counting.
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            RisingJet's AI Camera-Based Bag Counting System combines high-speed machine vision and intelligent image processing to detect, count, and verify bags moving through high-speed lines.
          </p>
        </div>

        {/* The Fundamental Paradigm Shift */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between shadow-lg">
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                Traditional Bag Counters
              </span>
              <h3 className="text-xl font-bold text-slate-300 italic">
                "How many bags have passed?"
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Conventional photo-eye sensors simply detect when a shadow breaks a light beam. If a bag passes completely blank, or if a print head is jammed with ink running dry, the counter increments happily. Factory supervisors remain blind to the defect.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-800 text-xs font-mono text-rose-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              Blind to missing prints, ink clogs, and statutory non-compliance.
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border-2 border-orange-500/40 flex flex-col justify-between shadow-2xl shadow-orange-950/20">
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase text-orange-400 tracking-wider">
                RisingJet AI Vision Approach
              </span>
              <h3 className="text-xl font-bold text-white tracking-tight">
                "How many bags passed — <span className="text-orange-400 underline decoration-orange-500 underline-offset-4">and were they printed?</span>"
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Our AI vision system is designed to go further. It classifies each passing bag into <strong className="text-emerald-400">Printed</strong> vs. <strong className="text-rose-400">Non-Printed</strong> in real time. This creates an intelligent monitoring layer between factory output and printing quality assurance.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-800 text-xs font-mono text-orange-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0 text-orange-400" />
              Instant defect tagging, audio-visual alert, and optional belt-trip trigger.
            </div>
          </div>
        </div>

        {/* The 5-Step AI Vision Pipeline */}
        <div className="mb-16">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
              The AI Vision Operating Loop:
            </span>
            <span className="text-xs font-mono text-orange-400 font-bold">
              Inference Speed: Up to 240 bags/minute
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { step: '01', action: 'Detect', desc: 'Optical detection of bag arrival on conveyor', color: 'text-cyan-400 border-slate-800 hover:border-cyan-500/40' },
              { step: '02', action: 'Count', desc: 'Precision pulse increment without duplicate tally', color: 'text-blue-400 border-slate-800 hover:border-blue-500/40' },
              { step: '03', action: 'Identify', desc: 'Texture & boundary recognition on HDPE/paper', color: 'text-orange-400 border-slate-800 hover:border-orange-500/40' },
              { step: '04', action: 'Verify', desc: 'OCR & contrast validation of MRP, batch & date', color: 'text-amber-400 border-slate-800 hover:border-amber-500/40' },
              { step: '05', action: 'Alert', desc: 'Instant defect alarm & trip signal to drive', color: 'text-rose-400 border-slate-800 hover:border-rose-500/40' },
            ].map((item, idx) => (
              <div 
                key={idx} 
                className={`p-4 rounded-xl bg-slate-900 border ${item.color.split(' ').pop()} flex flex-col justify-between`}
              >
                <div className="text-[10px] font-mono font-bold text-slate-500">{item.step}</div>
                <div className={`text-base font-bold font-mono my-1 ${item.color.split(' ')[0]}`}>{item.action}</div>
                <div className="text-xs text-slate-400 leading-snug">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Camera Sample Inspector */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 lg:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] font-mono text-orange-400 uppercase tracking-widest font-bold">
                <Scan className="w-3.5 h-3.5" />
                Live Camera Frame Inspection Simulator
              </div>
              <h3 className="text-xl font-bold text-white mt-1 tracking-tight">
                Select Inspection Scenario to View Machine Vision Inference
              </h3>
            </div>

            {/* Sample Selector Tabs */}
            <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-mono">
              <button
                onClick={() => setSelectedSample('printed')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  selectedSample === 'printed' 
                    ? 'bg-emerald-600 text-white shadow' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Case A: Compliant Print
              </button>
              <button
                onClick={() => setSelectedSample('non_printed')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  selectedSample === 'non_printed' 
                    ? 'bg-rose-600 text-white shadow' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Case B: Non-Printed Bag
              </button>
              <button
                onClick={() => setSelectedSample('abnormal')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
                  selectedSample === 'abnormal' 
                    ? 'bg-orange-600 text-white shadow' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Case C: Ink Abnormality
              </button>
            </div>
          </div>

          {/* Inspection Viewport & Telemetry */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
            {/* Simulated Camera Feed */}
            <div className="lg:col-span-7 bg-slate-950 rounded-xl border border-slate-800 p-4 relative overflow-hidden flex flex-col justify-between min-h-[300px]">
              {/* Camera Feed Top HUD */}
              <div className="flex items-center justify-between text-[11px] font-mono text-orange-400 z-10">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  CAM_01: PACKER_CONVEYOR_FOV
                </span>
                <span className="text-slate-400">EXPOSURE: 1/2000s • 120 FPS</span>
              </div>

              {/* Bounding Box Visuals for Sample */}
              <div className="my-6 relative border-2 border-dashed border-slate-800 rounded-lg p-6 flex flex-col items-center justify-center min-h-[160px]">
                {selectedSample === 'printed' && (
                  <div className="w-full max-w-md p-4 rounded bg-slate-900 border-2 border-emerald-400 shadow-[0_0_15px_#34d39940] relative">
                    <div className="absolute -top-3 left-3 bg-emerald-500 text-slate-950 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                      ROI: PRINTED_BAG [CONFIDENCE: 99.4%]
                    </div>
                    <div className="font-mono text-xs text-emerald-300 space-y-1">
                      <div className="font-bold text-sm">MRP ₹ 390.00 (INCL. ALL TAXES)</div>
                      <div className="text-slate-300">BATCH NO: RJ-2026-SEP-04</div>
                      <div className="text-slate-400">MFG: 09/2026 • EXP: 08/2028 • BIS: CM/L-789012</div>
                    </div>
                  </div>
                )}

                {selectedSample === 'non_printed' && (
                  <div className="w-full max-w-md p-6 rounded bg-rose-950/40 border-2 border-rose-500 shadow-[0_0_15px_#f43f5e40] relative text-center">
                    <div className="absolute -top-3 left-3 bg-rose-600 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                      FAIL: NO_PRINT_DETECTED [CONFIDENCE: 99.8%]
                    </div>
                    <div className="font-mono text-xs text-rose-300 space-y-2">
                      <div className="font-bold text-sm text-rose-200">BLANK BAG IDENTIFIED</div>
                      <div className="text-rose-400 text-[11px]">
                        ALERT TRIGGERED → BELT TRIP RELAY FIRED → LINE STOPPED
                      </div>
                    </div>
                  </div>
                )}

                {selectedSample === 'abnormal' && (
                  <div className="w-full max-w-md p-4 rounded bg-orange-950/40 border-2 border-orange-500 shadow-[0_0_15px_#f9731640] relative">
                    <div className="absolute -top-3 left-3 bg-orange-500 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                      WARN: INK_STARVATION_STREAK [CONFIDENCE: 92.1%]
                    </div>
                    <div className="font-mono text-xs text-orange-300 space-y-1 opacity-75">
                      <div className="font-bold text-sm line-through">MRP ₹ 3--.-- (FAINT)</div>
                      <div className="text-slate-400">BATCH NO: RJ-2026-*** (NOZZLE CLOG)</div>
                      <div className="text-orange-400 font-bold text-[10px]">OPERATOR WARNING DISPATCHED</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Camera Feed Bottom HUD */}
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 z-10 border-t border-slate-800 pt-2">
                <span>CLASSIFIER: Convolutional Vision Model v3.2</span>
                <span className="text-orange-400 font-bold">LATENCY: 12.4 ms</span>
              </div>
            </div>

            {/* Monitoring Capabilities Checklist */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div>
                <h4 className="text-[10px] font-bold text-slate-300 font-mono uppercase tracking-widest mb-3">
                  Comprehensive Vision Monitoring:
                </h4>
                <div className="space-y-2">
                  {[
                    { label: 'Total Bags / Products', desc: 'Accurate gross count without optical ghosting' },
                    { label: 'Printed Bags / Products', desc: 'Verified statutory compliant bag dispatch count' },
                    { label: 'Non-Printed Bags / Products', desc: 'Instant defect isolation and belt interlock' },
                    { label: 'Missing Prints & Faint Ink', desc: 'Identifies nozzle clogs and low cartridge pressure' },
                    { label: 'Printing Abnormalities', desc: 'Detects skewed orientation, streaks, and overlaps' },
                    { label: 'Production-Count Discrepancies', desc: 'Cross-checks packer hopper count vs conveyor count' },
                    { label: 'Hardware / System Failures', desc: 'Continuous camera lens and sensor self-health check' }
                  ].map((cap, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-200">{cap.label}</div>
                        <div className="text-[11px] text-slate-400">{cap.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenConsultation}
                  className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs font-mono uppercase tracking-wider transition-all shadow-lg shadow-orange-950/40 cursor-pointer"
                >
                  Schedule an On-Site AI Camera Trial
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
