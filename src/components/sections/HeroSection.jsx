import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Database, Zap, Activity, Cpu, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const bg2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(bgRef.current,
        { scale: 1.2, opacity: 0.5 },
        { scale: 1, opacity: 0.3, duration: 20, ease: "none", repeat: -1, yoyo: true }
      );

      gsap.to([bgRef.current, bg2Ref.current], {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        },
        y: "20%",
        ease: "none"
      });

      gsap.to(".floating-data", {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        },
        y: (i) => i % 2 === 0 ? -150 : -250,
        ease: "none"
      });

      const tl = gsap.timeline();
      tl.from(".hero-tag", { y: -20, opacity: 0, duration: 0.8, ease: "power3.out" })
        .from(".hero-title span", { y: 100, opacity: 0, stagger: 0.15, duration: 1.2, ease: "power4.out" }, "-=0.4")
        .from(".hero-desc", { x: -30, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.8")
        .from(".hero-cta", { scale: 0.8, opacity: 0, stagger: 0.1, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6")
        .from(".floating-data", { opacity: 0, scale: 0, stagger: 0.1, duration: 1, ease: "power2.out" }, "-=1");

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center pt-28 overflow-hidden bg-black">
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: "url('/images/microscope-lab-dark.jpg')" }}
      />
      <div
        ref={bg2Ref}
        className="absolute inset-0 z-0 bg-cover bg-center will-change-transform opacity-20"
        style={{ backgroundImage: "url('/images/microscope-lab-dark-2.jpg')" }}
      />

      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-black" />

      <div className="absolute inset-0 pointer-events-none z-1 overflow-hidden">
        <div className="floating-data absolute top-[20%] right-[10%] p-6 border border-white/5 bg-white/[0.02] backdrop-blur-md">
          <Activity className="text-emerald-500 mb-4" size={24} />
          <div className="text-[10px] font-black tracking-widest uppercase text-white/40">SYS_MON_01</div>
        </div>
        <div className="floating-data absolute top-[60%] right-[25%] p-6 border border-white/5 bg-white/[0.01] backdrop-blur-md">
          <Cpu className="text-emerald-500 mb-4" size={20} />
          <div className="text-[10px] font-black tracking-widest uppercase text-white/40">PROC_V_4.2</div>
        </div>
        <div className="floating-data absolute top-[30%] left-[60%] p-6 border border-white/5 bg-white/[0.01] backdrop-blur-md">
          <Globe className="text-emerald-500 mb-4" size={18} />
          <div className="text-[10px] font-black tracking-widest uppercase text-white/40">GLOBAL_SYNC</div>
        </div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-7xl">
          <div className="hero-tag inline-flex items-center gap-6 px-6 py-3 bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-[0.5em] mb-16">
            <span className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
              <span className="w-1.5 h-1.5 bg-emerald-500/40" />
            </span>
            {t('hero.badge')} // v4.0.1
          </div>

          <h1 className="hero-title text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[11rem] 2xl:text-[13rem] font-black mb-16 leading-[0.8] tracking-tighter uppercase italic">
            <span className="block text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 not-italic font-medium opacity-50">HELMITHES_</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-200 to-transparent">LAB_ENGINE.</span>
          </h1>

          <div className="flex flex-col md:flex-row gap-16 items-start md:items-end">
            <div className="hero-desc border-l-2 border-emerald-500/40 pl-8 max-w-xl">
              <p className="text-xl sm:text-2xl text-white/50 leading-relaxed font-black uppercase tracking-tight italic mb-4">
                {t('hero.subtitle')}
              </p>
              <p className="text-sm sm:text-base text-white/30 leading-relaxed uppercase tracking-widest mb-6">
                {t('hero.description')}
              </p>
              <div className="pt-6 border-t border-white/5 flex items-center gap-4 text-emerald-500/60 font-black text-[10px] uppercase tracking-widest">
                <span className="w-2 h-2 bg-emerald-500" />
                {t('hero.auth')}
              </div>
            </div>

            <div className="hero-cta flex flex-col sm:flex-row gap-8 w-full sm:w-auto">
              <Link to="/nematodes" className="btn-primary flex items-center justify-center gap-6 py-8 px-16 group">
                <Database size={20} className="group-hover:rotate-12 transition-transform" />
                {t('hero.cta_primary')}
              </Link>
              <Link to="/diagnosis" className="btn-secondary flex items-center justify-center gap-6 py-8 px-16 group">
                <Zap size={20} className="text-emerald-500 group-hover:scale-125 transition-transform" />
                {t('hero.cta_secondary')}
              </Link>
            </div>
          </div>
        </div>
      </div>


      {/* Background Decor */}
      <div className="absolute left-10 bottom-10 z-10 pointer-events-none opacity-20 hidden md:block">
        <div className="text-[10px] font-black uppercase tracking-[1em] vertical-text flex flex-col gap-8 text-white">
          <span>HL_TIER_ALPHA</span>
          <div className="w-[1px] h-32 bg-white/40 mx-auto" />
          <span>v4.0.1_STABLE</span>
        </div>
      </div>

      <div className="absolute right-12 bottom-12 text-[10px] font-black text-emerald-500/20 uppercase tracking-[0.8em] origin-right -rotate-90 hidden sm:block">
        HELMITHES_LAB // SECURE_ACCESS // RESEARCH_v_04
      </div>
    </section>
  );
};

export default HeroSection;
