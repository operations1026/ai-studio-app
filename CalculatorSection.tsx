import React, { useState } from 'react';
import { 
  Calculator, 
  IndianRupee, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight,
  AlertOctagon
} from 'lucide-react';

interface CalculatorSectionProps {
  onOpenConsultation: () => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({ onOpenConsultation }) => {
  const [bagsPerHour, setBagsPerHour] = useState<number>(3600); // 60 bags/min = 3600/hr
  const [hoursPerDay, setHoursPerDay] = useState<number>(16); // 2 shifts
  const [bagValue, setBagValue] = useState<number>(380); // e.g. cement ₹380
  const [estimatedMissRate, setEstimatedMissRate] = useState<number>(0.2); // 0.2% missed print / failure rate

  // Math
  const totalBagsDay = bagsPerHour * hoursPerDay;
  const missedBagsDay = Math.round((totalBagsDay * (estimatedMissRate / 100)));
  const monthlyMissedBags = missedBagsDay * 26; // 26 working days
  const potentialMonthlyRiskInr = monthlyMissedBags * bagValue;

  // Open ink consumable savings estimation (typically ₹0.08 saving per bag)
  const monthlyInkSavingsInr = Math.round(totalBagsDay * 26 * 0.08);

  return (
    <section className="py-16 bg-slate-950 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Description & Inputs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest mb-2">
                <Calculator className="w-3.5 h-3.5" />
                <span>PLANT AUDIT & ROI ESTIMATOR</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Calculate the Risk of{' '}
                <span className="text-orange-500">Missed-Print Failures</span>
              </h2>
              <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                When a printer runs dry or nozzle clogs in high-speed lines, how many non-printed bags escape before an operator notices? See how RisingJet's auto belt-trip and open consumables protect your bottom line.
              </p>
            </div>

            <div className="space-y-4 bg-slate-900 p-5 rounded-2xl border border-slate-800 text-xs font-mono shadow-lg">
              <div>
                <div className="flex justify-between text-slate-300 mb-1.5">
                  <span>Line Packaging Speed (Bags/Hour):</span>
                  <span className="text-orange-400 font-bold">{bagsPerHour.toLocaleString()} bags/hr</span>
                </div>
                <input
                  type="range"
                  min={600}
                  max={9000}
                  step={300}
                  value={bagsPerHour}
                  onChange={(e) => setBagsPerHour(Number(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>10 bags/min</span>
                  <span>150 bags/min</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1.5">
                  <span>Daily Production Run Time:</span>
                  <span className="text-orange-400 font-bold">{hoursPerDay} Hours / Day</span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={24}
                  step={2}
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(Number(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>1 Shift (8h)</span>
                  <span>Continuous 3 Shifts (24h)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1.5">
                  <span>Product Value per Bag:</span>
                  <span className="text-cyan-400 font-bold">₹{bagValue} INR</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={2500}
                  step={50}
                  value={bagValue}
                  onChange={(e) => setBagValue(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1.5">
                  <span>Estimated Blind Failure / Jam Rate:</span>
                  <span className="text-rose-400 font-bold">{estimatedMissRate}% of production</span>
                </div>
                <input
                  type="range"
                  min={0.05}
                  max={1.0}
                  step={0.05}
                  value={estimatedMissRate}
                  onChange={(e) => setEstimatedMissRate(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border-2 border-orange-500/40 shadow-2xl shadow-orange-950/20 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Estimated Monthly Impact</span>
                  <h3 className="text-lg font-bold text-white tracking-tight">With vs. Without RisingJet Controller</h3>
                </div>
                <span className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400">
                  <ShieldCheck className="w-5 h-5" />
                </span>
              </div>

              {/* Stats block */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-rose-900/50">
                  <div className="text-[11px] font-mono text-slate-400">Defective Bags at Risk</div>
                  <div className="text-2xl font-mono font-extrabold text-rose-400 mt-1">
                    {monthlyMissedBags.toLocaleString()} <span className="text-xs font-normal text-slate-400">/mo</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">
                    Escapes uninspected without belt-trip relay
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-900/50">
                  <div className="text-[11px] font-mono text-slate-400">Escapes with RisingJet</div>
                  <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-1">
                    0 Bags
                  </div>
                  <div className="text-[10px] text-emerald-400/80 mt-1">
                    Immediate belt trip in &lt;15ms
                  </div>
                </div>
              </div>

              {/* Value protected */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Monthly Shipment Value Protected:</span>
                  <span className="text-base font-extrabold text-white">₹{potentialMonthlyRiskInr.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Estimated Ink Cost Savings (Open Platform):</span>
                  <span className="text-sm font-bold text-emerald-400">+₹{monthlyInkSavingsInr.toLocaleString('en-IN')} /mo</span>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-500 font-sans">
                  *Calculations based on 26 work days/month and typical market consumable differentials.
                </div>
              </div>

              <button
                onClick={onOpenConsultation}
                className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-xs uppercase tracking-wider font-mono transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-950/40"
              >
                <span>Request Custom Production Line Feasibility Report</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
