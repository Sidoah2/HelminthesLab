import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Stethoscope, 
  FlaskConical, 
  GraduationCap, 
  Map, 
  Library,
  Dna
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const UsersSection = () => {
  const sectionRef = useRef(null);
  const mainImageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Powerful staggered entrance for cards
      gsap.fromTo(".user-card", 
        { 
          y: 100, 
          opacity: 0, 
          rotateX: -20, 
          perspective: 1000 
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          stagger: 0.15,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".user-grid",
            start: "top 80%",
            toggleActions: "play none none reverse",
          }
        }
      );

      // Hero image zoom + reveal
      gsap.fromTo(mainImageRef.current, {
        clipPath: "inset(100% 0% 0% 0%)",
        scale: 1.2
      }, {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: 2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: mainImageRef.current,
          start: "top 85%",
        }
      });
      
      // Floating label animation
      gsap.to(".floating-label", {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: "sine.inOut"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const users = [
    {
      icon: <Stethoscope />,
      title: "Veterinarians",
      desc: "Instant diagnosis of parasitic infections in sheep flocks with high precision.",
      benefit: "Rapid Species ID",
      img: "/images/who_can_uses/veterinarian examining animal.jpg"
    },
    {
      icon: <FlaskConical />,
      title: "Researchers",
      desc: "Advanced study of parasitic evolution and regional epidemiology patterns.",
      benefit: "Structured Datasets",
      img: "/images/who_can_uses/scientist microscope lab.jpg"
    },
    {
      icon: <GraduationCap />,
      title: "Students",
      desc: "Master parasite classification through interactive visual learning modules.",
      benefit: "Academic Resource",
      img: "/images/who_can_uses/student studying biology.jpg"
    },
    {
      icon: <Map />,
      title: "Livestock Farmers",
      desc: "Understanding animal health risks through early detection awareness.",
      benefit: "Flock Safeguard",
      img: "/images/sheep-farm-health-check.jpg"
    },
    {
      icon: <Library />,
      title: "Institutions",
      desc: "Integrated educational platform for teaching clinical parasitology.",
      benefit: "Unified Curriculum",
      img: "/images/microscope-lab-dark.jpg"
    },
    {
      icon: <Dna />,
      title: "Laboratories",
      desc: "Standardized reference database for high-throughput sample analysis.",
      benefit: "Verified Standards",
      img: "/images/ia analysis.jpg"
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 sm:py-60 relative bg-black overflow-hidden">
      {/* Cinematic Background Lines */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32 sm:mb-48">
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-px bg-emerald-500" />
               <span className="text-emerald-500 font-black uppercase tracking-[0.5em] text-[10px]">Universal Application</span>
            </div>
            <h2 className="text-6xl sm:text-8xl md:text-9xl font-black mb-12 tracking-tighter uppercase italic leading-[0.8] transition-all">
              WHO CAN USE <br /> <span className="text-white/20 not-italic">THESE TOOLS?</span>
            </h2>
            <p className="text-white/40 text-xl leading-relaxed italic border-l border-white/10 pl-8 max-w-xl">
              From field clinical observations to high-resolution research, our ecosystem scales with your professional requirements.
            </p>
          </div>
          <div ref={mainImageRef} className="order-1 lg:order-2 relative aspect-video overflow-hidden border border-white/10 p-2 glass-card">
            <img 
              src="/images/who_can_uses/scientist microscope lab.jpg" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              alt="Professional Lab Setting"
            />
            <div className="floating-label absolute bottom-10 right-10 flex gap-4">
               <div className="bg-emerald-500 text-black p-4 font-black text-[10px] uppercase tracking-widest shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                 Registry_Protocol_v2
               </div>
            </div>
          </div>
        </div>

        <div className="user-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 shadow-2xl shadow-emerald-500/10">
          {users.map((user, i) => (
            <div key={i} className="user-card group h-[450px] relative overflow-hidden bg-zinc-900 hover:bg-emerald-500 transition-all duration-700">
              <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-70 transition-opacity duration-700">
                <img src={user.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100 transition-transform duration-1000" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent group-hover:from-emerald-500 group-hover:to-emerald-500/60 transition-all duration-700" />
              </div>
              
              <div className="absolute top-0 left-0 w-full h-[2px] bg-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="relative z-10 p-12 h-full flex flex-col justify-end">
                <div className="mb-8 text-emerald-400 group-hover:text-black transition-colors">
                  {React.cloneElement(user.icon, { size: 40 })}
                </div>
                
                <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter text-white group-hover:text-black italic leading-none">{user.title}</h3>
                <p className="text-white/60 group-hover:text-black/80 leading-relaxed mb-8 italic text-sm line-clamp-2 transition-colors">
                  {user.desc}
                </p>
                
                <div className="pt-8 border-t border-white/10 group-hover:border-black/20">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 group-hover:text-black flex items-center gap-3">
                    <div className="w-2 h-2 bg-current rounded-full" />
                    Benefit: {user.benefit}
                   </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UsersSection;
