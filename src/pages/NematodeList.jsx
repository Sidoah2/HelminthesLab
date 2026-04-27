import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Microscope, MapPin, Bone, Activity } from 'lucide-react';
import { nematodes } from '../data/nematodes';
import gsap from 'gsap';

const NematodeList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('All');
  const containerRef = useRef(null);

  useEffect(() => {
    // Initial entry animation
    gsap.from('.nematode-card', {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'all'
    });
  }, []);

  const filteredNematodes = nematodes.filter(n => {
    const matchesSearch = n.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = filterLocation === 'All' || n.location === filterLocation;
    return matchesSearch && matchesLocation;
  });

  const locations = ['All', ...new Set(nematodes.map(n => n.location))];

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 px-6 container mx-auto" ref={containerRef}>
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 lg:gap-6 mb-16 sm:mb-20">
        <div>
          <h1 className="text-5xl sm:text-7xl font-black mb-4 uppercase tracking-tighter italic leading-none">Nematode Registry</h1>
          <p className="text-white/40 font-medium text-lg italic max-w-lg">Unified classification of ovine parasitic organisms and taxonomic datasets.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <div className="relative flex-grow sm:flex-grow-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
            <input
              type="text"
              placeholder="QUERY SPECIES..."
              className="w-full sm:w-64 bg-white/5 border border-white/10 px-12 py-4 text-[10px] uppercase font-black tracking-widest text-white focus:outline-none focus:border-emerald-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative flex-grow sm:flex-grow-0">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
            <select
              className="w-full sm:w-48 bg-white/5 border border-white/10 px-12 py-4 appearance-none text-[10px] uppercase font-black tracking-widest text-white focus:outline-none focus:border-emerald-500 transition-all"
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
            >
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filteredNematodes.length === 0 ? (
        <div className="text-center py-40 glass-card bg-white/[0.01] border-dashed border-white/10 flex flex-col items-center">
          <Microscope className="w-20 h-20 text-white/5 mb-10" />
          <h3 className="text-3xl font-black uppercase tracking-tighter italic mb-4">No Data Correlation</h3>
          <p className="text-white/20 font-medium italic">Adjust query parameters to expand taxonomic search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 shadow-2xl shadow-emerald-500/5">
          {filteredNematodes.map((n) => (
            <Link
              key={n.id}
              to={`/nematodes/${n.id}`}
              className="nematode-card group relative block overflow-hidden bg-black border border-white/5"
            >
              <div className="aspect-[16/10] overflow-hidden relative border-b border-white/5">
                <img 
                  src={n.images?.[0]?.src || n.image} 
                  alt={n.name}
                  className="w-full h-full object-contain transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-100"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800&auto=format&fit=crop';
                  }}
                />
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 border border-white/10 text-[9px] font-black uppercase tracking-widest text-emerald-400">
                  {n.host}
                </div>
              </div>
              
              <div className="p-8 sm:p-12 transition-all duration-500 group-hover:bg-emerald-500">
                <div className="mb-8">
                  <h3 className="text-3xl font-black transition-colors uppercase tracking-tighter leading-none mb-4 text-white group-hover:text-black italic">{n.name}</h3>
                  <p className="text-[10px] text-white/30 group-hover:text-black/50 font-black uppercase tracking-widest">{n.classification.family}</p>
                </div>
                
                <div className="flex items-center gap-8 text-[9px] font-black uppercase tracking-widest text-white/20 group-hover:text-black/40 mb-10">
                  <div className="flex items-center gap-2">
                    <MapPin size={12} className="text-emerald-500 group-hover:text-black" />
                    {n.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Bone size={12} className="text-blue-500 group-hover:text-black" />
                    {n.dimensions.female || n.dimensions.male}
                  </div>
                </div>
                
                <p className="text-white/40 group-hover:text-black/70 text-sm line-clamp-2 leading-relaxed mb-10 italic">
                  {n.description}
                </p>
                
                <div className="pt-8 border-t border-white/5 group-hover:border-black/10 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500 group-hover:text-black">
                  <span>Explore Terminal</span>
                  <Activity size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default NematodeList;
