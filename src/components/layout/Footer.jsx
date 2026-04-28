import React from 'react';
import { Microscope, Mail, Globe, Github } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-scientific-bg border-t border-white/5 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Microscope className="w-8 h-8 text-emerald-500" />
              <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
                Helminthes<span className="text-emerald-500">Lab</span>
              </span>
            </div>
            <p className="text-scientific-muted max-w-sm leading-relaxed italic text-sm">
              {t('footer.mission')}
            </p>
          </div>

          <div>
            <h4 className="text-white font-black text-[10px] uppercase tracking-[0.3em] mb-8">{t('footer.registry')}</h4>
            <ul className="space-y-4 text-scientific-muted text-[10px] font-bold tracking-widest">
              <li><a href="#" className="hover:text-emerald-500 transition-colors uppercase">Taxonomic Index</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors uppercase">Diagnostic Protocols</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors uppercase">Lab Reference Sheets</a></li>
              <li><a href="/bibliography" className="hover:text-emerald-500 transition-colors uppercase">Bibliography & Credits</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors uppercase">Research Nodes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-[10px] uppercase tracking-[0.3em] mb-8">{t('footer.academic')}</h4>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:text-emerald-400 transition-all"><Mail className="w-4 h-4" /></a>
              <a href="#" className="p-3 bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:text-emerald-400 transition-all"><Globe className="w-4 h-4" /></a>
              <a href="#" className="p-3 bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:text-emerald-400 transition-all"><Github className="w-4 h-4" /></a>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2 text-center md:text-left">
            <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.3em]">
              © 2026 {t('footer.copyright')}
            </p>
            <p className="text-emerald-500/60 text-[10px] font-black uppercase tracking-[0.5em]">
              {t('footer.attribution')}
            </p>
          </div>
          <div className="flex gap-12 text-[9px] font-black uppercase tracking-widest text-white/20">
            <a href="#" className="hover:text-white transition-colors">Scientific Standards</a>
            <a href="#" className="hover:text-white transition-colors">Privacy_Protocol</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
