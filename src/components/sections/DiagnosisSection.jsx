import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Zap, Activity, ChartBar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const DiagnosisSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Counter animation
      const counters = document.querySelectorAll('.stat-counter');
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        gsap.to(counter, {
          innerText: target,
          duration: 2,
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counter,
            start: "top 90%",
            toggleActions: "play none none reverse",
          }
        });
      });

      // Card float animation
      gsap.to(".diag-card", {
        y: -30,
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: "sine.inOut",
        stagger: {
          each: 0.5,
          from: "random"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 sm:py-60 relative overflow-hidden bg-black">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-emerald-500/5 blur-[200px] rounded-full opacity-50" />

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 sm:mb-40 gap-16 lg:gap-24">
          <div className="max-w-4xl">
            <span className="text-emerald-500 font-black uppercase tracking-[0.6em] text-[10px] mb-8 block">Integrated Engine</span>
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.8] italic uppercase">
              DIAGNOSTIC <br /> <span className="text-white/20 not-italic">CORE.</span>
            </h2>
          </div>
          <p className="text-white/40 text-lg sm:text-xl max-w-xl italic leading-relaxed font-medium lg:mb-4">
            Deploying high-resolution taxonomic identification vectors across clinical observations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="diag-cards grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 border border-white/5">
            {[
              { icon: <Search />, title: "Instant Scan", stat: "20ms", label: "Query Speed" },
              { icon: <Activity />, title: "Live Pulse", stat: "100%", label: "Uptime" },
              { icon: <Zap />, title: "Engine Sync", stat: "4k", label: "Models" },
              { icon: <ChartBar />, title: "Analytics", stat: "12", label: "Dataset v2" }
            ].map((card, i) => (
              <div key={i} className="diag-card p-8 sm:p-12 bg-black hover:bg-white/[0.04] transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-100 transition-opacity translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500">
                  {React.cloneElement(card.icon, { size: 64, className: "text-emerald-500" })}
                </div>
                <div className="text-4xl sm:text-5xl font-black mb-1 italic text-white flex items-baseline">
                  <span className="stat-counter text-4xl sm:text-5xl" data-target={parseInt(card.stat)}>{card.stat}</span>
                  <span className="text-lg sm:text-xl ml-1">{card.stat.includes('%') ? '%' : card.stat.includes('ms') ? 'ms' : card.stat.includes('k') ? 'k' : ''}</span>
                </div>
                <div className="text-[10px] uppercase font-black tracking-widest text-emerald-500/50 mb-8">{card.label}</div>
                <h4 className="text-lg sm:text-xl font-bold uppercase tracking-wider">{card.title}</h4>
              </div>
            ))}
          </div>

          <div className="diag-content relative">
            <div className="relative group overflow-hidden border border-white/10 p-2 glass-card mb-12">
              <div className="flex flex-col sm:flex-row">
                <img
                  src="/images/ia analysis.jpg"
                  className="w-full sm:w-1/2 h-64 sm:h-80 object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                  alt="Analysis 1"
                />
                <img
                  src="/images/ia analysis-2.jpg"
                  className="w-full sm:w-1/2 h-64 sm:h-80 object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                  alt="Analysis 2"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10">
                <div className="flex items-center gap-4 text-emerald-400">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                  <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em]">Subsystem_Ready // 100% Validated</span>
                </div>
              </div>
            </div>

            <Link to="/diagnosis" className="btn-primary block text-center shadow-2xl shadow-emerald-500/20 py-8 px-6 text-sm">
              Launch Diagnostic Engine
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiagnosisSection;
