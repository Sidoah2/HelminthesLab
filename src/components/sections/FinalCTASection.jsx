import React from 'react';
import { Link } from 'react-router-dom';
import { Database, ChevronRight } from 'lucide-react';

const FinalCTASection = () => {
  return (
    <section className="py-24 sm:py-60 relative overflow-hidden bg-black border-t border-white/5">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-emerald-500/20 to-transparent" />
      </div>

      <div className="container mx-auto relative z-10 text-center">
        <h2 className="text-5xl sm:text-7xl md:text-9xl font-black mb-12 sm:mb-16 tracking-tighter leading-none italic uppercase">
          READY TO <br /> <span className="text-emerald-500">DIGITIZE_</span>
        </h2>
        
        <p className="text-lg sm:text-2xl text-white/40 mb-16 sm:mb-20 max-w-3xl mx-auto italic font-medium leading-relaxed">
          Access the unified registry of ovine parasites. Deploy precision diagnostic 
          algorithms in your field clinical environment today.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center">
          <Link to="/nematodes" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-6 py-6 sm:py-8 px-12 sm:px-16 text-base sm:text-lg shadow-[0_0_50px_rgba(34,211,238,0.2)]">
            <Database size={24} />
            Explore Database
          </Link>
          <Link to="/diagnosis" className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-6 py-6 sm:py-8 px-12 sm:px-16 text-base sm:text-lg group">
            Diagnostic Tools
            <ChevronRight size={24} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
        
        <div className="mt-24 sm:mt-40 pt-16 border-t border-white/5 opacity-30">
          <div className="flex flex-col sm:flex-row justify-center gap-6 sm:gap-12 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.5em]">
            <span>SYSTEM_STABLE</span>
            <span>DATA_SECURE</span>
            <span>v2.1_CI_DEPLOYED</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
