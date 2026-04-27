import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Stethoscope, 
  ChevronRight, 
  Activity, 
  Search, 
  X, 
  AlertTriangle, 
  Cpu, 
  Terminal, 
  LucideCircleSlash, 
  Globe, 
  Calendar, 
  Baby,
  Download
} from 'lucide-react';
import { nematodes } from '../data/nematodes';
import { symptomToNematode } from '../data/symptomToNematode';
import { epidemiologyData } from '../data/epidemiologyData';
import gsap from 'gsap';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Diagnosis = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isLaunched, setIsLaunched] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Epidemiology Filters
  const [region, setRegion] = useState('North');
  const [season, setSeason] = useState('Spring');
  const [age, setAge] = useState('Lamb');

  const containerRef = useRef(null);
  const resultsRef = useRef(null);

  const confidencePoints = {
    'very high': 4,
    'high': 3,
    'medium': 2,
    'low': 1
  };

  useEffect(() => {
    gsap.fromTo(".diagnosis-container",
      { opacity: 0, scale: 0.98 },
      { opacity: 1, scale: 1, duration: 1.2, ease: "expo.out" }
    );
  }, []);

  const filteredSymptomsList = useMemo(() => {
    return symptomToNematode.filter(s =>
      s.symptom.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !selectedSymptoms.some(sel => sel.symptom === s.symptom)
    );
  }, [searchTerm, selectedSymptoms]);

  const toggleSymptom = (symptomObj) => {
    if (selectedSymptoms.find(s => s.symptom === symptomObj.symptom)) {
      setSelectedSymptoms(prev => prev.filter(s => s.symptom !== symptomObj.symptom));
    } else {
      setSelectedSymptoms(prev => [...prev, symptomObj]);
    }
  };

  const calculateDiagnosis = () => {
    if (selectedSymptoms.length === 0) return;

    setIsScanning(true);
    setScanProgress(0);
    setIsLaunched(false);

    const tl = gsap.timeline({
      onUpdate: () => setScanProgress(Math.round(tl.progress() * 100)),
      onComplete: () => {
        setIsScanning(false);
        setIsLaunched(true);
        processResults();
      }
    });

    tl.to({}, { duration: 2.5 });
  };

  const processResults = () => {
    const nematodeScores = {};
    const nematodeMatches = {};
    
    // Get Epidemiology Multiplier
    const epiSource = epidemiologyData.find(e => e.region === region && e.season === season && e.age === age) || epidemiologyData[0];
    const epiRisks = epiSource.risks;

    selectedSymptoms.forEach(sel => {
      const points = confidencePoints[sel.confidence] || 1;
      sel.nematodes.forEach(name => {
        // Base score from symptoms
        let pointsToAdd = points;
        
        // Multiply by epidemiology risk if available
        if (epiRisks[name]) {
            pointsToAdd *= (1 + epiRisks[name]);
        }

        nematodeScores[name] = (nematodeScores[name] || 0) + pointsToAdd;
        
        if (!nematodeMatches[name]) nematodeMatches[name] = [];
        nematodeMatches[name].push({ symptom: sel.symptom, confidence: sel.confidence });
      });
    });

    const totalPossiblePoints = selectedSymptoms.length * 4; // Max possible points per symptom

    const rankedResults = Object.keys(nematodeScores).map(name => {
      const nematodeInfo = nematodes.find(n => n.name === name) || {
        name,
        image: '/images/helminth-parasite-microscope.jpg',
        classification: { family: 'Unclassified' }
      };
      
      // Calculate normalized score (max capped at 98% for realism)
      const rawScore = (nematodeScores[name] / (totalPossiblePoints * 2)) * 100;
      const score = Math.min(98, Math.max(5, rawScore));

      return {
        ...nematodeInfo,
        score,
        matches: nematodeMatches[name]
      };
    })
      .sort((a, b) => b.score - a.score);

    setResults(rankedResults);

    setTimeout(() => {
      gsap.fromTo('.result-card',
        { y: 100, opacity: 0, rotateX: -20, perspective: 1000 },
        { y: 0, opacity: 1, rotateX: 0, stagger: 0.1, duration: 1.2, ease: "power4.out" }
      );
    }, 50);
  };

  const generatePDF = async () => {
    const element = resultsRef.current;
    const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#000' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.setFillColor(0, 0, 0);
    pdf.rect(0, 0, pdfWidth, pdf.internal.pageSize.getHeight(), 'F');
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`HelminthesLab_Report_${new Date().getTime()}.pdf`);
  };

  return (
    <div ref={containerRef} className="diagnosis-container min-h-screen pt-28 sm:pt-40 pb-20 px-6 container mx-auto bg-black text-white">
      {/* Background Scanning Grid */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-scan" />
        <div className="w-full h-full bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative mb-16 sm:mb-24 z-10 lg:pl-10 border-l-2 border-emerald-500/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Cpu className="text-emerald-400 w-8 h-8 sm:w-10 sm:h-10 animate-pulse" />
          </div>
          <div>
            <span className="text-emerald-500 font-black uppercase tracking-[0.5em] text-[8px] sm:text-[10px]">PhD Tier Analytics Hub</span>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none italic">
              EPIDEMIOLOGY <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-white to-white/10">TERMINAL.</span>
            </h1>
          </div>
        </div>
      </div>

      {isScanning ? (
        <div className="fixed inset-0 z-[110] bg-black flex flex-col items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-2xl relative">
            <div className="mb-8 flex justify-between items-end italic font-black uppercase tracking-widest text-emerald-400">
              <div className="flex items-center gap-4">
                <Terminal size={20} />
                <span className="text-xs sm:text-base">Processing_Epidemiology_Risk_Matrix...</span>
              </div>
              <span className="text-4xl">{scanProgress}%</span>
            </div>
            <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-emerald-500 shadow-[0_0_20px_#22d3ee] transition-all duration-100"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10">
          {/* Controls Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-card p-8 sm:p-12 border-white/5 bg-white/[0.01] relative overflow-hidden backdrop-blur-3xl">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
              
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tighter italic mb-10 flex items-center gap-4">
                <Globe className="text-emerald-500" size={24} />
                Environmental Matrix
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                <div className="space-y-3">
                  <label className="text-[9px] font-black uppercase text-white/30 tracking-widest flex items-center gap-2">
                    <Globe size={12} /> Region
                  </label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-[10px] uppercase font-black tracking-widest text-emerald-500 focus:border-emerald-500 outline-none"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    <option>North</option>
                    <option>South</option>
                    <option>East</option>
                    <option>West</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[9px] font-black uppercase text-white/30 tracking-widest flex items-center gap-2">
                    <Calendar size={12} /> Season
                  </label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-[10px] uppercase font-black tracking-widest text-emerald-500 focus:border-emerald-500 outline-none"
                    value={season}
                    onChange={(e) => setSeason(e.target.value)}
                  >
                    <option>Spring</option>
                    <option>Summer</option>
                    <option>Autumn</option>
                    <option>Winter</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[9px] font-black uppercase text-white/30 tracking-widest flex items-center gap-2">
                    <Baby size={12} /> Cohort
                  </label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-[10px] uppercase font-black tracking-widest text-emerald-500 focus:border-emerald-500 outline-none"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  >
                    <option>Lamb</option>
                    <option>Adult</option>
                  </select>
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tighter italic mb-8 flex items-center gap-4">
                <Activity className="text-emerald-500" size={24} />
                Clinical Markers
              </h3>

              <div className="flex flex-wrap gap-2 mb-8 min-h-[50px] p-4 sm:p-6 bg-white/[0.02] border border-white/5">
                {selectedSymptoms.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => toggleSymptom(s)}
                    className="flex items-center gap-3 bg-emerald-500 text-black px-3 py-1.5 sm:px-4 sm:py-2 text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all group"
                  >
                    {s.symptom}
                    <X size={12} className="group-hover:rotate-90 transition-transform" />
                  </button>
                ))}
                {selectedSymptoms.length === 0 && (
                  <div className="flex items-center gap-3 text-white/20 italic text-[10px] uppercase font-bold tracking-widest opacity-50">
                    <LucideCircleSlash size={14} />
                    Awaiting observation input...
                  </div>
                )}
              </div>

              <div className="mb-8">
                <div className="flex items-center gap-4 bg-white/5 border-b border-white/10 px-4 py-2">
                  <Search className="text-white/20" size={18} />
                  <input
                    type="text"
                    placeholder="SEARCH BIOMARKERS..."
                    className="w-full bg-transparent py-4 text-white focus:outline-none placeholder:text-white/10 text-base sm:text-lg font-bold uppercase tracking-widest"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="max-h-[250px] overflow-y-auto space-y-1 mb-10 pr-2 custom-scrollbar">
                {filteredSymptomsList.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => toggleSymptom(s)}
                    className="w-full text-left p-4 sm:p-5 bg-white/[0.01] border border-white/0 hover:border-emerald-500/20 hover:bg-white/[0.03] transition-all group flex justify-between items-center"
                  >
                    <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] group-hover:text-emerald-400 group-hover:translate-x-2 transition-all">
                      {s.symptom}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-20 group-hover:opacity-100 group-hover:bg-emerald-500 group-hover:text-black group-hover:border-transparent transition-all">
                      <ChevronRight size={14} />
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={calculateDiagnosis}
                disabled={selectedSymptoms.length === 0}
                className="w-full bg-emerald-500 text-black font-black uppercase tracking-[0.4em] py-6 sm:py-8 text-[10px] sm:text-xs italic hover:bg-white transition-all shadow-[0_20px_50px_rgba(16,185,129,0.1)] active:scale-95 disabled:opacity-10"
              >
                GENERATE ANALYSIS_
              </button>
            </div>
          </div>

          {/* Visualization Output */}
          <div className="lg:col-span-7">
            {!isLaunched ? (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 sm:p-20 glass-card bg-white/[0.01] border-white/5 relative group border-dashed">
                <Terminal size={56} className="mb-8 text-white/5 group-hover:text-emerald-500/20 transition-colors" />
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tighter italic text-white/20 mb-4">Awaiting Signal...</h3>
                <p className="text-white/10 text-[10px] sm:text-sm font-medium tracking-[0.4em] max-w-xs mx-auto uppercase">
                   ESTABLISH ENVIRONMENTAL PARAMETERS TO ACTIVATE MODULE.
                </p>
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-8 sm:space-y-12" ref={resultsRef}>
                <div className="flex justify-between items-end border-b border-white/5 pb-8 sm:pb-10">
                  <div>
                    <h3 className="text-2xl sm:text-5xl font-black uppercase tracking-tighter italic leading-none mb-4">Analysis Report_</h3>
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Region: {region} // Season: {season} // Cohort: {age}</p>
                  </div>
                  <button 
                    onClick={generatePDF}
                    className="flex items-center gap-3 bg-white/5 hover:bg-emerald-500 hover:text-black border border-white/10 px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    <Download size={14} /> Export PDF
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:gap-8">
                  {results.map((n, i) => (
                    <div key={i} className="result-card glass-card min-h-[350px] sm:h-[420px] flex flex-col sm:flex-row group relative overflow-hidden bg-white/[0.01] border-white/10 hover:border-emerald-500/40 transition-all duration-700">
                      {/* Vertical Status Bar */}
                      <div className="hidden sm:block w-[1px] bg-emerald-500 h-full opacity-30 group-hover:opacity-100 transition-opacity" />

                      <div className="flex-1 flex flex-col">
                        <div className="flex flex-col sm:flex-row flex-1">
                          {/* Image Sector */}
                          <div className="w-full sm:w-1/3 h-48 sm:h-full relative overflow-hidden border-b sm:border-b-0 sm:border-r border-white/5">
                            <img src={n.images?.[0]?.src || n.image} className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" alt="" />
                            <div className="absolute inset-0 bg-black/40 group-hover:opacity-0 transition-opacity" />
                            <div className="absolute top-4 left-4 px-3 py-1 bg-emerald-500 text-black text-[8px] font-black uppercase tracking-widest">
                               PROBABILITY: {Math.round(n.score)}%
                            </div>
                          </div>

                          <div className="flex-1 p-6 sm:p-12 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start mb-8">
                                <div>
                                  <h4 className="text-3xl sm:text-6xl font-black uppercase tracking-tighter italic leading-none mb-3 group-hover:text-emerald-400 transition-colors">{n.name}</h4>
                                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/40">{n.classification.family}</span>
                                </div>
                              </div>

                              <div className="space-y-6">
                                <div>
                                    <span className="text-[8px] font-black uppercase tracking-widest text-white/20 mb-3 block">Matched Clinical Indicators</span>
                                    <div className="flex flex-wrap gap-2">
                                        {n.matches.map((m, j) => (
                                          <span key={j} className="text-[7px] sm:text-[9px] font-black uppercase border border-white/10 px-3 py-1.5 opacity-40 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                                            <div className="w-1 h-1 bg-emerald-500 rounded-full" />
                                            {m.symptom}
                                          </span>
                                        ))}
                                    </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-4 pt-10 border-t border-white/5">
                              <div className="flex justify-between items-end">
                                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Epidemiology Confidence</span>
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, idx) => (
                                        <div key={idx} className={`w-3 h-1 ${idx < Math.round(n.score/20) ? 'bg-emerald-500' : 'bg-white/5'}`} />
                                    ))}
                                </div>
                              </div>
                              <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
                                <div
                                  className="absolute top-0 left-0 h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-[2000ms] ease-out"
                                  style={{ width: `${n.score}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <Link
                          to={`/nematodes/${n.id}`}
                          className="h-16 sm:h-20 bg-white/5 flex items-center justify-center text-[10px] font-black uppercase tracking-[0.5em] hover:bg-emerald-500 hover:text-black transition-all border-t border-white/10"
                        >
                          Access Full Taxonomic Archive <ChevronRight size={16} className="ml-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 sm:p-20 glass-card bg-white/[0.01] border-white/5">
                <AlertTriangle className="w-12 h-12 sm:w-16 sm:h-16 mb-8 text-yellow-500 animate-pulse" />
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter italic mb-6">Matrix Inconsistency_</h3>
                <p className="text-white/40 text-base sm:text-lg font-medium italic max-w-sm">
                  NO TAXONOMIC DATA CORRELATES WITH THE SELECTED ENVIRONMENTAL PARAMETERS.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Diagnosis;
