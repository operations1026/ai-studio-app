import React from 'react';
import { 
  Cpu, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  Radio, 
  Unlock, 
  AlertOctagon, 
  Zap,
  RotateCcw,
  Gauge,
  Workflow
} from 'lucide-react';
import { CORE_CONTROLLER_FEATURES } from '../data/companyData';

interface CoreTechnologyProps {
  onOpenConsultation: () => void;
}

export const CoreTechnology: React.FC<CoreTechnologyProps> = ({ onOpenConsultation }) => {
  return (
    <section id="technology" className="py-16 lg:py-24 bg-slate-950 border-b border-slate-800 relative">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-800/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>PROPRIETARY INDUSTRIAL ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            One Controller.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400">
              Complete Printing Protection.
            </span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            RisingJet has developed an integrated MRP & Batch Printing Controller that brings multiple production-critical functions together in a single control platform.
          </p>
        </div>

        {/* The 6-Step Closed-Loop Pipeline */}
        <div className="mb-16">
          <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 text-center mb-6">
            The Integrated Protection Sequence:
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {[
              { step: '01', title: 'Detect Bag', desc: 'Precise bag presence and spacing tracking', color: 'border-slate-800 hover:border-cyan-500/40 text-cyan-400' },
              { step: '02', title: 'Trigger Print', desc: 'Millisecond encoder-driven jet activation', color: 'border-slate-800 hover:border-blue-500/40 text-blue-400' },
              { step: '03', title: 'Verify Print', desc: 'Instant optical confirmation of code presence', color: 'border-slate-800 hover:border-emerald-500/40 text-emerald-400' },
              { step: '04', title: 'Detect Fault', desc: 'Continuous nozzle, ink & comms health check', color: 'border-slate-800 hover:border-orange-500/40 text-orange-400' },
              { step: '05', title: 'Alarm Beacon', desc: 'Audible horn and visual strobe siren', color: 'border-slate-800 hover:border-orange-500/40 text-orange-400' },
              { step: '06', title: 'Trip Conveyor', desc: 'Belt trips within <15ms before blank release', color: 'border-slate-800 hover:border-rose-500/50 text-rose-400' },
            ].map((item, index) => (
              <div 
                key={index}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 relative flex flex-col justify-between hover:bg-slate-900/90 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-slate-500">{item.step}</span>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950 ${item.color.split(' ').pop()}`}>
                      SYNC
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
                
                {index < 5 && (
                  <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className="w-4 h-4 text-slate-700" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Feature Split: 11 In-1 Controller vs Traditional Multi-Box Clutter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Left Column: What Our Controller Integrates */}
          <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-xl shadow-black/40">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="p-2 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400">
                  <Workflow className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Our Controller Can Integrate</h3>
                  <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">11 Critical Production Functions in a Single Hardware Unit</p>
                </div>
              </div>

              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                This integrated approach reduces the need for multiple separate devices for detecting printing failures and protecting the production line.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CORE_CONTROLLER_FEATURES.map((feat, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-orange-500/30 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-slate-200">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-400">
                Compatible with all major high-speed bagging carousels and conveyors
              </span>
              <button
                onClick={onOpenConsultation}
                className="text-xs font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1 font-mono uppercase tracking-wider cursor-pointer"
              >
                Request Technical Spec Sheet →
              </button>
            </div>
          </div>

          {/* Right Column: "If Printing Stops — Production Doesn't Continue Blindly" */}
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl border-2 border-orange-500/40 p-6 sm:p-8 flex flex-col justify-between shadow-2xl shadow-orange-950/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl" />

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/80 border border-rose-800/60 text-rose-300 text-[10px] font-mono font-bold uppercase tracking-wider mb-4">
                <AlertOctagon className="w-3.5 h-3.5" />
                <span>FAIL-SAFE BELT INTERLOCK</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug mb-4 tracking-tight">
                "If Printing Stops — Production Doesn't Continue Blindly."
              </h3>

              <div className="space-y-3 text-sm text-slate-300 leading-relaxed mb-6">
                <p>
                  In conventional setups, if ink runs out or a print head fails, the conveyor belt keeps running. Tens or hundreds of blank bags pass through uninspected, risking heavy government fines, customer rejections, or massive product recalls.
                </p>
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-orange-200/90 space-y-1.5">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-orange-400" />
                    How RisingJet Protects Your Plant:
                  </div>
                  <div className="leading-relaxed text-slate-300">
                    Where configured, if a printing failure occurs because of a controller, print head, ink, sensor, communication or related issue, the system immediately generates an alarm and initiates a belt stop/trip to prevent further non-printed bags/products from continuing through the line.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Interlock Trip Response:</span>
                <span className="text-emerald-400 font-bold">&lt; 15 milliseconds</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Alarm Output:</span>
                <span className="text-orange-400 font-bold">110dB Siren + Flashing Beacon</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">PLC / SCADA Output:</span>
                <span className="text-cyan-400 font-bold">Potential-Free Dry Contact Relay</span>
              </div>
            </div>
          </div>
        </div>

        {/* Open by Design Pillar: Vendor Freedom */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/60 text-cyan-400 text-[10px] font-mono font-bold uppercase tracking-wider">
                <Unlock className="w-3.5 h-3.5" />
                <span>CUSTOMER FREEDOM & INTEGRITY</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Open by Design: Technology Without Unnecessary Vendor Lock-In
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                RisingJet believes that customers should have greater freedom in selecting suitable consumables and components. Our printing systems are developed with an open and flexible architecture that, subject to technical compatibility, allows the use of suitable third-party inks rather than unnecessarily restricting customers to a single proprietary ink source.
              </p>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                <div className="text-[10px] font-mono font-bold text-orange-400 uppercase tracking-widest mb-2">
                  Your Machine. Your Choice. Evaluate Inks Based On:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    Performance
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    Quality
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    Availability
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    Cost
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    Local Sourcing
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    Application Needs
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-950 rounded-xl border border-slate-800 p-5 space-y-3 text-xs text-slate-400">
              <div className="text-sm font-bold text-white font-mono flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-emerald-400" />
                Technical Compatibility Assurance
              </div>
              <p className="leading-relaxed">
                Ink compatibility depends on the specific print-head technology, ink chemistry and application. RisingJet engineers evaluate and configure systems for technically suitable inks to ensure nozzle longevity and print contrast.
              </p>
              <div className="pt-2 border-t border-slate-900 flex justify-between items-center font-mono">
                <span className="text-slate-500">Cartridge Lockout:</span>
                <span className="text-emerald-400 font-bold">DISABLED / OPEN</span>
              </div>
              <div className="flex justify-between items-center font-mono">
                <span className="text-slate-500">Savings on Recurring Consumables:</span>
                <span className="text-orange-400 font-bold">35% – 55% Lower</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
