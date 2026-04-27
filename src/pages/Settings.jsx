import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Settings as SettingsIcon, Globe, Shield, Cpu, Terminal, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';

const Settings = () => {
  const { lang, setLang, t } = useLanguage();
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".settings-card", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power4.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen pt-28 sm:pt-40 pb-20 px-6 container mx-auto bg-black text-white">
      {/* Header */}
      <div className="relative mb-16 sm:mb-24 lg:pl-10 border-l-2 border-emerald-500/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <SettingsIcon className="text-emerald-400 w-8 h-8 sm:w-10 sm:h-10 animate-spin-slow" />
          </div>
          <div>
            <span className="text-emerald-500 font-black uppercase tracking-[0.5em] text-[8px] sm:text-[10px]">Administrative Module</span>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none italic">
              {t('settings.title')}.
            </h1>
          </div>
        </div>
        <p className="text-white/40 text-sm sm:text-base max-w-xl italic font-medium">
          {t('settings.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Localization Node */}
        <div className="lg:col-span-7 space-y-8">
          <div className="settings-card glass-card p-8 sm:p-12 border-white/5 bg-white/[0.01] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
            
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tighter italic mb-8 flex items-center gap-4">
              <Globe className="text-emerald-500" size={24} />
              {t('settings.language')}
            </h3>

            <p className="text-white/40 text-sm mb-12 italic">
              {t('settings.lang_desc')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { id: 'en', label: 'English', sub: 'USA_EUROPE_NODE' },
                { id: 'fr', label: 'Français', sub: 'NORTH_AFRICA_FRANCE_NODE' }
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLang(l.id)}
                  className={`p-8 border transition-all duration-500 group relative ${
                    lang === l.id 
                    ? 'bg-emerald-500 border-emerald-500 text-black' 
                    : 'bg-white/5 border-white/10 text-white/40 hover:border-emerald-500/50 hover:text-white'
                  }`}
                >
                  {lang === l.id && (
                    <CheckCircle2 size={16} className="absolute top-4 right-4" />
                  )}
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 opacity-50">{l.sub}</div>
                  <div className="text-2xl font-black italic tracking-tighter">{l.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="settings-card glass-card p-8 sm:p-12 border-white/5 bg-white/[0.01]">
             <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tighter italic mb-8 flex items-center gap-4">
              <Shield className="text-emerald-500" size={24} />
              {t('settings.academic')}
            </h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center py-4 border-b border-white/5">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Principal Investigator</span>
                <span className="text-sm font-black italic text-emerald-500 uppercase">{t('settings.author')}</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-white/5">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Affiliation</span>
                <span className="text-sm font-black italic uppercase text-white/60">{t('settings.institution')}</span>
              </div>
              <div className="flex justify-between items-center py-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/20">License</span>
                <span className="text-sm font-black italic uppercase text-white/20">Academic_Fair_Use_v4</span>
              </div>
            </div>
          </div>
        </div>

        {/* System Info Sidebar */}
        <div className="lg:col-span-5 space-y-8">
          <div className="settings-card glass-card p-10 border-white/5 bg-white/[0.01] relative">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/50 mb-10">CORE_METRICS</h3>
            
            <div className="space-y-10">
              <div className="flex items-center gap-8">
                <div className="w-16 h-16 border border-white/10 flex items-center justify-center bg-black">
                   <Cpu className="text-white/20" size={24} />
                </div>
                <div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-1">{t('settings.version')}</div>
                   <div className="text-2xl font-black italic uppercase tracking-tighter">v4.0.1_STABLE</div>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="w-16 h-16 border border-white/10 flex items-center justify-center bg-black">
                   <Terminal className="text-white/20" size={24} />
                </div>
                <div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-1">{t('settings.build')}</div>
                   <div className="text-2xl font-black italic uppercase tracking-tighter">HL_B82_2026</div>
                </div>
              </div>

              <div className="pt-10 border-t border-white/5">
                 <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/20">{t('settings.status')}</span>
                    <span className="flex items-center gap-3 text-emerald-500 font-black italic text-sm tracking-tighter">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      {t('settings.active')}
                    </span>
                 </div>
              </div>
            </div>
          </div>

          <div className="settings-card p-8 border border-white/5 bg-black italic text-[10px] text-white/20 leading-relaxed uppercase tracking-widest">
            Warning: Altering localization nodes may require a system re-index. All diagnostic data is cached locally according to scientific protocols.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
