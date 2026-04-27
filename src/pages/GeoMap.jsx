import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Map as MapIcon, ShieldAlert, Info, Activity, Database, Terminal, Cpu } from 'lucide-react';
import { mapData } from '../data/mapData';
import gsap from 'gsap';

// helper to fix map size on load
const MapSizer = () => {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 300);
  }, [map]);
  return null;
};

const GeoMap = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.from(".map-reveal", {
      opacity: 0,
      scale: 0.98,
      duration: 1.2,
      ease: "power3.out"
    });
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen pt-28 sm:pt-36 pb-20 px-6 container mx-auto bg-black text-white selection:bg-zinc-700/50">
      {/* Background Static Grid */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none">
        <div className="w-full h-full bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative mb-20 lg:pl-12 border-l-2 border-zinc-500 z-10">
        <div className="flex flex-col sm:flex-row items-center gap-8 mb-6">
          <div className="w-20 h-20 bg-zinc-900 border border-zinc-700 flex items-center justify-center font-black text-white shadow-2xl">
            <Cpu size={36} className="text-zinc-400" />
          </div>
          <div className="text-center sm:text-left">
            <span className="text-zinc-500 font-black uppercase tracking-[0.6em] text-[10px] mb-3 block">PhD Tier Surveillance Node</span>
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black uppercase tracking-tighter leading-none italic text-white flex flex-wrap gap-4 justify-center sm:justify-start">
              GEO <span className="text-zinc-500">SURVEILLANCE_</span>
            </h1>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
        {/* Statistics Sidebar - Black & Grey Theme */}
        <div className="lg:col-span-4 order-2 lg:order-1 h-fit space-y-6">
          <div className="bg-zinc-900/80 backdrop-blur-3xl p-10 border border-zinc-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Database size={120} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter italic mb-12 flex items-center gap-4 text-white">
              <Terminal className="text-zinc-500" size={28} />
              Threat Metrics_
            </h3>
            <div className="space-y-8">
              {mapData.map((region, i) => (
                <div key={i} className="p-8 border border-zinc-800 bg-black/60 hover:bg-zinc-800/40 hover:border-zinc-600 transition-all cursor-pointer group relative overflow-hidden">
                  <div className="absolute left-0 top-0 w-1 h-full bg-zinc-700 group-hover:bg-white transition-all underline-glow" />
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500">{region.region}</span>
                    <div className={`px-3 py-1 text-[8px] font-black uppercase border ${region.riskLevel === 'Critical' ? 'bg-red-500/10 border-red-500/50 text-red-500' : 'bg-zinc-500/10 border-zinc-500/50 text-zinc-400'
                      }`}>
                      {region.riskLevel}
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-5xl font-black italic group-hover:text-white transition-colors tracking-tighter text-zinc-300">{region.prevalence}%</span>
                    <div className="text-right">
                      <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1">Taxon_Match</p>
                      <p className="text-[10px] font-black text-zinc-400 italic max-w-[150px] truncate">{region.topSpecies}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-800 p-10 flex items-center gap-10 shadow-xl group hover:bg-zinc-700 transition-colors">
            <Info className="text-zinc-400 shrink-0 group-hover:text-white transition-colors" size={40} />
            <p className="text-[11px] font-black leading-relaxed italic text-zinc-400 group-hover:text-zinc-200 transition-colors uppercase tracking-[0.2em]">
              LIVE TELEMETRY SYNCHRONIZED ACROSS REGIONAL VETERINARY NODES. LAST_SCAN: 0.12s.
            </p>
          </div>
        </div>

        {/* Map Container - Black & Grey Theme */}
        <div className="lg:col-span-8 map-reveal order-1 lg:order-2">
          <div className="relative bg-zinc-900 border border-zinc-800 shadow-[0_30px_100px_rgba(0,0,0,0.5)] overflow-hidden" style={{ height: '800px', width: '100%', minHeight: '500px' }}>

            {/* Overlay HUD - Tactical Grey */}
            <div className="absolute top-8 left-8 z-[1000] flex flex-col gap-4 pointer-events-none">
              <div className="bg-black/90 backdrop-blur-2xl px-8 py-4 border border-zinc-800 text-[11px] font-black uppercase tracking-[0.4em] text-zinc-300 shadow-2xl">
                SATELLITE_FEED // SECTOR_{mapData[1].region.toUpperCase()}
              </div>
              <div className="bg-zinc-900/90 backdrop-blur-xl px-6 py-2 border border-zinc-800 flex items-center gap-4 w-fit shadow-lg">
                <div className="w-2 h-2 bg-zinc-500 rounded-none animate-pulse" />
                <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">ENCRYPTION: AES_256</span>
              </div>
            </div>

            <MapContainer
              center={[32.0, 3.0]}
              zoom={5}
              className="h-full w-full bg-black grayscale-map"
              zoomControl={false}
            >
              <MapSizer />
              {/* Dark Theme - CartoDB Dark Matter for Grey/Black Look */}
              <TileLayer
                attribution='&copy; CARTO'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />

              {mapData.map((reg) => (
                <Circle
                  key={reg.id}
                  center={reg.coords}
                  radius={reg.prevalence * 1300}
                  pathOptions={{
                    fillColor: reg.riskLevel === 'Critical' ? '#ef4444' : '#52525b',
                    color: reg.riskLevel === 'Critical' ? '#ef4444' : '#a1a1aa',
                    weight: 2,
                    fillOpacity: 0.3,
                    opacity: 0.8
                  }}
                >
                  <Popup closeButton={false}>
                    <div className="p-6 bg-zinc-950 text-white min-w-[200px] border border-zinc-800">
                      <h4 className="text-lg font-black uppercase tracking-tighter italic border-b border-zinc-800 pb-3 mb-4">{reg.region}</h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-zinc-500">
                          <span>Registry Prevalence</span>
                          <span className="text-white text-lg">{reg.prevalence}%</span>
                        </div>
                        <div className={`mt-4 px-4 py-2 text-[10px] font-black uppercase text-center tracking-widest shadow-md border ${reg.riskLevel === 'Critical' ? 'bg-red-500/10 border-red-500 text-red-500' : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                          }`}>
                          {reg.riskLevel} RISK
                        </div>
                      </div>
                    </div>
                  </Popup>
                </Circle>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>

      <style>{`
        .grayscale-map .leaflet-tile-container {
           filter: grayscale(1) contrast(1.2) brightness(0.8) !important;
        }
        .underline-glow {
            box-shadow: 0 0 15px rgba(255,255,255,0.1);
        }
      `}</style>
    </div>
  );
};

export default GeoMap;
