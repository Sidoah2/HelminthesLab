import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { nematodes } from '../../data/nematodes';

gsap.registerPlugin(ScrollTrigger);

const NematodesSection = () => {
  const containerRef = useRef(null);
  const zoomRef = useRef(null);
  const tagRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Zoom animation on the main visualization
      gsap.fromTo(zoomRef.current,
        { scale: 1 },
        {
          scale: 1.2,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );

      // Classification label special animation
      gsap.fromTo(tagRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.5,
          ease: "expo.out",
          scrollTrigger: {
            trigger: tagRef.current,
            start: "top 90%",
          }
        }
      );

      // Staggered horizontal list entrance
      gsap.from(".taxon-item", {
        opacity: 0,
        y: 50,
        stagger: 0.1,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".taxon-list",
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      });
      // Taxonomic image reveal
      gsap.fromTo(".taxon-reveal-img",
        { clipPath: "inset(0% 100% 0% 0%)", scale: 1.1 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".taxon-reveal-img",
            start: "top 85%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 sm:py-60 relative bg-black overflow-hidden">
      {/* Background Parallax Visual */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-20 flex flex-col sm:flex-row">
        <img
          ref={zoomRef}
          src="/images/abstract-biology-dna-dark.jpg"
          className="w-full sm:w-1/2 h-1/2 sm:h-full object-cover grayscale"
          alt="Abstract DNA"
        />
        <img
          src="/images/helminth-parasite-microscope-1.jpg"
          className="w-full sm:w-1/2 h-1/2 sm:h-full object-cover grayscale brightness-50"
          alt="Parasite Microscope"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="mb-24 sm:mb-40 max-w-5xl">
          <div ref={tagRef} className="flex items-center gap-4 mb-8 sm:mb-10 overflow-hidden">
            <div className="h-[1px] w-12 sm:w-20 bg-emerald-500 animate-pulse-slow" />
            <span className="text-emerald-400 font-black uppercase tracking-[0.4em] sm:tracking-[0.6em] text-[8px] sm:text-[10px] leading-none">
              Classification Engine v4.0.2
            </span>
            <div className="h-2 w-2 bg-emerald-500 animate-ping" />
          </div>

          <h2 className="text-5xl sm:text-7xl md:text-[10rem] font-black text-white leading-[0.8] tracking-tighter mb-10 italic">
            BIOMETRIC <br />
            <span className="text-white/10 not-italic">TAXONOMY.</span>
          </h2>

          <p className="text-white/40 text-lg sm:text-xl max-w-2xl leading-relaxed italic border-l border-emerald-500/30 pl-6 sm:pl-10 font-medium mb-12">
            Synthesizing microscopic observations into standardized taxonomic records for high-fidelity sheep flock diagnostics.
          </p>

          <div className="taxon-reveal-img group relative w-full h-[250px] sm:h-[400px] overflow-hidden border border-white/5 bg-white/[0.01] max-w-3xl">
            <img
              src="/images/ia analysis.jpg"
              className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              alt="Taxonomic Analysis"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            <div className="absolute inset-x-0 top-0 h-px bg-emerald-500/50 animate-scan z-20" />
            <div className="absolute bottom-6 left-6 flex items-center gap-4 z-30">
              <div className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 italic">Specimen_Analysis_04_Beta</span>
            </div>
          </div>
        </div>

        <div className="taxon-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {nematodes.slice(0, 4).map((taxon, i) => (
            <div key={i} className="taxon-item group h-[350px] sm:h-[450px] relative overflow-hidden bg-black hover:bg-emerald-500 transition-all duration-700 p-8 sm:p-12 flex flex-col justify-end">
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                <img src={`/images/helminth-parasite-microscope-1.jpg`} className="w-full h-full object-cover" alt="" />
              </div>

              <div className="relative z-10">
                <span className="text-[9px] font-black text-emerald-400 group-hover:text-black mb-4 block uppercase tracking-[0.3em]">{taxon.classification.family}</span>
                <h4 className="text-3xl sm:text-4xl font-black text-white group-hover:text-black mb-6 italic tracking-tighter leading-none">{taxon.name}</h4>
                <div className="h-1 w-12 bg-emerald-500 group-hover:bg-black group-hover:w-full transition-all duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NematodesSection;
