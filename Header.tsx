import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  Menu, 
  X, 
  ShieldAlert, 
  Cpu, 
  Activity, 
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface HeaderProps {
  onOpenConsultation: () => void;
  onNavigateToSimulator: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation, onNavigateToSimulator }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactDropdown, setContactDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Notification Bar: Industrial Made-in-India & Quick Hotlines */}
      <div className="bg-slate-950/90 border-b border-slate-800 text-xs text-slate-300 px-4 py-1.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold text-orange-400 bg-orange-950/60 border border-orange-800/60 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider">
              <span className="text-sm">🇮🇳</span> Made in India Industrial Automation
            </span>
            <span className="hidden sm:inline text-slate-400 border-l border-slate-800 pl-3 text-[11px]">
              Open-Platform Printing • AI Bag Counting • Belt-Trip Protection
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="hidden xl:flex items-center gap-1.5 text-slate-300 text-[11px] font-medium tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              SYSTEMS ACTIVE
            </span>
            <span className="hidden xl:inline text-slate-800">|</span>
            <a 
              href="tel:+919891860579" 
              className="flex items-center gap-1.5 hover:text-orange-400 transition-colors text-[11px]"
              title="Sales & Business Line"
            >
              <Phone className="w-3 h-3 text-orange-500" />
              <span>Sales: +91 98918 60579</span>
            </a>
            <span className="hidden md:inline text-slate-800">|</span>
            <a 
              href="tel:+917009807006" 
              className="hidden md:flex items-center gap-1.5 hover:text-cyan-400 transition-colors text-[11px]"
              title="R&D & Technical Solutions Line"
            >
              <Phone className="w-3 h-3 text-cyan-400" />
              <span>R&D: +91 70098 07006</span>
            </a>
            <span className="hidden lg:inline text-slate-800">|</span>
            <a 
              href="mailto:Sales@risingjet.in" 
              className="hidden lg:flex items-center gap-1 hover:text-orange-400 transition-colors text-[11px]"
            >
              <Mail className="w-3 h-3 text-slate-400" />
              <span>Sales@risingjet.in</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-slate-950/95 backdrop-blur-md shadow-2xl shadow-black/60 border-b border-slate-800 py-3' 
            : 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
            className="flex items-center gap-3 group text-left"
          >
            <div className="w-9 h-9 rounded bg-orange-600 flex items-center justify-center font-extrabold text-white text-base tracking-wider shadow-lg shadow-orange-950/50 group-hover:bg-orange-500 transition-all border border-orange-500/30">
              RJ
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-white group-hover:text-orange-400 transition-colors">
                  RISINGJET
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-orange-400 bg-orange-950/80 border border-orange-800/70 px-1.5 py-0.2 rounded font-mono">
                  SOLUTIONS
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">
                AUTOMATION SOLUTIONS PVT. LTD.
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-5 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <button 
              onClick={() => scrollTo('technology')} 
              className="hover:text-orange-400 transition-colors cursor-pointer"
            >
              Controller
            </button>
            <button 
              onClick={() => scrollTo('ai-vision')} 
              className="hover:text-orange-400 transition-colors cursor-pointer"
            >
              AI Vision
            </button>
            <button 
              onClick={() => scrollTo('services')} 
              className="hover:text-orange-400 transition-colors cursor-pointer"
            >
              Services (14)
            </button>
            <button 
              onClick={() => scrollTo('difference')} 
              className="hover:text-orange-400 transition-colors cursor-pointer"
            >
              The Difference
            </button>
            <button 
              onClick={() => scrollTo('industries')} 
              className="hover:text-orange-400 transition-colors cursor-pointer"
            >
              Industries
            </button>
            <button 
              onClick={() => scrollTo('about')} 
              className="hover:text-orange-400 transition-colors cursor-pointer"
            >
              About
            </button>
            
            {/* Live Line Simulator Button */}
            <button 
              onClick={onNavigateToSimulator}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-semibold flex items-center gap-1.5 shadow-sm hover:border-cyan-400 transition-all cursor-pointer"
            >
              <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Line Simulator</span>
            </button>
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Quick Contact Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setContactDropdown(!contactDropdown)}
                className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-orange-500/50 text-slate-200 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-orange-400" />
                <span>Call Us</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${contactDropdown ? 'rotate-180' : ''}`} />
              </button>

              {contactDropdown && (
                <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 px-2 pb-1 border-b border-slate-800 mb-2">
                    Direct Engineering Desks
                  </div>
                  <a 
                    href="tel:+919891860579" 
                    className="block p-2 rounded-lg hover:bg-slate-800/80 transition-colors group"
                  >
                    <div className="text-xs text-orange-400 font-semibold">Sales & Quotations</div>
                    <div className="text-sm font-mono text-white font-bold group-hover:text-orange-300">
                      +91 98918 60579
                    </div>
                  </a>
                  <a 
                    href="tel:+917009807006" 
                    className="block p-2 rounded-lg hover:bg-slate-800/80 transition-colors group"
                  >
                    <div className="text-xs text-cyan-400 font-semibold">R&D & Technical Solutions</div>
                    <div className="text-sm font-mono text-white font-bold group-hover:text-cyan-300">
                      +91 70098 07006
                    </div>
                  </a>
                  <a 
                    href="tel:+917009807006" 
                    className="block p-2 rounded-lg hover:bg-slate-800/80 transition-colors group border-t border-slate-800/60 mt-1"
                  >
                    <div className="text-xs text-emerald-400 font-semibold">Operations & Spares Support</div>
                    <div className="text-xs font-mono text-slate-300">
                      +91 70098 07006 / +91 98918 60579
                    </div>
                  </a>
                </div>
              )}
            </div>

            {/* Request Consultation Button */}
            <button 
              id="header-consultation-btn"
              onClick={onOpenConsultation}
              className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-950/40 hover:shadow-orange-950/60 transition-all flex items-center gap-1.5 cursor-pointer border border-orange-500/30"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Get Consultation</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in fade-in">
            <div className="grid grid-cols-2 gap-2 text-xs uppercase tracking-wider font-semibold text-slate-300 pt-2 border-t border-slate-800">
              <button 
                onClick={() => scrollTo('technology')}
                className="text-left py-2 px-3 rounded-lg hover:bg-slate-900 hover:text-orange-400"
              >
                Controller
              </button>
              <button 
                onClick={() => scrollTo('ai-vision')}
                className="text-left py-2 px-3 rounded-lg hover:bg-slate-900 hover:text-orange-400"
              >
                AI Vision
              </button>
              <button 
                onClick={() => scrollTo('services')}
                className="text-left py-2 px-3 rounded-lg hover:bg-slate-900 hover:text-orange-400"
              >
                14 Services
              </button>
              <button 
                onClick={() => scrollTo('difference')}
                className="text-left py-2 px-3 rounded-lg hover:bg-slate-900 hover:text-orange-400"
              >
                The Difference
              </button>
              <button 
                onClick={() => scrollTo('industries')}
                className="text-left py-2 px-3 rounded-lg hover:bg-slate-900 hover:text-orange-400"
              >
                Industries
              </button>
              <button 
                onClick={() => scrollTo('about')}
                className="text-left py-2 px-3 rounded-lg hover:bg-slate-900 hover:text-orange-400"
              >
                About Us
              </button>
            </div>

            <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
              <button 
                onClick={() => { setMobileMenuOpen(false); onNavigateToSimulator(); }}
                className="w-full py-2.5 rounded-lg bg-slate-900 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold flex items-center justify-center gap-2"
              >
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                Launch Live Conveyor Simulator
              </button>

              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenConsultation(); }}
                className="w-full py-2.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-orange-950/40"
              >
                <ShieldAlert className="w-4 h-4" />
                Request Technical Consultation
              </button>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2 mt-1">
                <div className="font-mono font-bold uppercase tracking-wider text-orange-400 text-[11px]">Direct Assistance:</div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sales & Quotes:</span>
                  <a href="tel:+919891860579" className="font-mono text-white font-bold">+91 98918 60579</a>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">R&D / Technical:</span>
                  <a href="tel:+917009807006" className="font-mono text-white font-bold">+91 70098 07006</a>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
