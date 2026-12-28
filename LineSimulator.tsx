import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Eye, 
  Printer, 
  Activity, 
  Zap, 
  Volume2, 
  VolumeX,
  Layers
} from 'lucide-react';

interface BagItem {
  id: number;
  progress: number; // 0 to 100%
  type: 'cement' | 'fertilizer' | 'chemical';
  isDefective: boolean;
  defectReason?: string;
  hasBeenPrinted: boolean;
  hasBeenScanned: boolean;
  status: 'incoming' | 'printing' | 'verifying' | 'verified_good' | 'rejected_trip';
  mrp: string;
  batch: string;
}

export const LineSimulator: React.FC = () => {
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [speedBpm, setSpeedBpm] = useState<number>(90); // bags per minute
  const [bagType, setBagType] = useState<'cement' | 'fertilizer' | 'chemical'>('cement');
  const [beltTripped, setBeltTripped] = useState<boolean>(false);
  const [tripReason, setTripReason] = useState<string | null>(null);
  
  // Counters
  const [totalBags, setTotalBags] = useState<number>(482);
  const [printedBags, setPrintedBags] = useState<number>(479);
  const [nonPrintedBags, setNonPrintedBags] = useState<number>(3);
  
  // Simulated fault injection
  const [faultInjection, setFaultInjection] = useState<'none' | 'ink_empty' | 'printhead_jam' | 'sensor_miss'>('none');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);

  // Active bags on the conveyor
  const [bags, setBags] = useState<BagItem[]>([
    { id: 1, progress: 15, type: 'cement', isDefective: false, hasBeenPrinted: false, hasBeenScanned: false, status: 'incoming', mrp: '₹390.00', batch: 'RJ-B206' },
    { id: 2, progress: 45, type: 'cement', isDefective: false, hasBeenPrinted: true, hasBeenScanned: false, status: 'printing', mrp: '₹390.00', batch: 'RJ-B206' },
    { id: 3, progress: 75, type: 'cement', isDefective: false, hasBeenPrinted: true, hasBeenScanned: true, status: 'verified_good', mrp: '₹390.00', batch: 'RJ-B206' },
  ]);

  const lastSpawnTime = useRef<number>(Date.now());
  const nextId = useRef<number>(4);

  // Audio beeper simulation for industrial alarm
  const playAlarmTone = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      osc.frequency.setValueAtTime(440, audioCtx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    } catch {
      // Ignore audio failure
    }
  };

  // Main animation / conveyor loop
  useEffect(() => {
    if (!isRunning || beltTripped) return;

    const interval = setInterval(() => {
      const step = (speedBpm / 60) * 1.5;

      setBags(prevBags => {
        let lineMustTrip = false;
        let reason = '';

        const updated = prevBags.map(bag => {
          const nextProgress = bag.progress + step;
          let newStatus = bag.status;
          let printed = bag.hasBeenPrinted;
          let scanned = bag.hasBeenScanned;

          // Station 1: Printhead trigger at ~40% progress
          if (nextProgress >= 40 && !printed) {
            if (faultInjection === 'ink_empty') {
              // Failed to print due to ink failure!
              printed = false;
              bag.isDefective = true;
              bag.defectReason = 'Ink System Failure (Low Pressure / Empty)';
            } else if (faultInjection === 'printhead_jam') {
              printed = false;
              bag.isDefective = true;
              bag.defectReason = 'Print-Head Nozzle Failure';
            } else if (faultInjection === 'sensor_miss') {
              printed = false;
              bag.isDefective = true;
              bag.defectReason = 'Adjacent Bag Sensor Desync';
            } else {
              printed = true;
              newStatus = 'printing';
            }
          }

          // Station 2: AI Vision Verification Camera at ~65% progress
          if (nextProgress >= 65 && !scanned) {
            scanned = true;
            if (!printed || bag.isDefective) {
              // DEFECT DETECTED! Must stop belt!
              newStatus = 'rejected_trip';
              lineMustTrip = true;
              reason = bag.defectReason || 'Non-Printed Bag Detected by AI Vision';
            } else {
              newStatus = 'verified_good';
            }
          }

          return {
            ...bag,
            progress: nextProgress,
            hasBeenPrinted: printed,
            hasBeenScanned: scanned,
            status: newStatus
          };
        });

        if (lineMustTrip) {
          setBeltTripped(true);
          setTripReason(reason);
          setNonPrintedBags(n => n + 1);
          setTotalBags(t => t + 1);
          playAlarmTone();
          return updated;
        }

        // Count bags that safely exit past 98%
        const exitingBags = updated.filter(b => b.progress >= 98);
        if (exitingBags.length > 0) {
          exitingBags.forEach(b => {
            if (b.status === 'verified_good') {
              setPrintedBags(p => p + 1);
              setTotalBags(t => t + 1);
            }
          });
        }

        // Filter out completed bags
        const remaining = updated.filter(b => b.progress < 98);

        // Spawn new bags according to conveyor speed
        const now = Date.now();
        const spawnIntervalMs = (60 / speedBpm) * 1000;
        if (now - lastSpawnTime.current > spawnIntervalMs && remaining.length < 5) {
          lastSpawnTime.current = now;
          const shouldInject = faultInjection !== 'none';
          const newBag: BagItem = {
            id: nextId.current++,
            progress: 0,
            type: bagType,
            isDefective: shouldInject,
            defectReason: shouldInject ? getDefectDescription(faultInjection) : undefined,
            hasBeenPrinted: false,
            hasBeenScanned: false,
            status: 'incoming',
            mrp: bagType === 'cement' ? '₹390.00' : bagType === 'fertilizer' ? '₹268.50' : '₹1,450.00',
            batch: `RJ-B${Math.floor(100 + Math.random() * 900)}`
          };
          remaining.push(newBag);
        }

        return remaining;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isRunning, beltTripped, speedBpm, faultInjection, bagType, soundEnabled]);

  const getDefectDescription = (fault: string) => {
    switch (fault) {
      case 'ink_empty': return 'Ink Failure: Empty Cartridge / Starvation';
      case 'printhead_jam': return 'Printhead Electrical / Nozzle Jam';
      case 'sensor_miss': return 'Adjacent Bag Missed Trigger';
      default: return 'Non-Printed Defect';
    }
  };

  const handleResetBelt = () => {
    setBeltTripped(false);
    setTripReason(null);
    setFaultInjection('none');
    // Clear defective bags and reset
    setBags([
      { id: nextId.current++, progress: 10, type: bagType, isDefective: false, hasBeenPrinted: false, hasBeenScanned: false, status: 'incoming', mrp: '₹390.00', batch: 'RJ-B206' },
      { id: nextId.current++, progress: 40, type: bagType, isDefective: false, hasBeenPrinted: true, hasBeenScanned: false, status: 'printing', mrp: '₹390.00', batch: 'RJ-B206' },
    ]);
  };

  const handleClearCounters = () => {
    setTotalBags(0);
    setPrintedBags(0);
    setNonPrintedBags(0);
  };

  return (
    <section id="simulator" className="py-14 bg-slate-900 border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] font-mono font-bold uppercase tracking-widest mb-2">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>INTERACTIVE CONTROLLER DEMO</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              One Controller.{' '}
              <span className="text-orange-500">Complete Printing Protection.</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
              Simulate high-speed bagging conveyor operations. Test how RisingJet's integrated architecture verifies printing in real-time and trips the belt within milliseconds when failures occur.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-colors ${
                soundEnabled 
                  ? 'bg-orange-500/20 border-orange-500/50 text-orange-300' 
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
              title={soundEnabled ? 'Alarm sound on' : 'Alarm sound muted'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-orange-400" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundEnabled ? 'Alarm Sound ON' : 'Alarm Muted'}</span>
            </button>

            <button
              onClick={handleClearCounters}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors uppercase tracking-wider"
            >
              Reset Counters
            </button>
          </div>
        </div>

        {/* Status Alert Banner when Tripped */}
        {beltTripped ? (
          <div className="mb-6 p-4 rounded-xl bg-rose-950/90 border-2 border-rose-500 shadow-xl shadow-rose-950/50 animate-bounce text-white flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-600 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-extrabold text-base tracking-wide flex items-center gap-2">
                  <span>BELT TRIPPED & STOPPED! ALARM ACTIVE</span>
                  <span className="text-xs bg-rose-800 px-2 py-0.5 rounded font-mono">LATENCY &lt; 15ms</span>
                </div>
                <div className="text-xs text-rose-200 mt-0.5">
                  <strong>Triggered Condition:</strong> {tripReason}. RisingJet controller prevented non-printed products from continuing down the line.
                </div>
              </div>
            </div>

            <button
              onClick={handleResetBelt}
              className="px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Acknowledge & Restart Belt</span>
            </button>
          </div>
        ) : (
          <div className="mb-6 p-3 rounded-xl bg-slate-950/80 border border-emerald-500/40 text-xs text-slate-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-mono text-emerald-400 font-bold">NORMAL CLOSED-LOOP OPERATION</span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-400">Detect → Trigger → Verify → Count → Protect</span>
            </div>
            <div className="font-mono text-[11px] text-slate-400 hidden sm:block">
              Conveyor Line Interlock Relay: <strong className="text-emerald-400">ENERGIZED</strong>
            </div>
          </div>
        )}

        {/* Live Conveyor Stage Graphic */}
        <div className="relative bg-slate-950 rounded-2xl border border-slate-800 p-6 overflow-hidden shadow-2xl">
          {/* Header Bar of the Simulation Canvas */}
          <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-800 text-xs font-mono text-slate-400 gap-3">
            <div className="flex items-center gap-4">
              <span>LINE ID: <strong>BAG-PACKER-01</strong></span>
              <span>APPLICATION: <strong className="text-amber-400 uppercase">{bagType} SACKS</strong></span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${beltTripped ? 'bg-rose-500 animate-ping' : isRunning ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                <span className={beltTripped ? 'text-rose-400 font-bold' : isRunning ? 'text-emerald-400' : 'text-amber-400'}>
                  {beltTripped ? 'BELT TRIPPED (INTERLOCKED)' : isRunning ? 'CONVEYOR ACTIVE' : 'CONVEYOR PAUSED'}
                </span>
              </span>
              <span>SPEED: <strong className="text-white">{speedBpm} BPM</strong></span>
            </div>
          </div>

          {/* Physical Line Canvas Visualizer */}
          <div className="relative py-12 px-2 overflow-x-auto min-w-[700px]">
            {/* Upper Workstations Line */}
            <div className="grid grid-cols-4 text-center text-xs font-mono mb-4 text-slate-400">
              <div className="border-r border-slate-800/60 pb-2">
                <div className="text-cyan-400 font-bold flex items-center justify-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> STAGE 1: DETECTION
                </div>
                <div className="text-[10px] text-slate-500">Dual Optical Bag Sensor</div>
              </div>
              <div className="border-r border-slate-800/60 pb-2">
                <div className="text-blue-400 font-bold flex items-center justify-center gap-1">
                  <Printer className="w-3.5 h-3.5" /> STAGE 2: PRINTHEAD
                </div>
                <div className="text-[10px] text-slate-500">Encoder Synchronized TIJ/CIJ</div>
              </div>
              <div className="border-r border-slate-800/60 pb-2">
                <div className="text-amber-400 font-bold flex items-center justify-center gap-1">
                  <Activity className="w-3.5 h-3.5" /> STAGE 3: AI VISION
                </div>
                <div className="text-[10px] text-slate-500">Optical Legibility & Classify</div>
              </div>
              <div className="pb-2">
                <div className="text-rose-400 font-bold flex items-center justify-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> STAGE 4: INTERLOCK
                </div>
                <div className="text-[10px] text-slate-500">Sub-Second Belt Stop Relay</div>
              </div>
            </div>

            {/* Conveyor Belt Track */}
            <div className="relative h-28 bg-slate-900/90 rounded-xl border-2 border-slate-700 overflow-hidden flex items-center">
              {/* Belt Roller Movement Animation */}
              <div 
                className={`absolute inset-0 opacity-20 bg-[repeating-linear-gradient(90deg,#64748b_0px,#64748b_12px,#0f172a_12px,#0f172a_24px)] ${
                  isRunning && !beltTripped ? 'animate-[spin_4s_linear_infinite]' : ''
                }`} 
                style={{ backgroundSize: '24px 100%' }}
              />

              {/* Station Indicators on the Track */}
              {/* Station 1: Sensor Beam at ~20% */}
              <div className="absolute left-[20%] top-0 bottom-0 w-0.5 bg-cyan-400 shadow-[0_0_10px_#22d3ee] z-10 opacity-70">
                <div className="absolute -top-3 -left-2 text-[9px] font-mono text-cyan-400 bg-slate-950 px-1 border border-cyan-500/40 rounded">
                  SENSOR
                </div>
              </div>

              {/* Station 2: Print Head at ~42% */}
              <div className="absolute left-[42%] top-0 bottom-0 w-1 bg-blue-500/80 z-10">
                <div className="absolute -top-4 -left-4 text-[9px] font-mono text-blue-300 bg-slate-950 px-1.5 py-0.5 border border-blue-500/50 rounded flex items-center gap-1">
                  <Printer className="w-2.5 h-2.5" /> JET
                </div>
              </div>

              {/* Station 3: AI Camera at ~65% */}
              <div className="absolute left-[65%] top-0 bottom-0 w-1 bg-amber-400/80 shadow-[0_0_12px_#f59e0b] z-10">
                <div className="absolute -top-4 -left-6 text-[9px] font-mono text-amber-300 bg-slate-950 px-1.5 py-0.5 border border-amber-500/50 rounded flex items-center gap-1">
                  <Eye className="w-2.5 h-2.5" /> AI VISION
                </div>
                {/* Visual Camera Scan Cone */}
                <div className="absolute top-0 bottom-0 -left-6 w-12 bg-amber-400/10 pointer-events-none" />
              </div>

              {/* Station 4: Belt Trip Interlock Gate at ~85% */}
              <div className="absolute left-[85%] top-0 bottom-0 w-1 bg-rose-500/80 z-10">
                <div className="absolute -top-4 -left-6 text-[9px] font-mono text-rose-300 bg-slate-950 px-1.5 py-0.5 border border-rose-500/50 rounded flex items-center gap-1">
                  <ShieldAlert className="w-2.5 h-2.5" /> TRIP
                </div>
              </div>

              {/* Bags Moving Across Conveyor */}
              {bags.map(bag => (
                <div
                  key={bag.id}
                  className="absolute transition-all duration-75 flex flex-col items-center z-20"
                  style={{ left: `calc(${bag.progress}% - 45px)` }}
                >
                  <div 
                    className={`w-24 h-16 rounded-md border p-1.5 shadow-lg flex flex-col justify-between select-none relative ${
                      bag.status === 'rejected_trip'
                        ? 'bg-rose-950/90 border-rose-500 shadow-rose-500/40 animate-pulse'
                        : bag.hasBeenPrinted
                        ? 'bg-slate-800 border-slate-600'
                        : 'bg-slate-900 border-slate-700'
                    }`}
                  >
                    {/* Bag Header Tag */}
                    <div className="flex items-center justify-between text-[8px] font-mono">
                      <span className="font-bold text-slate-300 uppercase">
                        {bag.type === 'cement' ? '50kg HDPE' : bag.type === 'fertilizer' ? '45kg SACK' : '25kg POL'}
                      </span>
                      <span className="text-[7px] text-slate-400">#{bag.id}</span>
                    </div>

                    {/* Printed Area on Bag */}
                    <div className="p-1 rounded bg-slate-950/90 border border-slate-800 text-[8px] font-mono leading-tight">
                      {bag.hasBeenPrinted ? (
                        <div className="text-emerald-300 font-bold">
                          <div>MRP {bag.mrp}</div>
                          <div className="text-[7px] text-slate-300 font-normal">{bag.batch} • EXP 08/28</div>
                        </div>
                      ) : (
                        <div className="text-slate-600 italic text-[7px] text-center py-1">
                          [BLANK BAG / PENDING]
                        </div>
                      )}
                    </div>

                    {/* AI Verification Tag */}
                    <div className="flex items-center justify-between text-[7px] font-mono pt-0.5">
                      {bag.status === 'rejected_trip' ? (
                        <span className="text-rose-400 font-extrabold flex items-center gap-0.5">
                          <AlertTriangle className="w-2.5 h-2.5" /> REJECT TRIP
                        </span>
                      ) : bag.status === 'verified_good' ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                          <CheckCircle2 className="w-2.5 h-2.5" /> AI VERIFIED
                        </span>
                      ) : (
                        <span className="text-slate-500">IN TRANSIT</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Legend */}
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-3 pt-2">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded bg-slate-800 border border-slate-600" />
                  <span>Printed Compliant Bag</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded bg-rose-900 border border-rose-500" />
                  <span>Non-Printed / Tripped Defect</span>
                </span>
              </div>
              <div className="text-slate-500">
                Conveyor Direction: Left → Right [High-Speed Continuous]
              </div>
            </div>
          </div>

          {/* Telemetry Dashboard & Live Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-xs text-slate-400 font-mono">Total Bags Counted</div>
              <div className="text-xl sm:text-2xl font-mono font-extrabold text-white mt-1">
                {totalBags.toLocaleString()}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">AI Vision Total Count</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-emerald-900/40">
              <div className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Printed & Verified
              </div>
              <div className="text-xl sm:text-2xl font-mono font-extrabold text-emerald-400 mt-1">
                {printedBags.toLocaleString()}
              </div>
              <div className="text-[10px] text-emerald-500/80 mt-0.5">
                Yield: {totalBags > 0 ? ((printedBags / totalBags) * 100).toFixed(1) : '100'}%
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-rose-900/50">
              <div className="text-xs text-rose-400 font-mono flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Non-Printed Caught
              </div>
              <div className="text-xl sm:text-2xl font-mono font-extrabold text-rose-400 mt-1">
                {nonPrintedBags.toLocaleString()}
              </div>
              <div className="text-[10px] text-rose-400/80 mt-0.5">0 Escaped to Dispatch</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-amber-900/40">
              <div className="text-xs text-amber-400 font-mono">Interlock Safety Relay</div>
              <div className={`text-sm sm:text-base font-mono font-bold mt-1.5 ${beltTripped ? 'text-rose-400' : 'text-emerald-400'}`}>
                {beltTripped ? 'RELAY OPEN (HALT)' : 'RELAY CLOSED (SAFE)'}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">Response: &lt; 15 ms</div>
            </div>
          </div>
        </div>

        {/* Interactive Controls & Fault Injection Panel */}
        <div className="mt-6 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Operator Simulator Controls & Fault Injection:
              </h3>
              <p className="text-xs text-slate-400">
                Click any fault scenario to observe the RisingJet controller initiate an alarm and trip the line.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsRunning(!isRunning)}
                disabled={beltTripped}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors ${
                  beltTripped 
                    ? 'opacity-50 cursor-not-allowed bg-slate-900 border-slate-800 text-slate-500' 
                    : isRunning
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 hover:bg-amber-500/30'
                    : 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/30'
                }`}
              >
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isRunning ? 'Pause Line' : 'Resume Line'}</span>
              </button>

              {beltTripped && (
                <button
                  onClick={handleResetBelt}
                  className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold font-mono transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset & Restart Belt</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {/* Fault Button 1 */}
            <button
              onClick={() => {
                setFaultInjection('ink_empty');
                if (beltTripped) handleResetBelt();
              }}
              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                faultInjection === 'ink_empty'
                  ? 'bg-amber-950/60 border-amber-500 text-amber-200 ring-1 ring-amber-500'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="text-xs font-bold font-mono flex items-center justify-between">
                <span>1. Ink Starvation / Empty</span>
                <Zap className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Simulates run-out ink cartridge. Controller detects blank bag and trips the belt.
              </p>
            </button>

            {/* Fault Button 2 */}
            <button
              onClick={() => {
                setFaultInjection('printhead_jam');
                if (beltTripped) handleResetBelt();
              }}
              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                faultInjection === 'printhead_jam'
                  ? 'bg-rose-950/60 border-rose-500 text-rose-200 ring-1 ring-rose-500'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="text-xs font-bold font-mono flex items-center justify-between">
                <span>2. Print-Head Jam / Failure</span>
                <Printer className="w-3.5 h-3.5 text-rose-400" />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Simulates nozzle drive error. AI camera catches missing print and initiates line trip.
              </p>
            </button>

            {/* Fault Button 3 */}
            <button
              onClick={() => {
                setFaultInjection('sensor_miss');
                if (beltTripped) handleResetBelt();
              }}
              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                faultInjection === 'sensor_miss'
                  ? 'bg-orange-950/60 border-orange-500 text-orange-200 ring-1 ring-orange-500'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="text-xs font-bold font-mono flex items-center justify-between">
                <span>3. Adjacent Bag Mis-trigger</span>
                <Layers className="w-3.5 h-3.5 text-orange-400" />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Simulates touching bags. Demonstrates why adjacent bag handling algorithms matter.
              </p>
            </button>

            {/* Normal Run Button */}
            <button
              onClick={() => {
                setFaultInjection('none');
                if (beltTripped) handleResetBelt();
              }}
              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                faultInjection === 'none' && !beltTripped
                  ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="text-xs font-bold font-mono flex items-center justify-between">
                <span>4. Normal Continuous Flow</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                100% verified printing. Zero missed bags, uninterrupted high-speed conveyor throughput.
              </p>
            </button>
          </div>

          {/* Configuration Sliders: Speed and Bag Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-900 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-3">
              <span className="text-slate-400 shrink-0 uppercase text-[11px] tracking-wider">Line Speed:</span>
              <input
                type="range"
                min={40}
                max={180}
                step={10}
                value={speedBpm}
                onChange={(e) => setSpeedBpm(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
              <span className="text-orange-400 font-bold shrink-0">{speedBpm} Bags/Min</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-slate-400 shrink-0 uppercase text-[11px] tracking-wider">Product Type:</span>
              <div className="flex items-center gap-2">
                {(['cement', 'fertilizer', 'chemical'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setBagType(type)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-sans font-bold capitalize transition-colors cursor-pointer ${
                      bagType === type 
                        ? 'bg-orange-600 text-white shadow-md shadow-orange-950/40' 
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
