import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Microscope, FlaskConical, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const { t } = useLanguage();
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-card", {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        }
      });

      gsap.from(".about-img", {
        x: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".about-container",
          start: "top 80%",
        }
      });

      gsap.from(".about-img-2", {
        x: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".about-container",
          start: "top 70%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 sm:py-40 relative bg-black overflow-hidden">
      <div className="container mx-auto about-container">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center mb-24 sm:mb-40">
          <div className="lg:w-1/2 relative z-10">
            <span className="text-emerald-500 font-black uppercase tracking-[0.6em] text-[10px] mb-8 block">{t('about.tag')}</span>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black mb-10 leading-[0.9] tracking-tighter italic max-w-4xl">
              {t('about.title_1')} <br />
              <span className="text-white/20 not-italic uppercase">{t('about.title_2')}</span>
            </h2>
            <div className="space-y-6 mb-12">
              <p className="text-white/40 text-lg sm:text-xl leading-relaxed max-w-xl font-medium">
                {t('about.desc_1')}
              </p>
              <p className="text-white/20 text-base leading-relaxed max-w-xl italic border-l border-emerald-500/20 pl-8">
                {t('about.desc_2')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 max-w-md">
              <div className="p-8 border border-white/5 bg-white/[0.01]">
                <div className="text-3xl font-black text-emerald-400 italic">2.4μm</div>
                <div className="text-[8px] uppercase font-bold tracking-widest text-white/20 mt-2">{t('about.stat_1')}</div>
              </div>
              <div className="p-8 border border-white/5 bg-white/[0.01]">
                <div className="text-3xl font-black text-emerald-400 italic">Global</div>
                <div className="text-[8px] uppercase font-bold tracking-widest text-white/20 mt-2">{t('about.stat_2')}</div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full flex items-center justify-center relative min-h-[400px] sm:min-h-[600px] z-0">
            <div className="about-img absolute inset-0 z-10 sm:translate-x-8 sm:-translate-y-8">
              <img
                src="/images/scientist-analyzing.jpg"
                className="w-full h-full object-cover rounded-none border border-white/10 shadow-3xl grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Scientist 1"
              />
            </div>
            <div className="about-img-2 absolute top-20 right-0 w-3/4 h-3/4 z-0 border-8 border-black hidden sm:block">
              <img
                src="/images/scientist-analyzing-2.jpg"
                className="w-full h-full object-cover shadow-2xl brightness-50"
                alt="Scientist 2"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {[
            { icon: <Microscope />, title: "Precision", desc: "Standardized biological measurement units." },
            { icon: <FlaskConical />, title: "Integrity", desc: "Peer-reviewed identification matrices." },
            { icon: <Globe />, title: "Accessibility", desc: "Unified library for remote diagnostics." }
          ].map((card, i) => (
            <div key={i} className="about-card bg-black p-12 hover:bg-white/[0.02] transition-all duration-500">
              <div className="mb-10 text-emerald-500">{React.cloneElement(card.icon, { size: 32 })}</div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">{card.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm italic">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
