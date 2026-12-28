import React from 'react';
import { 
  ArrowRight, 
  XCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Flag, 
  Unlock, 
  Cpu, 
  Layers, 
  Factory,
  AlertOctagon
} from 'lucide-react';
import { COMPARISON_DATA } from '../data/companyData';

export const DifferenceSection: React.FC = () => {
  return (
    <section id="difference" className="py-16 lg:py-24 bg-slate-950 border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OPERATIONAL SUPERIORITY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            The <span className="text-orange-500">RisingJet Difference</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            From conventional spot-checking that discovers errors too late, to real-time closed-loop protection that prevents defective dispatches entirely.
          </p>
        </div>

        {/* Side-by-Side Workflow Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Conventional Model */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 relative shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <XCircle className="w-4 h-4" /> Conventional Industrial Printing
              </span>
              <span className="text-[10px] font-mono text-slate-400 bg-slate-950 border border-slate-800 px-2 py-0.5 rounded">
                Lagging & Reactive
              </span>
            </div>

            <div className="space-y-3 my-6">
              {[
                { title: 'Print', desc: 'Printer jets code without optical feedback loop' },
                { title: 'Operator Checks', desc: 'Periodic random visual inspection by shift staff' },
                { title: 'Problem Detected Later', desc: 'Tens of bags already filled, sealed, and loaded' },
                { title: 'Manual Intervention', desc: 'Costly stoppage, repackaging, or compliance fines' }
              ].map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <span className="text-xs font-mono font-bold text-rose-400 mt-0.5">0{idx+1}</span>
                  <div>
                    <div className="text-sm font-bold text-slate-300">{step.title}</div>
                    <div className="text-xs text-slate-400">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs text-rose-300">
              <strong>The Result:</strong> Missed prints escape to market. High risk of BIS / Legal Metrology / FSSAI statutory penalties and customer disputes.
            </div>
          </div>

          {/* RisingJet Intelligent Model */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border-2 border-orange-500/40 shadow-2xl shadow-orange-950/20 relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-orange-400" /> RisingJet Intelligent Printing
              </span>
              <span className="text-[10px] font-mono text-orange-400 bg-orange-950/60 border border-orange-800/60 px-2.5 py-0.5 rounded font-bold">
                Real-Time & Proactive
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 my-6">
              {[
                { title: 'Detect', desc: 'Accurate bag presence tracking' },
                { title: 'Print', desc: 'Triggered batch / MRP jetting' },
                { title: 'Verify', desc: 'AI camera confirms print presence' },
                { title: 'Count', desc: 'Separate printed vs non-printed count' },
                { title: 'Alert', desc: 'Immediate optical strobe & siren' },
                { title: 'Trip/Stop Belt', desc: 'Conveyor interlock halts line' },
                { title: 'Record & Monitor', desc: 'Audit logs saved to SCADA/cloud' }
              ].map((step, idx) => (
                <div 
                  key={idx} 
                  className={`p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-orange-500/30 transition-colors ${idx === 6 ? 'col-span-2' : ''}`}
                >
                  <div className="text-xs font-mono font-bold text-orange-400">{step.title}</div>
                  <div className="text-[11px] text-slate-300">{step.desc}</div>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-orange-950/30 border border-orange-800/40 text-xs text-orange-300">
              <strong>The Result:</strong> 100% verified shipment. Zero non-printed products escape your factory floor.
            </div>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl mb-16">
          <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-base font-bold text-white font-mono uppercase tracking-wider">
              Feature-by-Feature Engineering Comparison
            </h3>
            <span className="text-xs text-orange-400 font-mono font-bold">RisingJet vs. Legacy Systems</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                <tr>
                  <th className="p-4">Operational Parameter</th>
                  <th className="p-4 text-rose-400">Conventional Systems</th>
                  <th className="p-4 text-orange-400">RisingJet Technology</th>
                  <th className="p-4 text-amber-400">Plant Owner Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {COMPARISON_DATA.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-950/50 transition-colors">
                    <td className="p-4 font-bold text-white whitespace-nowrap">
                      {row.metric}
                    </td>
                    <td className="p-4 text-slate-400 max-w-xs">
                      {row.conventional}
                    </td>
                    <td className="p-4 text-orange-300 font-medium max-w-xs bg-orange-950/10">
                      {row.risingjet}
                    </td>
                    <td className="p-4 text-slate-300 font-mono">
                      {row.benefit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Our Technology Promise Cards */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold">
              Our Commitment
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">Our Technology Promise</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                title: 'MADE IN INDIA',
                desc: 'Indian-focused engineering, controller boards and local manufacturing.',
                icon: Flag,
                color: 'text-orange-400'
              },
              {
                title: 'OPEN BY DESIGN',
                desc: 'Greater flexibility in compatible consumables, third-party inks and components.',
                icon: Unlock,
                color: 'text-orange-400'
              },
              {
                title: 'INTELLIGENT TECH',
                desc: 'AI machine vision, printed vs non-printed classification and monitoring.',
                icon: Cpu,
                color: 'text-orange-400'
              },
              {
                title: 'INTEGRATED',
                desc: 'Printing, counting, verification and belt protection in a single controller.',
                icon: Layers,
                color: 'text-orange-400'
              },
              {
                title: 'BUILT FOR INDUSTRY',
                desc: 'Designed for demanding, abrasive, high-speed production environments.',
                icon: Factory,
                color: 'text-orange-400'
              },
            ].map((p, i) => (
              <div 
                key={i} 
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between hover:border-orange-500/40 hover:bg-slate-900/90 transition-all shadow-lg"
              >
                <div>
                  <p.icon className={`w-6 h-6 ${p.color} mb-3`} />
                  <h4 className="font-mono font-bold text-sm text-white mb-2">{p.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
