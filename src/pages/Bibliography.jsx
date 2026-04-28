import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Search, Image as ImageIcon, ExternalLink, Bookmark, Filter } from 'lucide-react';
import { bibliography } from '../data/bibliography';
import gsap from 'gsap';
import { useLanguage } from '../context/LanguageContext';

const Bibliography = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bib-header", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });

      // Simple slide up without starting from zero opacity to ensure visibility
      gsap.from(".bib-card", {
        y: 10,
        opacity: 0,
        stagger: 0.05,
        duration: 0.5,
        ease: "power2.out",
        clearProps: "all"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const filteredBib = bibliography.filter(entry =>
    entry.parasite.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.items.some(item =>
      item.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div ref={containerRef} className="min-h-screen pt-32 sm:pt-48 pb-32 px-6 bg-black text-white selection:bg-emerald-500 selection:text-black">
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.05] pointer-events-none">
        <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Academic Header */}
        <div className="bib-header mb-20 sm:mb-32 border-l-2 border-emerald-500 pl-8 sm:pl-12">
          <div className="flex items-center gap-4 text-emerald-500 font-black text-[10px] uppercase tracking-[0.6em] mb-10">
            <BookOpen size={16} />
            {t('nav.bibliography').toUpperCase()}
          </div>
          <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] italic mb-12">
            REFERENCES <br />
            <span className="text-white/20 not-italic">& CREDITS.</span>
          </h1>
          <p className="text-white/40 text-lg sm:text-xl max-w-3xl leading-relaxed italic font-medium">
            Standardized references for morphological diagrams, digital microscopy, and scanning electron microscopy (SEM) utilized across the HelminthesLab diagnostic platform. All sources are cited according to international taxonomic standards.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-20">
          <div className="glass-card p-6 border-white/10 bg-white/[0.02] relative overflow-hidden flex items-center gap-6 group focus-within:border-emerald-500/50 transition-all duration-500">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500/30 group-focus-within:bg-emerald-500 transition-all" />
            <Search className="text-emerald-500 ml-2" size={24} />
            <input
              type="text"
              placeholder="SEARCH BY TAXON OR SOURCE..."
              className="bg-transparent border-none outline-none w-full py-2 text-base sm:text-lg font-bold tracking-widest uppercase placeholder:text-white/5"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* References List */}
        <div className="space-y-24">
          {filteredBib.length > 0 ? (
            filteredBib.map((entry) => (
              <div key={entry.id} className="bib-group">
                <div className="flex items-center gap-6 mb-12">
                  <div className="h-px flex-grow bg-white/10" />
                  <h2 className="text-3xl sm:text-5xl font-black italic text-emerald-400 uppercase tracking-tighter">
                    {entry.parasite}
                  </h2>
                  <div className="h-px flex-grow bg-white/10" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {entry.items.map((item, idx) => (
                    <div key={idx} className="bib-card glass-card p-10 border-white/10 bg-white/[0.03] hover:border-emerald-500/40 hover:bg-white/[0.05] transition-all duration-700 relative group overflow-hidden">
                      {/* Decoration Badge */}
                      <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all" />

                      <div className="flex items-start justify-between mb-8 relative z-10">
                        <div className="flex flex-col gap-1">
                          <span className="text-[11px] font-black uppercase tracking-[0.4em] text-emerald-500">
                            REF_NODE_{String(item.id).toUpperCase()}
                          </span>
                          <span className="text-[9px] font-bold text-white/20 uppercase tracking-widest">
                            INDEX_POS_{idx + 1}
                          </span>
                        </div>
                        <div className="px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400 backdrop-blur-sm">
                          {item.type}
                        </div>
                      </div>

                      <p className="text-white/90 font-medium leading-relaxed mb-8 italic text-xl sm:text-2xl border-l-2 border-emerald-500/20 pl-8 relative z-10">
                        "{item.source}"
                      </p>

                      {item.note && (
                        <div className="pt-8 border-t border-white/10 flex items-start gap-4 relative z-10">
                          <Bookmark size={18} className="text-emerald-500 mt-1 shrink-0" />
                          <p className="text-[11px] sm:text-xs text-white/40 leading-relaxed font-bold uppercase tracking-[0.1em] italic">
                            {item.note}
                          </p>
                        </div>
                      )}

                      <div className="absolute bottom-4 right-6 opacity-0 group-hover:opacity-10 transition-opacity">
                        <ImageIcon size={100} className="text-emerald-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="py-40 text-center opacity-20 flex flex-col items-center">
              <Search size={48} className="mb-6" />
              <p className="text-sm font-black uppercase tracking-[0.4em]">No matching records found in appendix.</p>
            </div>
          )}
        </div>

        {/* Legal Footer */}
        <div className="mt-48 pt-20 border-t border-white/5 text-center">
          <div className="flex justify-center gap-4 mb-10">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <div className="w-1.5 h-1.5 bg-emerald-500/50 rounded-full animate-pulse delay-75" />
            <div className="w-1.5 h-1.5 bg-emerald-500/20 rounded-full animate-pulse delay-150" />
          </div>
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.5em] max-w-3xl mx-auto leading-loose">
            All scientific observations and visual documentations are attributed to their respective authors and institutions as cited above. HelminthesLab strictly adheres to the Creative Commons and Fair Use standards for academic research.
            <br />
            <span className="text-emerald-500/30">LAST_SYSTEM_SYNC: 2026.04.28</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Bibliography;
