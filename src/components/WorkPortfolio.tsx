import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { ArrowUpRight, ShieldAlert, CheckCircle, ExternalLink, HelpCircle, ChevronDown, ChevronUp, CalendarRange } from "lucide-react";
import { TextAnimate } from "./ui/TextAnimate";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function WorkPortfolio() {
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Section Header
      gsap.fromTo(".portfolio-header-anim", 
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".portfolio-header-anim",
            start: "top 85%",
            once: true,
          }
        }
      );

      // Animate individual portfolio cards as they reach the viewport
      gsap.utils.toArray(".portfolio-item-anim").forEach((item: any) => {
        gsap.fromTo(item, 
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 83%",
              once: true,
            }
          }
        );
      });

      // Animate the lower CTA card
      gsap.fromTo(".portfolio-cta-anim", 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".portfolio-cta-anim",
            start: "top 85%",
            once: true,
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      id="portfolio" 
      className="relative py-28 px-6 md:px-12 bg-stone-50 text-stone-950 overflow-hidden"
    >
      {/* Decorative subtle light radial gradient overflows */}
      <div className="absolute left-[5%] top-[25%] w-[500px] h-[500px] bg-purple-500/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute right-[5%] bottom-[15%] w-[500px] h-[500px] bg-emerald-500/[0.04] rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative subtle geometric grid lines for light mode */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="mb-20 border-b border-stone-200/80 pb-10 portfolio-header-anim">
          <div className="text-left">
            <span className="text-sm sm:text-base font-mono tracking-widest text-purple-600 font-bold uppercase block mb-3">
              [ PORTAFOLIO DE PROYECTOS WEB ]
            </span>
            <h2 className="font-display text-[32px] md:text-[56px] lg:text-[76px] text-stone-900 tracking-tight leading-[1.1] font-medium">
              <span className="bg-gradient-to-r from-purple-600 via-purple-700 to-emerald-500 bg-clip-text text-transparent font-extrabold">Proyectos</span> <span className="font-serif italic font-normal text-purple-600">destacados</span>
            </h2>
            <p className="font-sans text-stone-600 text-base font-normal mt-4 max-w-xl leading-relaxed">
              Sitios y páginas web <strong className="font-extrabold text-stone-950">altamente optimizados</strong> para conversión, <strong className="font-extrabold text-stone-950">velocidad máxima</strong> y diseño digital de alta gama.
            </p>
          </div>
        </div>

        {/* Giants Image Gallery Grid */}
        <div className="space-y-12 md:space-y-28">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="portfolio-item-anim group relative flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-14 items-center w-full"
            >
              {/* Image side - Giant layout with card framing */}
              <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full lg:col-span-7 max-w-full mx-auto overflow-hidden rounded-3xl border border-stone-200 bg-white p-2 shadow-lg hover:shadow-2xl transition-all duration-700 ease-out project-hover-target cursor-pointer relative block"
              >
                <div className="rounded-[20px] overflow-hidden relative">
                  {/* Subtle hover gradient tint */}
                  <div className="absolute inset-0 bg-transparent group-hover:bg-purple-950/5 transition-colors duration-500 z-10" />
                  
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-[200px] sm:h-[320px] md:h-[420px] object-cover scale-100 group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Corner floating metadata pills */}
                <div className="absolute top-8 left-8 z-20 flex gap-2">
                  <span className="text-[10px] bg-stone-900/90 text-white font-mono py-1.5 px-3.5 rounded-full shadow-md uppercase">
                    {project.year}
                  </span>
                  <span className="text-[10px] bg-purple-100 text-purple-800 font-mono py-1.5 px-3.5 rounded-full shadow-sm font-semibold uppercase">
                    {project.client}
                  </span>
                </div>
              </a>

              {/* Text side */}
              <div className="w-full lg:col-span-5 flex flex-col justify-center text-left">
                <span className="text-xs font-mono tracking-widest text-purple-600 uppercase mb-3 block">
                  {project.category}
                </span>
                
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-stone-900 leading-tight tracking-tight hover:text-purple-600 transition-colors duration-300 cursor-pointer flex items-center gap-2.5 mb-4 group/title inline-flex"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight size={28} className="text-stone-400 group-hover/title:translate-x-1.5 group-hover/title:-translate-y-1.5 transition-transform duration-300 shrink-0" />
                </a>

                <p className="text-stone-700 text-base leading-relaxed mb-6 font-normal md:font-light">
                  {project.description}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-[10px] font-mono bg-stone-100 text-stone-600 py-1.5 px-3 rounded-full border border-stone-200/60 uppercase"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic call to action row inside the light portfolio to drive conversion - now dark-themed */}
        <div className="mt-16 md:mt-28 bg-stone-950 border border-stone-900 p-12 md:p-16 rounded-3xl shadow-2xl flex flex-col lg:flex-row justify-between items-center gap-8 text-center lg:text-left relative overflow-hidden portfolio-cta-anim">
          {/* Decorative subtle ambient glows inside the card */}
          <div className="absolute left-[-10%] top-[-20%] w-60 h-60 bg-purple-500/[0.05] rounded-full blur-[60px] pointer-events-none" />
          <div className="absolute right-[-10%] bottom-[-20%] w-60 h-60 bg-emerald-500/[0.05] rounded-full blur-[60px] pointer-events-none" />

          <div className="max-w-xl relative z-10 space-y-4">
            <h4 className="font-display text-2xl sm:text-3xl lg:text-4xl text-white leading-tight font-medium font-bold">
              ¿Listo para ver tu proyecto aquí?
            </h4>
            <p className="text-stone-400 text-xs md:text-sm font-mono uppercase tracking-wide leading-relaxed">
              Hagamos que tu marca lidere en diseño, velocidad y presencia digital.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center shrink-0 w-full lg:w-auto">
            <a
              href="https://calendly.com/eslendermacias/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-hover w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-purple-400 to-emerald-400 text-stone-950 font-display font-bold text-xs py-4 px-8 rounded-full shadow-2xl active:scale-95 transition-all duration-300 uppercase cursor-pointer hover:scale-105 select-none"
            >
              <CalendarRange size={14} className="text-stone-950 font-bold animate-pulse" />
              <span>AGENDAR SESIÓN GRATUITA</span>
            </a>
            
            <a
              href="https://www.behance.net/Eslender"
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-hover w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-stone-800 bg-stone-900/50 hover:bg-stone-900 text-stone-200 font-display font-bold text-xs py-4 px-8 rounded-full shadow-md active:scale-95 transition-all duration-300 uppercase cursor-pointer hover:scale-105 hover:border-stone-700 select-none"
            >
              <span>VER BEHANCE</span>
              <ArrowUpRight size={14} className="text-stone-300" />
            </a>
          </div>
        </div>

        {/* Elegant low-opacity disclaimer drawer at the footer of the portfolio */}
        <div className="mt-20 border-t border-stone-200 pt-8 flex flex-col items-center">
          <button 
            onClick={() => setShowDisclaimer(!showDisclaimer)}
            className="flex items-center gap-2 group text-stone-500 hover:text-stone-800 text-[10px] font-mono transition-colors duration-300 cursor-pointer"
          >
            <ShieldAlert size={12} className="text-purple-600 animate-pulse" />
            <span>EXENCIÓN DE RESPONSABILIDAD DE ACTIVOS</span>
            {showDisclaimer ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>

          <AnimatePresence>
            {showDisclaimer && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 0.8 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden max-w-2xl text-center text-stone-500 text-[10px] font-mono leading-relaxed mt-4"
              >
                Disclaimer: Los proyectos mostrados fueron realizados durante mi colaboración con la agencia Ddmetrics. La propiedad intelectual pertenece a Ddmetrics y sus clientes; mi participación se limitó exclusivamente al diseño. No me responsabilizo por modificaciones, información publicada o cambios realizados después de mi desvinculación.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
