import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  ExternalLink, 
  ShieldAlert, 
  Building, 
  Cpu, 
  Clock, 
  Wrench,
  AlertCircle
} from 'lucide-react';
import { COMPANY_INFO, INDUSTRIES_LIST } from '../data/companyData';
import { ConsultationFormState } from '../types';

interface ContactSectionProps {
  initialServiceRequirement?: string;
  initialIndustry?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ 
  initialServiceRequirement = '',
  initialIndustry = ''
}) => {
  const [formData, setFormData] = useState<ConsultationFormState>({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    plantLocation: '',
    industry: initialIndustry || 'Cement & Building Materials',
    productBagType: '50kg HDPE / PP Woven Bag',
    productionLineDetails: 'High-speed rotary packer conveyor',
    currentPrinterController: '',
    numberOfLines: '1',
    currentProblemRequirement: initialServiceRequirement 
      ? `Inquiry regarding: ${initialServiceRequirement}` 
      : ''
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'form' | 'challenge'>('form');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Generate formatted WhatsApp message for direct instant chat
  const generateWhatsAppUrl = () => {
    const text = `*Technical Consultation Request - RisingJet Automation Solutions*
• Company: ${formData.companyName || 'Not specified'}
• Contact: ${formData.contactPerson || 'Not specified'}
• Phone: ${formData.phone || 'Not specified'}
• Plant Location: ${formData.plantLocation || 'Not specified'}
• Industry: ${formData.industry}
• Bag/Product Type: ${formData.productBagType}
• Production Lines: ${formData.numberOfLines}
• Current Printer/Controller: ${formData.currentPrinterController || 'None / Evaluating'}
• Requirement/Problem: ${formData.currentProblemRequirement || 'General Inquiry'}`;

    return `https://wa.me/919891860579?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-slate-950 border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest">
            <Phone className="w-3.5 h-3.5" />
            <span>DIRECT FACTORY ASSISTANCE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Let's Build a <span className="text-orange-500">Smarter Production Line</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Have a requirement for MRP & batch printing, AI-based bag counting, centralized MRP management, print verification or industrial automation? Our team is ready to understand your application and develop the right solution.
          </p>
        </div>

        {/* 3 Dedicated Department Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {COMPANY_INFO.departments.map((dept, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-orange-500/40 transition-all flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-orange-400">
                    Department 0{idx + 1}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                  {dept.role}
                </h3>

                <div className="space-y-2 mb-6">
                  <a
                    href={`tel:${dept.phone.replace(/[^0-9+]/g, '')}`}
                    className="flex items-center gap-2 text-base font-mono font-bold text-orange-400 hover:text-orange-300 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>{dept.displayPhone}</span>
                  </a>

                  <a
                    href={`mailto:${dept.email}`}
                    className="flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>{dept.email}</span>
                  </a>
                </div>

                <div className="border-t border-slate-800 pt-4">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-2 font-semibold">
                    Scope of Assistance:
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {dept.scope.map((s, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-orange-400 text-xs leading-none">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800">
                <a
                  href={`https://wa.me/${dept.whatsapp}?text=${encodeURIComponent(`Hello RisingJet ${dept.role}, I would like to inquire about industrial solutions.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Common Production Challenges Callout */}
        <div className="mb-14 p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
          <h3 className="text-base font-bold text-white font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-orange-400" />
            Have a Production Challenge? Talk to our Team:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-300">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <strong className="text-white block mb-1">Replacing Imported Machines?</strong>
              Looking for a robust Indian-manufactured alternative with local spares.
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <strong className="text-white block mb-1">Facing MRP Printing Issues?</strong>
              Adjacent bags missing prints or ink starving mid-shift.
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <strong className="text-white block mb-1">Want to Automate Bag Counting?</strong>
              Need AI vision to separate printed from non-printed bags.
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <strong className="text-white block mb-1">Integrate Belt Protection?</strong>
              Need a controller to trip conveyor belts when printing fails.
            </div>
          </div>
        </div>

        {/* The Consultation Form & Address Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Form */}
          <div className="lg:col-span-8 bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Request a Technical Consultation
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Share your production line parameters. Our engineering team will evaluate and respond within 24 hours.
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-400 bg-orange-950/60 border border-orange-800 px-2.5 py-1 rounded">
                APPLICATION STUDY
              </span>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-950 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-white">Consultation Request Received</h4>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Thank you, <strong className="text-white">{formData.contactPerson || 'Valued Client'}</strong>. Our engineering team has received your production parameters for <strong className="text-orange-400">{formData.companyName || 'your plant'}</strong> and will get in touch shortly.
                </p>

                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send via WhatsApp to Senior Engineer</span>
                  </a>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1">Company Name *</label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      placeholder="e.g. Acme Cement Ltd."
                      value={formData.companyName}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Contact Person Name *</label>
                    <input
                      type="text"
                      name="contactPerson"
                      required
                      placeholder="e.g. Mr. Rajesh Sharma"
                      value={formData.contactPerson}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1">Direct Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Official Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="plant.head@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1">Plant Location (City, State) *</label>
                    <input
                      type="text"
                      name="plantLocation"
                      required
                      placeholder="e.g. Rohtak, Haryana / Patna, Bihar"
                      value={formData.plantLocation}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Industry Vertical *</label>
                    <select
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors"
                    >
                      <option value="Cement & Building Materials">Cement & Building Materials</option>
                      <option value="Fertilizer">Fertilizer Manufacturing</option>
                      <option value="Chemicals & Minerals">Chemicals & Minerals</option>
                      <option value="Food & FMCG">Food & FMCG</option>
                      <option value="Agriculture & Seeds">Agriculture & Agro Products</option>
                      <option value="Packaging & Carton Coding">Packaging & General Manufacturing</option>
                      <option value="Other">Other Industrial Sector</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1">Product / Bag Type</label>
                    <input
                      type="text"
                      name="productBagType"
                      placeholder="e.g. 50kg HDPE woven bag, Kraft paper, Carton"
                      value={formData.productBagType}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Number of Production Lines</label>
                    <select
                      name="numberOfLines"
                      value={formData.numberOfLines}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors"
                    >
                      <option value="1">1 Production Line</option>
                      <option value="2-4">2 to 4 Production Lines</option>
                      <option value="5-10">5 to 10 Production Lines</option>
                      <option value="10+">10+ Multi-Line Facility (Centralized MRP)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1">Current Printer / Controller (If Any)</label>
                    <input
                      type="text"
                      name="currentPrinterController"
                      placeholder="e.g. Videojet, Domino, Markem, or Chinese imported"
                      value={formData.currentPrinterController}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1">Production Line Details / Speed</label>
                    <input
                      type="text"
                      name="productionLineDetails"
                      placeholder="e.g. Rotary packer, 90 bags/min, conveyor belt"
                      value={formData.productionLineDetails}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">
                    Current Problem / Technical Requirement *
                  </label>
                  <textarea
                    rows={3}
                    name="currentProblemRequirement"
                    required
                    placeholder="Describe your requirement: e.g. bags missing print without line stopping, need AI bag counting, need belt-trip interlock, looking to switch to open third-party inks..."
                    value={formData.currentProblemRequirement}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 resize-none transition-colors"
                  />
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 font-sans">
                  💡 <strong>Tip:</strong> You can also share photographs or short video clips of your conveyor line directly via WhatsApp for faster technical feasibility assessment.
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider font-mono flex items-center gap-2 cursor-pointer shadow-lg shadow-orange-950/40 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Technical Consultation</span>
                  </button>

                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-emerald-500/40 text-emerald-400 text-xs font-bold font-mono flex items-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Quick Send via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Corporate & Manufacturing Address Details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5 shadow-xl">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
                  <Building className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-tight">RisingJet Offices & Works</h4>
                  <p className="text-[11px] font-mono text-slate-400">Bihar & Haryana, India</p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-slate-300">
                {/* Manufacturing Plant */}
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div className="leading-relaxed">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold block">
                      Manufacturing Plant
                    </span>
                    <strong className="text-white block font-sans font-bold">
                      RisingJet Automation Solutions Pvt. Ltd.
                    </strong>
                    <span className="text-slate-300">
                      285, Tazia Chowk, Ward No. 01, Araria Basti, Araria, Bihar – 854311, India
                    </span>
                  </div>
                </div>

                {/* Corporate Office */}
                <div className="flex items-start gap-2.5 pt-3 border-t border-slate-800/80">
                  <Building className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div className="leading-relaxed">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
                      Corporate Office
                    </span>
                    <span className="text-slate-300">
                      #307 Tower 8, 3rd Floor The Serenas, Signature Global Infinity, Gurugram, Haryana – 122102, India
                    </span>
                  </div>
                </div>

                {/* Emails */}
                <div className="pt-3 border-t border-slate-800/80 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block">
                    Direct Email Desks
                  </span>
                  <div className="space-y-1 font-mono text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Sales:</span>
                      <a href="mailto:Sales@risingjet.in" className="text-white hover:text-orange-400">Sales@risingjet.in</a>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">R&D / Tech:</span>
                      <a href="mailto:operations@risingjet.in" className="text-white hover:text-orange-400">operations@risingjet.in</a>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Operations:</span>
                      <a href="mailto:risingjet@risingjet.in" className="text-white hover:text-orange-400">risingjet@risingjet.in</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-3 border-t border-slate-800">
                  <GlobeIcon className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400">Official Portal:</span>{' '}
                    <a href="https://risingjet.in" target="_blank" rel="noopener noreferrer" className="font-mono text-white hover:text-orange-400 underline">
                      risingjet.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2 border-t border-slate-800">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400">Production Support Hours:</span>
                    <div className="font-mono text-white">Mon – Sat: 8:00 AM – 8:00 PM IST</div>
                    <div className="text-[10px] text-emerald-400">24/7 Breakdown Hotlines for Installed Plants</div>
                  </div>
                </div>
              </div>

              {/* Pan-India Deployment Badge */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <div className="font-bold text-white font-mono flex items-center gap-1.5 mb-1">
                  <span>🇮🇳</span> Pan-India Field Engineering
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Our service engineers travel directly to plants across North, East, Central, and South India for on-site commissioning, printer retrofitting, and line integration.
                </p>
              </div>
            </div>

            {/* Quick Hotline Card */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-orange-500/30 space-y-3 shadow-xl">
              <span className="text-[10px] font-mono font-bold uppercase text-orange-400 tracking-widest">
                Immediate Urgent Assistance?
              </span>
              <p className="text-xs text-slate-300">
                Call our technical team directly to discuss urgent line stoppages, spare parts dispatch, or feasibility:
              </p>
              <a
                href="tel:+919891860579"
                className="block p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-orange-500/50 text-center text-sm font-mono font-bold text-white hover:text-orange-300 transition-colors"
              >
                📞 +91 98918 60579 / +91 70098 07006
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

function GlobeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg 
      {...props}
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}
