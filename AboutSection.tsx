import React from 'react';
import { 
  Flag, 
  Target, 
  Compass, 
  ShieldCheck, 
  Wrench, 
  Unlock, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { COMPANY_PHILOSOPHY } from '../data/companyData';

interface AboutSectionProps {
  onOpenConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-slate-950 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest">
            <span>🇮🇳</span>
            <span>MAKE IN INDIA LEADERSHIP</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-orange-500">RisingJet Automation Solutions</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Engineering a Smarter, More Independent Industrial Future for Indian Manufacturing.
          </p>
        </div>

        {/* Company Overview & Expertise Formula */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7 space-y-4 text-slate-300 text-sm leading-relaxed">
            <p>
              <strong className="text-white">RisingJet Automation Solutions Pvt. Ltd.</strong> is an Indian industrial technology and manufacturing company focused on coding, marking, bag counting, machine vision and production-line automation.
            </p>
            <p>
              We develop solutions for industries where accurate product identification, reliable printing, production counting and statutory traceability are essential.
            </p>

            {/* Expertise Formula */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 shadow-lg">
              <div className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold mb-2">
                Our Multidisciplinary Engineering Core:
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-white">
                <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800 text-cyan-300">Industrial Printing</span>
                <span className="text-slate-600">+</span>
                <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800 text-blue-300">Electronics</span>
                <span className="text-slate-600">+</span>
                <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800 text-orange-300">Automation</span>
                <span className="text-slate-600">+</span>
                <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800 text-emerald-300">Machine Vision</span>
                <span className="text-slate-600">+</span>
                <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800 text-indigo-300">Software</span>
                <span className="text-slate-600">+</span>
                <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800 text-amber-300">Line Integration</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
            <div className="text-[10px] font-mono text-orange-400 font-bold uppercase tracking-widest">
              The Journey & Purpose
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Industrial manufacturers have traditionally depended on imported printing equipment from China and Europe, along with overpriced proprietary consumables and delayed overseas spare parts.
            </p>
            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 flex items-center gap-2">
                <span className="text-orange-400 font-bold">✓</span> Build the technology in India
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 flex items-center gap-2">
                <span className="text-orange-400 font-bold">✓</span> Manufacture critical components in India
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 flex items-center gap-2">
                <span className="text-orange-400 font-bold">✓</span> Support the customer locally in India
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 flex items-center gap-2">
                <span className="text-orange-400 font-bold">✓</span> Give customers consumable & operational freedom
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Indian Manufacturing */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold">
              Our Manufacturing Philosophy
            </span>
            <h3 className="text-2xl font-bold text-white mt-1 tracking-tight">
              Designed in India. Manufactured for Industrial Reliability.
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              We are not simply assembling imported equipment. Our focus is on developing and manufacturing core systems and critical components in India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPANY_PHILOSOPHY.pillars.map((pil, idx) => (
              <div 
                key={idx} 
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-orange-500/40 hover:bg-slate-900/90 transition-all shadow-lg"
              >
                <div className="text-base font-bold text-white mb-2 flex items-center gap-2 font-mono">
                  <span className="text-orange-400">0{idx + 1}.</span>
                  <span>{pil.label}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {pil.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Local Manufacturing Scope */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 mb-16 shadow-xl">
          <h4 className="text-[10px] font-bold font-mono text-slate-300 uppercase tracking-widest mb-4">
            What We Engineer & Manufacture Locally in India:
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              'Printing controllers & PCBs',
              'Control electronics & power units',
              'Machine assemblies & mounts',
              'Bag counting & encoder systems',
              'AI vision camera brackets & rigs',
              'Conveyor interlock relays',
              'Critical spare components',
              'Application-specific chutes & guides'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vision for the Industry Transformation */}
        <div className="rounded-2xl bg-slate-900 border border-orange-500/30 p-6 sm:p-8 mb-16 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold">
              Industry Transformation
            </span>
            <h3 className="text-2xl font-bold text-white mt-1 tracking-tight">
              Our Vision for the Indian Industry
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3 text-center">
            {[
              { from: 'Imported Equipment', to: 'Indian Innovation' },
              { from: 'Manual Inspection', to: 'Intelligent Detection' },
              { from: 'Simple Printing', to: 'Printing Assurance' },
              { from: 'Conventional Counting', to: 'AI-Based Monitoring' },
              { from: 'Closed Systems', to: 'Open Technology' }
            ].map((t, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">From</div>
                  <div className="text-xs font-bold text-slate-400 line-through mt-0.5">{t.from}</div>
                </div>
                <div className="my-2 text-orange-400 text-xs font-bold font-mono">↓ TO</div>
                <div>
                  <div className="text-sm font-bold text-white">{t.to}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
              Guiding Principles
            </span>
            <h3 className="text-2xl font-bold text-white mt-1 tracking-tight">Our Values</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMPANY_PHILOSOPHY.values.map((v, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg">
                <div className="text-sm font-bold text-orange-400 font-mono mb-2">{v.title}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
