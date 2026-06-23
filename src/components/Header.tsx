import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Mail, Globe2, ArrowUpRight, FileDown } from "lucide-react";
import { downloadCV } from "../lib/cv";

export default function Header() {
  const [isOverLightBg, setIsOverLightBg] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const portfolioEl = document.getElementById("portfolio");
      const contactEl = document.getElementById("contact");

      let overPortfolio = false;
      if (portfolioEl) {
        const rect = portfolioEl.getBoundingClientRect();
        overPortfolio = rect.top <= 65 && rect.bottom >= 15;
      }

      let overContact = false;
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        overContact = rect.top <= 65 && rect.bottom >= 15;
      }

      setIsOverLightBg(overPortfolio || overContact);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Also run a couple of trigger points for hydration/height calculation lag
    handleScroll();
    const t = setTimeout(handleScroll, 200);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const sections = ["hero", "about-section", "services", "portfolio", "testimonials-section", "contact"];
    
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // Trigger when the section dominates the center area
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollOffsetTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(el, { duration: 1.2, easing: (t: number) => 1 - Math.pow(1 - t, 3) });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-45 transition-all duration-300 py-4 px-6 md:px-12 flex justify-between items-center ${
        isOverLightBg
          ? "bg-black/95 border-b border-stone-800 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          : "bg-black/40 backdrop-blur-md border-b border-white/5"
      }`}
      id="main-header"
    >
      {/* Brand Identity / Logo */}
      <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => scrollOffsetTo("hero")}>
        <svg width="26" height="21" viewBox="0 0 54 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 hover:scale-105">
          {/* Top Pill (Green) */}
          <rect x="1" y="2" width="52" height="11" rx="5.5" fill="#58ff8a" />
          {/* Middle Pill (Purple) */}
          <rect x="16" y="16.5" width="26" height="11" rx="5.5" fill="#9065ff" />
          {/* Bottom Pill (Green) */}
          <rect x="27" y="31" width="26" height="11" rx="5.5" fill="#58ff8a" />
        </svg>
        <span className="font-display font-black text-[11px] sm:text-xs tracking-wider text-white hover:text-emerald-400 transition-colors duration-300">
          ESLENDER
        </span>
      </div>

      {/* Center Nav - Requested navigation */}
      <nav className="hidden sm:flex items-center gap-1.5 md:gap-4 font-mono text-[10px] md:text-xs">
        <button 
          onClick={() => scrollOffsetTo("hero")} 
          className={`transition-colors duration-300 py-1 px-1.5 md:px-2 cursor-pointer uppercase ${
            activeSection === "hero" ? "text-emerald-400 font-extrabold" : "text-stone-400 hover:text-white"
          }`}
        >
          INICIO
        </button>
        <button 
          onClick={() => scrollOffsetTo("about-section")} 
          className={`transition-colors duration-300 py-1 px-1.5 md:px-2 cursor-pointer uppercase ${
            activeSection === "about-section" ? "text-emerald-400 font-extrabold" : "text-stone-400 hover:text-white"
          }`}
        >
          SOBRE MÍ
        </button>
        <button 
          onClick={() => scrollOffsetTo("services")} 
          className={`transition-colors duration-300 py-1 px-1.5 md:px-2 cursor-pointer uppercase ${
            activeSection === "services" ? "text-emerald-400 font-extrabold" : "text-stone-400 hover:text-white"
          }`}
        >
          SERVICIOS
        </button>
        <button 
          onClick={() => scrollOffsetTo("portfolio")} 
          className={`transition-colors duration-300 py-1 px-1.5 md:px-2 cursor-pointer uppercase ${
            activeSection === "portfolio" ? "text-emerald-400 font-extrabold" : "text-stone-400 hover:text-white"
          }`}
        >
          PORTAFOLIO
        </button>
        <button 
          onClick={() => scrollOffsetTo("testimonials-section")} 
          className={`transition-colors duration-300 py-1 px-1.5 md:px-2 cursor-pointer uppercase ${
            activeSection === "testimonials-section" ? "text-emerald-400 font-extrabold" : "text-stone-400 hover:text-white"
          }`}
        >
          TESTIMONIOS
        </button>
        <button 
          onClick={() => scrollOffsetTo("contact")} 
          className={`transition-colors duration-300 py-1 px-1.5 md:px-2 cursor-pointer uppercase ${
            activeSection === "contact" ? "text-emerald-400 font-extrabold" : "text-stone-400 hover:text-white"
          }`}
        >
          CONTACTO
        </button>
      </nav>

      {/* Right Contact Quick-action + CV Download */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button 
          onClick={downloadCV}
          className="group flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold text-stone-300 hover:text-white border border-stone-800 hover:border-emerald-500/50 bg-neutral-900/60 hover:bg-neutral-900/90 active:scale-95 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full transition-all duration-300 cursor-pointer uppercase select-none"
          title="Descargar Curriculum Vitae"
        >
          <FileDown size={14} className="text-stone-400 group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300" />
          <span>descargar CV</span>
        </button>

        <a 
          href="https://calendly.com/eslendermacias/30min" 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[10px] sm:text-xs font-display font-black text-stone-950 bg-gradient-to-r from-purple-400 to-emerald-400 hover:scale-103 active:scale-97 border border-white/10 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full transition-all duration-300 cursor-pointer uppercase select-none shadow-[0_4px_12px_rgba(168,85,247,0.15)]"
        >
          <ArrowUpRight size={13} className="text-stone-950 font-bold" />
          <span>AGENDAR SESIÓN</span>
        </a>
      </div>
    </motion.header>
  );
}
