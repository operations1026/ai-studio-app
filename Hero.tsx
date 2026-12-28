import React from 'react';
import { 
  ShieldAlert, 
  Cpu, 
  Printer, 
  CheckCircle2, 
  Activity, 
  Eye, 
  ArrowRight, 
  Layers, 
  Wrench, 
  Unlock,
  AlertTriangle
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface HeroProps {
  onOpenConsultation: () => void;
  onNavigateToSimulator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onNavigateToSimulator }) => {
  return (
    <section id="hero" className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-800">
      {/* Background Engineering Grid Pattern */}
      <div className="absolute inset-0 sleek-radial-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-orange-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-slate-800/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Made in India badge & live status */}
        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/10 border border-orange-500/30 rounded-full text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            <span>🇮🇳 Made-in-India Industrial Automation</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-[10px] font-mono">
            <span className="text-orange-400 font-bold">risingjet.in</span>
            <span className="text-slate-600">•</span>
            <span>Bihar & Pan-India Deployment</span>
          </div>
        </div>

        {/* Main Title & Subtitles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Intelligent Coding.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400">
                Smart Counting.
              </span>{' '}
              Automated Compliance.
            </h1>

            <p className="text-lg sm:text-xl font-medium text-slate-300 leading-relaxed">
              Made-in-India Industrial MRP, Batch Printing & Production Automation Solutions.
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              <strong className="text-slate-200">RisingJet Automation Solutions Pvt. Ltd.</strong> is an Indian technology and manufacturing company specializing in industrial MRP & batch printing, bag counting, AI vision-based bag counting, centralized MRP management, print verification and production-line automation solutions.
            </p>

            {/* Core Mantra Callout */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border-l-4 border-l-orange-500 border border-slate-800 shadow-xl">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold">
                  Our Operating Principle
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded uppercase tracking-wider font-bold">
                  Sub-Second Belt Stop
                </span>
              </div>
              <p className="text-base font-bold text-white tracking-wide">
                Print. Verify. Count. Protect.
              </p>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                "If Printing Stops — Production Doesn't Continue Blindly." Where configured, if a printing failure occurs, our integrated controller generates an alarm and trips the conveyor belt.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button 
                id="hero-simulator-btn"
                onClick={onNavigateToSimulator}
                className="px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-950/50 hover:shadow-orange-950/70 transition-all flex items-center gap-2 cursor-pointer group border border-orange-500/30"
              >
                <Activity className="w-4 h-4 text-white group-hover:scale-110 transition-transform animate-pulse" />
                <span>Launch Line Simulator</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button 
                id="hero-consultation-btn"
                onClick={onOpenConsultation}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-orange-500 hover:text-white text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-black/40 transition-all flex items-center gap-2 cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Request Plant Consultation</span>
              </button>

              <a 
                href="#services" 
                className="px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2"
              >
                <span>View 14 Services</span>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800">
              <div className="space-y-0.5">
                <div className="text-base font-extrabold text-white font-mono flex items-center gap-1">
                  <span>100%</span>
                  <span className="text-[11px] text-orange-400 font-sans font-bold">IN</span>
                </div>
                <div className="text-xs text-slate-400">Made in India Technology</div>
              </div>

              <div className="space-y-0.5">
                <div className="text-base font-extrabold text-emerald-400 font-mono">0 Misses</div>
                <div className="text-xs text-slate-400">Auto Belt-Trip Relay</div>
              </div>

              <div className="space-y-0.5">
                <div className="text-base font-extrabold text-cyan-400 font-mono">AI Vision</div>
                <div className="text-xs text-slate-400">Printed vs Blank Bags</div>
              </div>

              <div className="space-y-0.5">
                <div className="text-base font-extrabold text-orange-400 font-mono">Open Ink</div>
                <div className="text-xs text-slate-400">No Proprietary Lock-In</div>
              </div>
            </div>
          </div>

          {/* Interactive Visual Card: The Integrated Controller Architecture */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl shadow-orange-950/10 overflow-hidden">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-orange-600/20 border border-orange-500/40 flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white tracking-tight">RisingJet Controller</h2>
                    <p className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Integrated Industrial Architecture</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-950/80 text-emerald-400 border border-emerald-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  SYSTEM ACTIVE
                </span>
              </div>

              {/* Controller Flow Diagram */}
              <div className="py-4 space-y-2.5 font-mono text-xs">
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold">
                  The Closed-Loop Protection Flow:
                </div>

                {[
                  { step: '01', title: 'Detect Bag / Product', desc: 'Optical sensor / high-resolution encoder sync', icon: Eye, color: 'text-cyan-400', border: 'border-slate-800 hover:border-cyan-500/40' },
                  { step: '02', title: 'Trigger Printing', desc: 'Accurate placement on single or adjacent bags', icon: Printer, color: 'text-blue-400', border: 'border-slate-800 hover:border-blue-500/40' },
                  { step: '03', title: 'AI Optical Verification', desc: 'Camera inspects print contrast, presence & date', icon: CheckCircle2, color: 'text-emerald-400', border: 'border-slate-800 hover:border-emerald-500/40' },
                  { step: '04', title: 'Detect Non-Printing', desc: 'Immediate identification of print-head/ink failure', icon: AlertTriangle, color: 'text-orange-400', border: 'border-slate-800 hover:border-orange-500/40' },
                  { step: '05', title: 'Trip / Stop Belt & Alarm', desc: 'Relay trips conveyor in <15ms to protect shipment', icon: ShieldAlert, color: 'text-rose-400', border: 'border-slate-800 hover:border-rose-500/40' }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-start gap-3 p-3 rounded-xl bg-slate-950 border ${item.border} transition-colors`}
                  >
                    <span className="text-[10px] font-bold text-slate-500 mt-0.5">{item.step}</span>
                    <item.icon className={`w-4 h-4 ${item.color} shrink-0 mt-0.5`} />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-slate-200 text-xs">{item.title}</div>
                      <div className="text-[11px] text-slate-400 font-sans truncate">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Simulator CTA in Card */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-sans">
                  Interactive Conveyor Simulation
                </span>
                <button 
                  onClick={onNavigateToSimulator}
                  className="text-xs text-orange-400 hover:text-orange-300 font-bold font-mono uppercase tracking-wider flex items-center gap-1 hover:underline cursor-pointer"
                >
                  Test Failure Trip →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
