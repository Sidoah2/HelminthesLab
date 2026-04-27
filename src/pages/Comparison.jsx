import React, { useState, useEffect } from 'react';
import { Layers, X, Plus, AlertCircle, Info, Activity, ShieldAlert, Skull } from 'lucide-react';
import { comparisonData } from '../data/comparisonData';
import gsap from 'gsap';

const Comparison = () => {
  const [selectedOne, setSelectedOne] = useState(comparisonData[0]);
  const [selectedTwo, setSelectedTwo] = useState(comparisonData[1]);

  useEffect(() => {
    gsap.from(".comparison-card", {
      x: (i) => i === 0 ? -50 : 50,
      opacity: 0,
      duration: 1,
      ease: "power4.out"
    });
  }, [selectedOne, selectedTwo]);

  const ComparisonCard = ({ parasite, side }) => (
    <div className="comparison-card glass-card p-8 sm:p-12 border-white/5 bg-white/[0.01] relative overflow-hidden group">
      <div className={`absolute top-0 ${side === 'left' ? 'left-0' : 'right-0'} w-1 h-full bg-emerald-500`} />

      <div className="mb-12">
        <span className="text-emerald-500 font-black uppercase tracking-[0.5em] text-[10px] mb-4 block">Specimen_{side === 'left' ? 'ALPHA' : 'BETA'}</span>
        <select
          className="w-full bg-black border border-white/10 px-6 py-4 text-2xl sm:text-4xl font-black italic uppercase tracking-tighter text-white focus:border-emerald-500 outline-none appearance-none"
          value={parasite.id}
          onChange={(e) => {
            const found = comparisonData.find(d => d.id === e.target.value);
            side === 'left' ? setSelectedOne(found) : setSelectedTwo(found);
          }}
        >
          {comparisonData.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
      </div>

      <div className="space-y-12">
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldAlert size={12} className="text-red-500" /> Severity
            </p>
            <p className="text-2xl font-black italic uppercase tracking-tighter text-red-500">{parasite.severity}</p>
          </div>
          <div>
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Skull size={12} className="text-orange-500" /> Mortality
            </p>
            <p className="text-2xl font-black italic uppercase tracking-tighter">{parasite.mortalityRate}</p>
          </div>
        </div>

        <div>
          <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Anatomical Site</p>
          <p className="text-xl font-bold italic text-white/60">{parasite.site}</p>
        </div>

        <div>
          <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Primary Clinical Markers</p>
          <div className="flex flex-wrap gap-3">
            {parasite.keySymptoms.map((s, i) => (
              <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest italic">{s}</span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Drug Resistance Profile</p>
          <div className={`px-6 py-3 bg-white/5 border border-l-4 ${parasite.drugResistance === 'Very High' ? 'border-l-red-500' : 'border-l-yellow-500'} text-[10px] font-black uppercase tracking-widest`}>
            {parasite.drugResistance} / LEVEL_0{parasite.drugResistance === 'Very High' ? '4' : '2'}
          </div>
        </div>

        <div>
          <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-4">Diagnostic Threshold (EPG)</p>
          <div className="flex items-end gap-4">
            <span className="text-5xl font-black italic leading-none">{parasite.epgThreshold}</span>
            <span className="text-[10px] font-bold text-white/20 mb-1 tracking-widest">UNIT / GRAM</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-28 sm:pt-40 pb-20 px-6 container mx-auto bg-black text-white">
      <div className="relative mb-16 sm:mb-24 lg:pl-10 border-l-2 border-emerald-500/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Layers className="text-emerald-400 w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <div>
            <span className="text-emerald-500 font-black uppercase tracking-[0.5em] text-[8px] sm:text-[10px]">Comparative Parasitology Matrix</span>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none italic">
              SPECIES <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-white to-white/10">COMPARISON.</span>
            </h1>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:flex w-20 h-20 bg-emerald-500 text-black items-center justify-center rounded-none font-black italic text-2xl shadow-[0_0_50px_rgba(16,185,129,0.4)]">
          VS
        </div>
        <ComparisonCard parasite={selectedOne} side="left" />
        <ComparisonCard parasite={selectedTwo} side="right" />
      </div>

      <div className="mt-20 p-12 border border-emerald-500/10 bg-emerald-500/[0.01] flex flex-col md:flex-row items-center gap-12">
        <div className="w-20 h-20 shrink-0 bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <Info className="w-10 h-10 text-emerald-500 opacity-50" />
        </div>
        <div>
          <h4 className="font-black text-xs uppercase tracking-[0.4em] text-emerald-500 mb-4 opacity-70">Scientific Correlation Advisory</h4>
          <p className="text-white/40 text-xl leading-relaxed italic font-medium">
            This comparative matrix identifies divergent clinical presentations and resistance phenotypes to assist in precision pharmacological targeting. Multiple specimen analysis is recommended for regional accuracy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Comparison;
