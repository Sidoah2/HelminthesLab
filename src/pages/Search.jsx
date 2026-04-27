import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, Filter, X, Microscope, ChevronRight, Dna, Activity } from 'lucide-react';
import { nematodes } from '../data/nematodes';

const Search = () => {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({
    location: '',
  });

  const results = useMemo(() => {
    return nematodes.filter(n => {
      const matchesQuery = !query ||
        n.name.toLowerCase().includes(query.toLowerCase()) ||
        n.description.toLowerCase().includes(query.toLowerCase()) ||
        n.pathogenesis.toLowerCase().includes(query.toLowerCase());
      const matchesLocation = !filters.location || n.location === filters.location;
      return matchesQuery && matchesLocation;
    });
  }, [query, filters]);

  const uniqueLocations = Array.from(new Set(nematodes.map(n => n.location))).filter(Boolean).sort();

  return (
    <div className="min-h-screen pt-28 sm:pt-40 pb-20 px-6 container mx-auto bg-black text-white">
      {/* Search Header */}
      <div className="max-w-5xl mx-auto mb-16 sm:mb-24">
        <div className="flex items-center gap-4 text-emerald-500 font-bold text-[9px] uppercase tracking-[0.6em] mb-8">
          <Activity size={14} className="animate-pulse" />
          Sub-System: Global_Search
        </div>
        <h1 className="text-6xl sm:text-8xl font-black mb-12 tracking-tighter italic uppercase leading-none">
          Direct <br /> <span className="text-white/20 not-italic">Taxon_Query.</span>
        </h1>

        <div className="glass-card p-6 sm:p-10 border-white/5 bg-white/[0.01] relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
          <div className="relative flex items-center gap-6">
            <SearchIcon className="text-emerald-500" size={32} />
            <input
              type="text"
              placeholder="QUERY REGISTRY..."
              className="w-full bg-transparent border-none focus:outline-none text-2xl sm:text-4xl font-black italic uppercase tracking-tighter placeholder:text-white/10 selection:bg-emerald-500 selection:text-black"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-3 bg-white/5 hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-20">
        {/* Filters Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card p-10 border-white/5 bg-white/[0.01]">
            <h3 className="text-xl font-black mb-10 flex items-center gap-4 uppercase tracking-tighter">
              <Filter size={20} className="text-emerald-500" />
              Taxonomic Matrix
            </h3>

            <div className="space-y-10">
              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 block mb-6 px-1 border-l-2 border-white/5">Host organism</label>
                <div className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[10px] font-black tracking-widest uppercase">
                  OVIN (SHEEP) / 100% RELIABILITY
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 block mb-6 px-1 border-l-2 border-white/5">Regional Zone</label>
                <select
                  className="w-full bg-black border border-white/10 px-6 py-4 text-[10px] font-black uppercase tracking-widest text-white focus:border-emerald-500 focus:outline-none transition-all appearance-none"
                  value={filters.location}
                  onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                >
                  <option value="">ALL GEOGRAPHIES</option>
                  {uniqueLocations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results List */}
        <div className="lg:col-span-8">
          <div className="mb-12 flex justify-between items-end border-b border-white/5 pb-8">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">
              Records_Identified: {results.length}
            </span>
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-1 h-3 bg-emerald-500/20 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {results.length > 0 ? (
              results.map(n => (
                <Link
                  key={n.id}
                  to={`/nematodes/${n.id}`}
                  className="group relative block p-8 bg-white/[0.01] border border-white/5 hover:border-emerald-500/50 hover:bg-emerald-500 transition-all duration-500 overflow-hidden"
                >
                  {/* Reveal Grid Decoration */}
                  <div className="absolute inset-x-0 bottom-0 h-[1px] bg-white/5 group-hover:bg-black/20" />

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 relative z-10">
                    <div className="w-20 h-20 shrink-0 bg-black border border-white/10 overflow-hidden relative group-hover:border-black/40">
                      <img src={n.images?.[0]?.src || n.image} className="w-full h-full object-contain grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000" alt="" />
                      <Dna className="absolute inset-0 m-auto text-emerald-500/20 group-hover:text-black/10 group-hover:scale-150 transition-all" />
                    </div>

                    <div className="flex-grow">
                      <h4 className="text-4xl font-black italic uppercase tracking-tighter text-white group-hover:text-black leading-none mb-3 transition-colors">{n.name}</h4>
                      <p className="text-white/30 group-hover:text-black/60 text-xs italic line-clamp-1 transition-colors">{n.description}</p>
                    </div>

                    <div className="flex items-center gap-8 pt-4 sm:pt-0 border-t border-white/5 sm:border-none w-full sm:w-auto">
                      <span className="text-[9px] font-black uppercase tracking-widest px-4 py-2 border border-white/10 text-white/20 group-hover:text-black group-hover:border-black/20 transition-all italic">
                        {n.location}
                      </span>
                      <ChevronRight className="text-white/20 group-hover:text-black group-hover:translate-x-2 transition-all ml-auto" size={24} />
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="py-40 text-center glass-card border-dashed border-white/10 opacity-10 grayscale flex flex-col items-center">
                <Microscope size={64} className="mb-10" />
                <h3 className="text-2xl font-black uppercase tracking-widest italic">Null Correlation</h3>
                <p className="text-sm font-medium mt-4">NO TAXONOMIC RECORDS MATCH THE CURRENT QUERY STRING.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
