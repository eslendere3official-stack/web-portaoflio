import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { BENTO_STATS } from "../data";
import { Calendar, Globe, Zap, Layers, Milestone } from "lucide-react";
import { TextAnimate } from "./ui/TextAnimate";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// High-quality abstract 3D images matching the sleek, glowing visual themes
const statImages: Record<string, string> = {
  years: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", // Elegant violet waves
  continents: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop", // Blue/magenta futuristic structures
  "ai-speed": "https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=800&auto=format&fit=crop", // Glowing neon speed elements
  projects: "https://images.unsplash.com/photo-1618005198143-e5283b519a7f?q=80&w=800&auto=format&fit=crop", // Royal purple 3D metallic spiral
  "role-focus": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop", // Vibrant cyan-green twisted helix
};

export default function BentoGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Section Header
      gsap.fromTo(headerRef.current, 
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      // Animate Grid Items (staggered) - using fromTo to immune to React 18 double-mount capturing
      gsap.fromTo(".bento-card-reveal", 
        { opacity: 0, y: 55 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current || "#bento-section",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, containerRef);

    // Force a ScrollTrigger recalculation once everything settles
    const refreshTimeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      ctx.revert();
      clearTimeout(refreshTimeout);
    };
  }, []);

  // Helper to return beautiful visual icons with organic animated rotations
  const renderStatCardVisual = (id: string) => {
    switch (id) {
      case "years":
        return (
          <div className="relative w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 overflow-hidden">
            <Calendar size={22} className="animate-pulse" />
            <span className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 to-transparent rounded-xl" />
          </div>
        );
      case "continents":
        return (
          <div className="relative w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 overflow-hidden">
            <Globe size={22} className="animate-spin-slow" />
            <span className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-transparent rounded-xl" />
          </div>
        );
      case "ai-speed":
        return (
          <div className="relative w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 overflow-hidden">
            <Zap size={22} className="animate-bounce" style={{ animationDuration: "2s" }} />
            <span className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent rounded-xl" />
          </div>
        );
      case "projects":
        return (
          <div className="relative w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 overflow-hidden">
            <Layers size={22} className="hover:rotate-12 transition-transform" />
            <span className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-transparent rounded-xl" />
          </div>
        );
      default:
        return (
          <div className="relative w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 overflow-hidden">
            <Milestone size={22} />
          </div>
        );
    }
  };

  return (
    <section 
      ref={containerRef}
      id="bento-section" 
      className="relative py-24 px-6 md:px-12 bg-black overflow-hidden"
    >
      {/* Absolute grid decoration */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Title with Gradient Highlighted Keywords */}
        <div ref={headerRef} className="mb-16 text-left">
          <span className="text-sm sm:text-base font-mono tracking-widest text-purple-400 font-bold uppercase block mb-3">
            [ EXPERIENCIA & MÉTRICAS ]
          </span>
          <h2 className="font-display text-[32px] md:text-[56px] lg:text-[76px] text-white tracking-tight leading-[1.1] font-medium">
            <span className="bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent font-extrabold">Logros</span> que <span className="font-serif italic font-normal text-purple-400">impulsan</span> grandes{" "}
            <span className="bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent font-extrabold">marcas</span>
          </h2>
          <p className="font-sans text-stone-300 text-base font-normal mt-4 max-w-2xl leading-relaxed">
            Un desglose real de una trayectoria que une <strong className="font-semibold text-white">estrategia de conversión</strong>, diseño vanguardista internacional y <strong className="font-semibold text-white">código de alto rendimiento</strong>.
          </p>
        </div>

        {/* CSS Grid layout for Bento cells */}
        <div
          ref={gridRef}
          className="grid grid-cols-12 gap-5"
        >
          {BENTO_STATS.map((stat) => (
            <div
              key={stat.id}
              className={`${stat.colSpan} bento-card-reveal relative rounded-3xl bg-neutral-950 border border-white/5 hover:border-purple-500/40 hover:bg-neutral-900/95 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(168,85,247,0.2)] transition-all duration-300 ease-out p-8 flex flex-col justify-between overflow-hidden group shadow-2xl cursor-pointer`}
            >
              {/* Backing image with precise darkening filters and luminosity blend for extreme legibility */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <img
                  src={statImages[stat.id] || statImages.years}
                  alt={stat.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-[0.14] mix-blend-luminosity group-hover:opacity-[0.24] group-hover:scale-105 transition-all duration-700 ease-out"
                />
                {/* Extra layer of rich black vignette to secure absolute text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/85 to-neutral-950/50 group-hover:via-neutral-950/75 transition-all duration-500" />
              </div>

              {/* Interactive pulse-glow background visual element inside each card */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/[0.01] opacity-30 group-hover:scale-105 transition-transform duration-700 pointer-events-none z-1" />
              
              {/* Subtle background dynamic shadow radial gradients - Hover scaling */}
              <div className={`absolute -top-12 -right-12 w-72 h-72 bg-gradient-to-bl ${stat.bgGradient} rounded-full blur-3xl pointer-events-none opacity-30 group-hover:opacity-75 group-hover:scale-125 transition-all duration-500 z-1`} />
              
              {/* Interactive micro neon particles to make the card feel alive */}
              <div className="absolute top-4 left-4 w-1.5 h-1.5 rounded-full bg-emerald-400/20 group-hover:bg-emerald-400 group-hover:scale-125 group-hover:shadow-[0_0_8px_#34d399] transition-all duration-500 z-1" />

              {/* Header block with values */}
              <div className="flex justify-between items-start mb-12 relative z-10">
                {renderStatCardVisual(stat.id)}
                <span className="text-[9px] md:text-[10px] font-mono text-stone-500 uppercase tracking-widest">
                  // {stat.id.toUpperCase()}
                </span>
              </div>

              {/* Value and copy block */}
              <div className="relative z-10">
                <span className="block font-display text-3xl sm:text-4xl md:text-5xl tracking-tighter mb-3 bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent font-extrabold leading-none drop-shadow-[0_2px_10px_rgba(168,85,247,0.1)] group-hover:scale-[1.02] origin-left transition-transform duration-500">
                  {stat.value}
                </span>
                <span className="block font-mono text-xs text-stone-200 font-semibold tracking-wider uppercase mb-3">
                  {stat.label}
                </span>
                <p className="text-stone-300 text-xs md:text-sm leading-relaxed font-light">
                  {stat.sub}
                </p>
              </div>

              {/* Hover highlight line at the bottom */}
              <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-purple-500 to-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
