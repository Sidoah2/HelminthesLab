import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronLeft,
  MapPin,
  Bone,
  Activity,
  Stethoscope,
  Terminal,
  AlertCircle,
  LucideCircleSlash,
  BookOpen,
  Info,
  Layers,
  ArrowRight,
  ShieldAlert,
  X,
  Maximize2
} from 'lucide-react';
import { nematodes } from '../data/nematodes';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NematodeDetail = () => {
  const { id } = useParams();
  const nematode = nematodes.find(n => n.id === parseInt(id));
  const containerRef = useRef(null);
  const gridRef = useRef(null);
  const lightboxRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (nematode) {
      window.scrollTo(0, 0);

      const ctx = gsap.context(() => {
        gsap.fromTo('.detail-anim',
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: 'power4.out', clearProps: 'all' }
        );

        if (gridRef.current) {
          gsap.from(".image-card", {
            scale: 0.9,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 85%",
            }
          });
        }

        gsap.from(".source-item", {
          x: -20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".sources-section",
            start: "top 85%",
          }
        });
      }, containerRef);

      return () => ctx.revert();
    }
  }, [nematode]);

  useEffect(() => {
    if (selectedImage) {
      gsap.fromTo(lightboxRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      );
      gsap.fromTo(".lightbox-img",
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, delay: 0.1, ease: "expo.out" }
      );
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [selectedImage]);

  const closeLightbox = () => {
    gsap.to(lightboxRef.current, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => setSelectedImage(null)
    });
  };

  if (!nematode) return (
    <div className="min-h-screen pt-40 px-6 text-center bg-black">
      <LucideCircleSlash className="w-16 h-16 mx-auto mb-8 text-white/10 animate-pulse" />
      <h2 className="text-4xl font-black uppercase tracking-tighter mb-8 italic text-white">Registry Node Not Found</h2>
      <Link to="/nematodes" className="btn-primary inline-block text-white">Return to Registry</Link>
    </div>
  );

  return (
    <div ref={containerRef} className="min-h-screen pt-28 sm:pt-40 pb-20 sm:pb-40 bg-black text-white selection:bg-emerald-500 selection:text-black">
      {/* Lightbox Overlay */}
      {selectedImage && (
        <div 
          ref={lightboxRef}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10 cursor-zoom-out"
          onClick={closeLightbox}
        >
          <button 
            className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
          >
            <X size={32} />
          </button>
          
          <div className="absolute top-8 left-8 flex items-center gap-4 text-emerald-500 font-black uppercase tracking-[0.5em] text-[10px]">
            <Terminal size={14} className="animate-pulse" />
            MICROSCOPY_ZOOM // {selectedImage.type.toUpperCase()}
          </div>

          <div className="relative w-full h-full flex flex-col items-center justify-center gap-8 pointer-events-none">
            <img 
              src={selectedImage.src} 
              alt={selectedImage.label}
              className="lightbox-img max-w-full max-h-[80vh] object-contain border border-white/10 shadow-[0_0_100px_rgba(6,182,212,0.1)]"
            />
            <div className="text-center space-y-2">
              <h4 className="text-2xl sm:text-4xl font-black italic uppercase tracking-tighter text-white">
                {nematode.name}
              </h4>
              <p className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-[10px]">
                {selectedImage.label} // HIGH_FIDELITY_SPECIMEN
              </p>
            </div>
          </div>
          
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[8px] font-black uppercase tracking-[1em] text-white/20">
            SCIENTIFIC_VISUAL_INTERFACE_v4
          </div>
        </div>
      )}

      {/* Background decoration */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] sm:bg-[size:60px_60px]" />
      </div>

      <div className="container mx-auto relative z-10">
        <Link to="/nematodes" className="inline-flex items-center gap-4 text-emerald-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-12 sm:mb-20 group hover:text-white transition-all ml-4 sm:ml-0">
          <div className="p-2 border border-emerald-500/30 group-hover:bg-emerald-500 group-hover:text-black transition-all">
            <ChevronLeft size={16} />
          </div>
          Exit Registry Sheet
        </Link>

        {/* Scientific Header */}
        <div className="detail-anim border-l-2 border-emerald-500/20 pl-8 mb-24 sm:mb-32">
          <div className="flex items-center gap-4 text-emerald-500 font-bold text-[8px] sm:text-[10px] uppercase tracking-[0.5em] mb-6">
            <Terminal size={14} className="animate-pulse" />
            Verified Taxon Sheet // ID_{nematode.id.toString().padStart(4, '0')}
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-[10rem] font-black mb-8 leading-[0.8] tracking-tighter italic uppercase text-white">
            {nematode.name.split(' ').map((word, i) => (
              <span key={i} className={i === 0 ? "block" : "block text-white/20 not-italic"}>{word} </span>
            ))}
          </h1>

          <div className="flex flex-wrap gap-4 sm:gap-6">
            <div className="px-4 sm:px-8 py-2 sm:py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[9px] sm:text-[11px] font-black uppercase tracking-widest">
              {nematode.classification?.family || 'N/A'}
            </div>
            <div className="px-4 sm:px-8 py-2 sm:py-3 bg-white/5 border border-white/10 text-white/40 text-[9px] sm:text-[11px] font-black uppercase tracking-widest">
              ANIMALIA // {nematode.classification?.order || 'N/A'}
            </div>
            {nematode.host && (
              <div className="px-4 sm:px-8 py-2 sm:py-3 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[9px] sm:text-[11px] font-black uppercase tracking-widest">
                HOST // {nematode.host.toUpperCase()}
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Image System */}
        <div className="mb-32 sm:mb-48">
          <div className="flex items-center gap-4 text-emerald-500 font-bold text-[10px] uppercase tracking-[0.5em] mb-12 ml-4 sm:ml-0">
            <Layers size={18} />
            Visual_Atlas // {nematode.images?.length || 0} Assets
          </div>
          
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {nematode.images?.map((img, idx) => (
              <div key={idx} className="image-card group relative">
                <div 
                  className="glass-card p-2 border-white/5 bg-white/[0.01] relative overflow-hidden transition-all duration-500 hover:border-emerald-500/30 cursor-zoom-in"
                  onClick={() => setSelectedImage(img)}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                    <img
                      src={img.src}
                      alt={img.label}
                      className="w-full h-full object-contain transition-all duration-1000 group-hover:scale-110 grayscale hover:grayscale-0"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1200&auto=format&fit=crop';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                       <Maximize2 size={24} className="text-emerald-500 opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500" />
                    </div>
                  </div>
                  <div className="p-4 bg-black/40 backdrop-blur-md border-t border-white/5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/60">
                        {img.label}
                      </span>
                      <span className="text-[8px] font-bold text-emerald-500/40 uppercase">
                        {img.type.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )) || (
                <div className="col-span-full py-20 border border-white/5 bg-white/[0.01] text-center italic text-white/20">
                  No visual assets registered for this taxon.
                </div>
              )}
          </div>
        </div>

        {/* Technical Data Sheets */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-32 sm:mb-48">
          <div className="lg:col-span-4 space-y-8">
            {/* Classification & Biometrics */}
            <div className="detail-anim space-y-1">
              <div className="p-8 bg-zinc-900/50 border border-white/5 hover:bg-zinc-900 transition-colors">
                <div className="flex items-center gap-3 mb-6 text-emerald-500 opacity-50">
                  <MapPin size={16} />
                  <span className="text-[9px] font-black uppercase tracking-widest text-white">Localisation</span>
                </div>
                <p className="text-xl sm:text-2xl font-black italic uppercase tracking-tighter leading-tight whitespace-pre-line">
                  {nematode.location}
                </p>
              </div>

              <div className="p-8 bg-zinc-900/50 border border-white/5 hover:bg-zinc-900 transition-colors">
                <div className="flex items-center gap-3 mb-6 text-blue-500 opacity-50">
                  <Bone size={16} />
                  <span className="text-[9px] font-black uppercase tracking-widest text-white">Dimensions</span>
                </div>
                <div className="space-y-4">
                  {nematode.dimensions?.male && (
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <span className="text-[9px] font-bold text-white/30 uppercase">Male</span>
                      <p className="text-sm sm:text-lg font-black italic text-emerald-500">{nematode.dimensions.male}</p>
                    </div>
                  )}
                  {nematode.dimensions?.female && (
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <span className="text-[9px] font-bold text-white/30 uppercase">Female</span>
                      <p className="text-sm sm:text-lg font-black italic text-blue-500">{nematode.dimensions.female}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* New Block: Alternatives Thérapeutiques */}
            {nematode.alternativesTherapeutiques && (
              <div className="detail-anim p-8 bg-zinc-900/50 border border-white/5 hover:border-emerald-500/30 transition-all group">
                <div className="flex items-center gap-3 mb-6 text-emerald-500 opacity-50 group-hover:opacity-100 transition-opacity">
                  <ShieldAlert size={16} />
                  <span className="text-[9px] font-black uppercase tracking-widest text-white">Alternatives Thérapeutiques</span>
                </div>
                <p className="text-sm sm:text-base text-white/50 leading-relaxed italic font-medium whitespace-pre-line">
                  {nematode.alternativesTherapeutiques}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-8 space-y-12">
            <div className="detail-anim space-y-8">
              <div>
                <div className="flex items-center gap-4 text-emerald-500 uppercase font-black text-[10px] tracking-[0.3em] border-b border-white/5 pb-4 mb-8">
                  <Activity size={18} />
                  Description & Morphologie
                </div>
                <p className="text-xl sm:text-2xl text-white/40 leading-relaxed italic font-medium whitespace-pre-line border-l border-emerald-500/10 pl-8">
                  {nematode.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/20 flex items-center gap-2">
                    <ArrowRight size={12} className="text-emerald-500" /> Pathogénie
                  </div>
                  <p className="text-white/40 text-base sm:text-lg leading-relaxed italic font-medium whitespace-pre-line bg-white/[0.01] p-6 border border-white/5">
                    {nematode.pathogenesis}
                  </p>
                </div>
                <div className="space-y-6">
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/20 flex items-center gap-2">
                    <ArrowRight size={12} className="text-blue-500" /> Diagnostic
                  </div>
                  <p className="text-white/40 text-base sm:text-lg leading-relaxed italic font-medium whitespace-pre-line bg-white/[0.01] p-6 border border-white/5">
                    {nematode.diagnosis}
                  </p>
                </div>
              </div>
            </div>

            <div className="detail-anim">
              <div className="p-8 sm:p-12 border border-yellow-500/10 bg-yellow-500/[0.01] flex flex-col sm:flex-row items-center sm:items-start gap-8">
                <div className="w-12 h-12 shrink-0 bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-yellow-500 opacity-50" />
                </div>
                <div>
                  <h4 className="font-black text-[9px] uppercase tracking-[0.5em] text-yellow-500/60 mb-4 italic">Regulatory_Protocol</h4>
                  <p className="text-white/30 text-base sm:text-lg leading-relaxed italic font-medium whitespace-pre-line">
                    La validation taxonomique nécessite une confirmation immédiate en laboratoire via les protocoles McMaster pour finaliser l'intervention pharmacologique.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sources & Credits Section */}
        <div className="sources-section mt-32 sm:mt-60 pt-20 border-t border-white/5 detail-anim">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 text-emerald-500 font-bold text-[10px] uppercase tracking-[0.5em] mb-8">
                <BookOpen size={18} />
                Sources & Credits
              </div>
              <h3 className="text-4xl sm:text-5xl font-black italic tracking-tighter uppercase mb-6">
                SCIENTIFIC <br /> <span className="text-white/20 not-italic">REFERENCES.</span>
              </h3>
              <p className="text-white/30 text-sm leading-relaxed max-w-sm italic">
                Our database is compiled from peer-reviewed veterinary literature and clinical diagnostic libraries.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="mt-1 p-2 bg-white/5 border border-white/10 group-hover:border-emerald-500/50 transition-colors">
                      <Layers size={14} className="text-emerald-500" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-4 flex items-center gap-2">
                        <ArrowRight size={10} /> Literature_Nodes
                      </div>
                      <ul className="text-xs text-white/40 space-y-3">
                        {nematode.sources?.map((s, i) => (
                          <li key={i} className="source-item flex items-start gap-2">
                            <span className="text-emerald-500/50">•</span> {s}
                          </li>
                        )) || (
                            <li className="italic text-white/20">No sources registered for this taxon.</li>
                          )}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="mt-1 p-2 bg-white/5 border border-white/10 group-hover:border-blue-500/50 transition-colors">
                      <Info size={14} className="text-blue-500" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-4 flex items-center gap-2">
                        <ArrowRight size={10} /> Institutional_Notice
                      </div>
                      <div className="p-6 bg-white/[0.01] border border-white/5">
                        <p className="text-[10px] leading-relaxed text-white/30 italic">
                          <span className="text-emerald-500 font-bold">ANTI-PLAGIARISM NOTICE:</span> <br /><br />
                          All images and clinical data are used strictly for scientific and educational purposes within this research-grade platform.
                          Sources are credited to their respective authors and institutions as per fair use academic standards.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NematodeDetail;
