import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SheepSection = () => {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Desktop Horizontal Panning
      const scrollWidth = scrollRef.current.scrollWidth;
      const amountToScroll = scrollWidth - window.innerWidth;

      gsap.to(scrollRef.current, {
        x: -amountToScroll,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });
    });

    mm.add("(max-width: 767px)", () => {
      // Mobile standard scroll reveal
      gsap.from(".mobile-sheep-card", {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });
    });

    return () => mm.revert();
  }, []);

  const sheepImages = [
    '/images/ovin-1.jpg',
    '/images/ovin-2.jpg',
    '/images/ovin-3.jpg',
    '/images/ovin-4.jpg'
  ];

  return (
    <section ref={containerRef} className="min-h-screen bg-black overflow-hidden relative py-20 sm:py-0">
      <div className="flex flex-col sm:flex-row h-full items-center">
        {/* Header Overlay - Adjusted for mobile */}
        <div className="container mx-auto relative sm:absolute left-0 z-10 pointer-events-none mb-12 sm:mb-0">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-emerald-500" />
              <span className="text-emerald-400 font-black uppercase tracking-[0.4em] sm:tracking-[0.6em] text-[8px] sm:text-[10px]">Host Surveillance Area</span>
            </div>
            <h2 className="text-6xl sm:text-8xl md:text-[12rem] font-black text-white leading-[0.8] tracking-tighter opacity-10 italic">
              SURVEY <br className="hidden sm:block" /> SITE_ALPHA.
            </h2>
          </div>
        </div>

        {/* Desktop Horizontal Scroll */}
        <div ref={scrollRef} className="hidden sm:flex gap-4 h-full whitespace-nowrap pl-[40vw] py-20">
          {sheepImages.map((img, i) => (
            <div key={i} className="h-full w-[80vw] shrink-0 relative flex items-center group">
              <div className="absolute inset-x-10 inset-y-20 border border-white/10 bg-white/[0.01] -z-1" />
              <div className="overflow-hidden w-full h-[60vh] relative border border-white/5">
                <img
                  src={img}
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0 opacity-40 group-hover:opacity-100"
                  alt={`Sheep Site ${i}`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Vertical Grid */}
        <div className="sm:hidden grid grid-cols-1 gap-6 px-6 relative z-10">
          {sheepImages.map((img, i) => (
            <div key={i} className="mobile-sheep-card relative space-y-4">
              <div className="aspect-video overflow-hidden border border-white/10">
                <img src={img} className="w-full h-full object-cover opacity-60 grayscale" alt="" />
              </div>
              <div className="text-[8px] font-black uppercase tracking-widest text-white/30 italic">
                SCAN_REF: 00{i + 1} // HOST_ZONE_MARKER
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SheepSection;
