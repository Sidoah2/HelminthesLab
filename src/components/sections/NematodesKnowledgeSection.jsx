import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NematodesKnowledgeSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".knowledge-reveal", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 sm:py-40 relative bg-black">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-center">
          <div className="lg:w-1/2 knowledge-reveal">
            <span className="text-emerald-500 font-black uppercase tracking-[0.6em] text-[10px] mb-8 block">Fundamental Parasitology</span>
            <h2 className="text-5xl sm:text-6xl font-black mb-10 tracking-tighter leading-none italic uppercase">
              Understanding <br /> <span className="text-white/20 not-italic">The Nematode.</span>
            </h2>
            <div className="space-y-8 text-lg sm:text-xl text-white/40 leading-relaxed italic border-l border-white/10 pl-6 sm:pl-12 max-w-2xl font-medium">
              <p>
                Nematodes, commonly known as roundworms, are among the most diverse animals on Earth. In small ruminant systems, they represent the primary biological challenge to production.
              </p>
              <p>
                These cylindrical organisms inhabit various anatomical compartments—from the abomasum to the large intestine—inducing clinical conditions like bottle jaw, anemia, and severe weight loss.
              </p>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full knowledge-reveal relative">
            <div className="absolute -inset-10 sm:-inset-20 bg-emerald-500/10 blur-[100px] sm:blur-[150px] opacity-30 rounded-full" />
            <div className="glass-card p-2 border-white/5 bg-white/[0.01]">
              <div className="relative overflow-hidden aspect-video border border-white/5">
                <img 
                  src="/images/helminth-parasite-microscope.jpg" 
                  className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000" 
                  alt="Nematode Micro-analysis" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 text-[8px] font-black uppercase tracking-widest text-emerald-400 bg-black/40 px-3 py-1 border border-white/10 backdrop-blur-md">
                  REF_SPECIMEN_01 // HIGH_RES_SCAN
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NematodesKnowledgeSection;
