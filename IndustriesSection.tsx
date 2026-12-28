import React, { useState } from 'react';
import { 
  Building2, 
  Sprout, 
  FlaskConical, 
  ShoppingBag, 
  Wheat, 
  Boxes, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';
import { INDUSTRIES_LIST } from '../data/companyData';
import { IndustryItem } from '../types';

interface IndustriesSectionProps {
  onOpenConsultationWithIndustry: (indName: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onOpenConsultationWithIndustry }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem>(INDUSTRIES_LIST[0]);

  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-6 h-6 text-orange-400" />;
      case 'Sprout': return <Sprout className="w-6 h-6 text-emerald-400" />;
      case 'FlaskConical': return <FlaskConical className="w-6 h-6 text-cyan-400" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-orange-400" />;
      case 'Wheat': return <Wheat className="w-6 h-6 text-amber-400" />;
      case 'Boxes': return <Boxes className="w-6 h-6 text-blue-400" />;
      default: return <Building2 className="w-6 h-6 text-orange-400" />;
    }
  };

  return (
    <section id="industries" className="py-16 lg:py-24 bg-slate-950 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest">
            <Building2 className="w-3.5 h-3.5" />
            <span>VERTICAL-SPECIFIC ENGINEERING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Industries We <span className="text-orange-500">Serve</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Our solutions are suitable for industries requiring industrial coding, bag counting, product identification and production automation under challenging plant conditions.
          </p>
        </div>

        {/* Industry Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {INDUSTRIES_LIST.map(ind => {
            const isSelected = selectedIndustry.id === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setSelectedIndustry(ind)}
                className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-orange-500 shadow-lg shadow-orange-950/40 ring-1 ring-orange-500'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div>
                  <div className="mb-2">{getIndustryIcon(ind.iconName)}</div>
                  <div className="text-xs font-bold text-white leading-snug">{ind.name}</div>
                </div>
                <div className="mt-3">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                    {ind.badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Industry In-Depth Showcase */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 lg:p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-400 bg-orange-950/60 border border-orange-800 px-2.5 py-1 rounded">
                  {selectedIndustry.badge}
                </span>
                <span className="text-xs text-slate-400 font-mono">Specialized Application Solution</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {selectedIndustry.name}
              </h3>

              <p className="text-sm text-slate-400 italic">
                {selectedIndustry.subtitle}
              </p>

              <p className="text-slate-300 text-sm leading-relaxed">
                {selectedIndustry.description}
              </p>

              <div className="pt-2">
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-300 mb-3">
                  Tailored Production Implementations:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedIndustry.useCases.map((uc, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                      <span>{uc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Side CTA Panel */}
            <div className="lg:col-span-5 bg-slate-950 rounded-xl border border-slate-800 p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-[10px] font-mono text-orange-400 uppercase tracking-widest font-bold">
                  Ground Reality Engineering
                </div>
                <h4 className="text-lg font-bold text-white tracking-tight">
                  Have a packaging line in {selectedIndustry.name}?
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Our engineers conduct line audits to configure proper ink adhesion on your bag material, optical sensor positions, and belt-trip interlocks.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Typical Conveyor Speed:</span>
                  <span className="text-white font-bold">60 – 180 Bags/Min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Print Distance:</span>
                  <span className="text-white font-bold">1mm – 12mm throw</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Protection Circuit:</span>
                  <span className="text-emerald-400 font-bold">Zero Blank Escapes</span>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultationWithIndustry(selectedIndustry.name)}
                className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider font-mono flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-950/40 transition-all"
              >
                <span>Request {selectedIndustry.name} Line Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
