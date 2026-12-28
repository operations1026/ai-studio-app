import React, { useState, useMemo } from 'react';
import { 
  Printer, 
  Package, 
  Layers, 
  ShieldCheck, 
  Eye, 
  ScanLine, 
  Network, 
  Cpu, 
  Sliders, 
  Cog, 
  RefreshCw, 
  Wrench, 
  Unlock, 
  Boxes,
  Search,
  ArrowRight,
  CheckCircle2,
  X,
  PhoneCall
} from 'lucide-react';
import { SERVICES_LIST } from '../data/companyData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForQuote }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Printer': return <Printer className="w-5 h-5 text-amber-400" />;
      case 'Package': return <Package className="w-5 h-5 text-amber-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-cyan-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case 'Eye': return <Eye className="w-5 h-5 text-cyan-400" />;
      case 'ScanLine': return <ScanLine className="w-5 h-5 text-cyan-400" />;
      case 'Network': return <Network className="w-5 h-5 text-indigo-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-amber-400" />;
      case 'Sliders': return <Sliders className="w-5 h-5 text-blue-400" />;
      case 'Cog': return <Cog className="w-5 h-5 text-orange-400" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5 text-emerald-400" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-amber-400" />;
      case 'Unlock': return <Unlock className="w-5 h-5 text-emerald-400" />;
      case 'Boxes': return <Boxes className="w-5 h-5 text-orange-400" />;
      default: return <Printer className="w-5 h-5 text-amber-400" />;
    }
  };

  const filteredServices = useMemo(() => {
    return SERVICES_LIST.filter(item => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-950 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest">
              <Boxes className="w-3.5 h-3.5" />
              <span>COMPREHENSIVE CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Our Industrial Automation &{' '}
              <span className="text-orange-500">Printing Services</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              RisingJet provides complete industrial coding, marking, counting and automation services — from application study and system design to installation, commissioning and long-term technical support.
            </p>
          </div>

          {/* Search Bar */}
          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search 14 services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8 text-xs font-mono">
          {[
            { id: 'all', label: 'All Services (14)' },
            { id: 'printing', label: 'MRP & Bag Printing' },
            { id: 'vision', label: 'AI Vision & Counting' },
            { id: 'automation', label: 'Automation & Controllers' },
            { id: 'support', label: 'Spares & Local Support' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-orange-600 text-white font-bold shadow-md shadow-orange-950/40'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 14 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => (
            <div
              key={service.id}
              className="bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between hover:border-orange-500/40 hover:bg-slate-900/90 transition-all group shadow-xl shadow-black/30"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-950/60 border border-orange-800/40 px-2 py-0.5 rounded">
                      SERVICE {service.number}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors mb-2 tracking-tight">
                  {service.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                {/* Key Features preview */}
                <div className="space-y-1.5 mb-6">
                  {service.features.slice(0, 3).map((f, i) => (
                    <div key={i} className="flex items-start gap-2 text-[11px] text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400/80 shrink-0 mt-0.5" />
                      <span className="truncate">{f}</span>
                    </div>
                  ))}
                  {service.features.length > 3 && (
                    <div className="text-[10px] text-slate-500 font-mono pl-5">
                      +{service.features.length - 3} more technical specs
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setActiveModalService(service)}
                  className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer font-mono"
                >
                  <span>Detailed Specs</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-orange-400" />
                </button>

                <button
                  onClick={() => onSelectServiceForQuote(service.title)}
                  className="px-3.5 py-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-600 hover:text-white border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer font-mono"
                >
                  Get Quote
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800">
            <p className="text-slate-400 text-sm">No services matched "{searchQuery}".</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="mt-2 text-xs font-mono text-amber-400 underline"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Engineering Process Banner */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
              Designed Around Your Production Line
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">
              Our 8-Step Engineering & Delivery Process
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              Every production line is different. RisingJet provides application-specific engineering rather than simply supplying standard equipment.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-center">
            {[
              { step: '01', title: 'Application Study' },
              { step: '02', title: 'Technical Design' },
              { step: '03', title: 'Prototype / Dev' },
              { step: '04', title: 'System Integration' },
              { step: '05', title: 'Installation' },
              { step: '06', title: 'Commissioning' },
              { step: '07', title: 'Training' },
              { step: '08', title: 'Technical Support' },
            ].map((p, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center">
                <span className="text-[10px] font-mono font-bold text-amber-400">{p.step}</span>
                <span className="text-xs font-bold text-slate-200 mt-1">{p.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono font-bold text-amber-500 bg-amber-950/80 border border-amber-800 px-2 py-0.5 rounded">
                SERVICE {activeModalService.number}
              </span>
              <span className="text-xs font-mono text-cyan-400 uppercase">
                {activeModalService.category}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">
              {activeModalService.title}
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {activeModalService.fullDesc}
            </p>

            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold mb-3">
                Key Technical Features & Capabilities:
              </h4>
              <div className="space-y-2">
                {activeModalService.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {activeModalService.applications && (
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-2">
                  Target Industrial Applications:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalService.applications.map((app, i) => (
                    <span key={i} className="text-xs font-mono px-2.5 py-1 rounded bg-slate-950 text-cyan-300 border border-cyan-800/40">
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <a
                href="tel:+919891860579"
                className="flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-amber-400"
              >
                <PhoneCall className="w-4 h-4 text-amber-500" />
                <span>Call Sales: +91 98918 60579</span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveModalService(null)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const title = activeModalService.title;
                    setActiveModalService(null);
                    onSelectServiceForQuote(title);
                  }}
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow"
                >
                  Request Technical Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
