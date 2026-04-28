import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Microscope, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import gsap from 'gsap';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const isPhdEnabled = import.meta.env.VITE_ENABLE_PHD_FEATURES === 'true';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(".mobile-nav-link",
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: "power2.out" }
      );
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  const navLinks = useMemo(() => {
    const baseLinks = [
      { name: t('nav.registry'), path: '/nematodes' },
      { name: t('nav.diagnosis'), path: '/diagnosis' },
    ];

    if (isPhdEnabled) {
      baseLinks.push(
        { name: t('nav.analytics'), path: '/analytics' },
        { name: t('nav.comparison'), path: '/comparison' }
      );
    }

    baseLinks.push({ name: t('nav.bibliography'), path: '/bibliography' });
    baseLinks.push({ name: t('nav.settings'), path: '/settings' });

    return baseLinks;
  }, [isPhdEnabled, t]);

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${scrolled || isOpen ? 'bg-black border-b border-white/10 py-4 shadow-2xl' : 'bg-transparent py-8'
      }`}>
      <div className="container mx-auto px-6 flex justify-between items-center max-w-7xl">
        <Link to="/" className="flex items-center gap-4 group z-20" onClick={() => setIsOpen(false)}>
          <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-none group-hover:bg-emerald-500 group-hover:text-black transition-all">
            <Microscope className="w-6 h-6 text-emerald-500 group-hover:text-black" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
            Helminthes<span className="text-emerald-500">Lab</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[10px] font-black tracking-[0.3em] transition-all hover:text-emerald-400 uppercase ${location.pathname === link.path ? 'text-emerald-400' : 'text-white/40'
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white w-12 h-12 flex items-center justify-center border border-white/10 hover:bg-emerald-500 hover:text-black transition-all z-20"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div className={`lg:hidden fixed inset-0 bg-black z-10 transition-all duration-500 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}>
        <div className="flex flex-col h-full justify-center p-12 gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`mobile-nav-link text-5xl font-black tracking-tighter italic uppercase transition-all ${location.pathname === link.path ? 'text-emerald-400' : 'text-white/20'
                }`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          {isPhdEnabled && (
            <div className="pt-12 border-t border-white/5 mobile-nav-link">
              <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/10">PhD Tier Access: Active</p>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
