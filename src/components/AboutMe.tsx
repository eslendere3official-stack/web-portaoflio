import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SKILLS_LIST } from "../data";
import { Award, Briefcase, HeartHandshake, Laptop, CalendarRange, ArrowUpRight, Target, Zap } from "lucide-react";
import { TextAnimate } from "./ui/TextAnimate";
import profileAvatar from "../assets/images/profile_avatar_clean.jpg";

export default function AboutMe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Calculate opposite offsets for dual marquee headers
  const marqueeX1 = useTransform(scrollYProgress, [0, 1], ["-5%", "-55%"]);
  const marqueeX2 = useTransform(scrollYProgress, [0, 1], ["-55%", "-5%"]);

  return (
    <section
      ref={containerRef}
      id="about-section"
      className="relative min-h-[90vh] flex flex-col justify-center py-24 bg-neutral-950 overflow-hidden select-none"
    >
      {/* Background radial accent flare */}
      <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute right-[10%] bottom-10 w-[400px] h-[400px] bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Dual marquee banners - Repeated 6 times to ensure full-width seamless rotation */}
      <div className="w-full overflow-hidden flex flex-col gap-3 py-6 border-y border-white/5 bg-black/40 mb-16 pointer-events-none select-none opacity-20">
        {/* Banner 1: Left - Set text to beautifully clear stone-300 */}
        <motion.div 
          style={{ x: marqueeX1 }} 
          className="flex whitespace-nowrap gap-16 font-display text-2xl md:text-3xl text-stone-300 uppercase tracking-widest leading-none font-bold"
        >
          <span>SOCIO <span className="font-serif italic text-purple-400 font-normal lowercase">estratégico</span> • ARQUITECTO DIGITAL • VALOR COMERCIAL • LATAM • EE.UU. • EUROPA •</span>
          <span>SOCIO <span className="font-serif italic text-purple-400 font-normal lowercase">estratégico</span> • ARQUITECTO DIGITAL • VALOR COMERCIAL • LATAM • EE.UU. • EUROPA •</span>
          <span>SOCIO <span className="font-serif italic text-purple-400 font-normal lowercase">estratégico</span> • ARQUITECTO DIGITAL • VALOR COMERCIAL • LATAM • EE.UU. • EUROPA •</span>
          <span>SOCIO <span className="font-serif italic text-purple-400 font-normal lowercase">estratégico</span> • ARQUITECTO DIGITAL • VALOR COMERCIAL • LATAM • EE.UU. • EUROPA •</span>
        </motion.div>

        {/* Banner 2: Right - Set text to elegantly clear purple-300 */}
        <motion.div 
          style={{ x: marqueeX2 }} 
          className="flex whitespace-nowrap gap-16 font-display text-2xl md:text-3xl text-purple-300 uppercase tracking-widest leading-none font-bold"
        >
          <span>Diseño Rentable • <span className="font-serif italic text-purple-400 font-normal lowercase">Código</span> <span className="font-serif italic text-purple-400 font-normal lowercase">Ultrarrápido</span> • UI / UX • Branding • +5 AÑOS ACTIVOS •</span>
          <span>Diseño Rentable • <span className="font-serif italic text-purple-400 font-normal lowercase">Código</span> <span className="font-serif italic text-purple-400 font-normal lowercase">Ultrarrápido</span> • UI / UX • Branding • +5 AÑOS ACTIVOS •</span>
          <span>Diseño Rentable • <span className="font-serif italic text-purple-400 font-normal lowercase">Código</span> <span className="font-serif italic text-purple-400 font-normal lowercase">Ultrarrápido</span> • UI / UX • Branding • +5 AÑOS ACTIVOS •</span>
          <span>Diseño Rentable • <span className="font-serif italic text-purple-400 font-normal lowercase">Código</span> <span className="font-serif italic text-purple-400 font-normal lowercase">Ultrarrápido</span> • UI / UX • Branding • +5 AÑOS ACTIVOS •</span>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10 w-full space-y-16">
        
        {/* Intro Typographic Header (Modern Stacked Layout) with scroll reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl space-y-4"
        >
          <span className="text-sm sm:text-base font-mono tracking-widest text-emerald-400 font-bold uppercase block">
            // EL DETRÁS DE LAS EXPERIENCIAS
          </span>
          <h2 className="font-display text-[32px] md:text-[56px] lg:text-[76px] text-white tracking-tight leading-[1.1] font-medium">
            Tu <span className="font-serif italic font-normal text-purple-400">socio</span> <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent font-extrabold">tecnológico</span>, no solo un diseñador.
          </h2>
        </motion.div>

        {/* Huge Cinematic Widescreen Photo Showcase - Truly Masterful with scroll reveal! */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 45 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[2/1] sm:aspect-[2.2/1] group rounded-3xl overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl"
        >
          {/* Subtle Ambient Behind Glows */}
          <div className="absolute inset-x-20 -bottom-8 h-20 bg-gradient-to-t from-emerald-500/20 via-purple-600/20 to-transparent blur-3xl opacity-60 group-hover:opacity-85 transition-opacity duration-700 pointer-events-none" />
          
          {/* Image Layer */}
          <img
            src={profileAvatar}
            alt="Eslender Macias Portrait Widescreen"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale-0 brightness-100 md:grayscale md:brightness-90 md:contrast-[1.03] md:group-hover:grayscale-0 md:group-hover:scale-[1.01] md:group-hover:brightness-100 transition-all duration-1000 ease-out pointer-events-none"
          />
          
          {/* Elegant Dark Vignette & Edge Shadow Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-transparent to-neutral-950/15 pointer-events-none" />
          
          {/* Interactive corner credentials badge floating on widescreen image */}
          <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 bg-black/70 border border-white/15 backdrop-blur-md px-5 py-3 rounded-2xl hidden md:flex flex-col md:flex-row items-start md:items-center gap-4 z-10">
            <div>
              <span className="block font-mono text-[11px] font-bold tracking-widest text-white">ESLENDER MACIAS</span>
              <span className="text-stone-400 font-mono text-[9px] block mt-0.5 uppercase">// VISUAL ARCHITECT & LEAD DEVELOPER</span>
            </div>
            <div className="hidden md:block w-[1px] h-6 bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block animate-ping" />
              <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest font-bold">ACTIVO EN PROYECTOS</span>
            </div>
          </div>

          {/* Floating diagnostic load stats bar on widescreen frame */}
          <div className="absolute top-6 right-6 z-10 hidden sm:flex items-center gap-2.5 bg-black/70 border border-white/15 backdrop-blur-md px-4 py-2.5 rounded-xl font-mono text-[10px] text-emerald-400">
            <Zap size={11} className="animate-pulse" />
            <span className="text-stone-200">99.8% Perf de Carga</span>
          </div>
        </motion.div>

        {/* Credentials below image ONLY for mobile */}
        <div className="md:hidden bg-white/[0.02] border border-white/5 p-4 rounded-2xl flex flex-col gap-2 relative z-10">
          <div>
            <span className="block font-mono text-[10px] font-bold tracking-widest text-white">ESLENDER MACIAS</span>
            <span className="text-stone-400 font-mono text-[8px] block mt-0.5 uppercase">// VISUAL ARCHITECT & LEAD DEVELOPER</span>
          </div>
          <div className="w-full h-[1px] bg-white/5" />
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block animate-ping" />
            <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest font-bold">ACTIVO EN PROYECTOS</span>
          </div>
        </div>

        {/* Bottom Bento Content Grid: Deep Journey details left, traits and skills tags right */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-16 pt-4">
          
          {/* Left Column (col-span-12 lg:col-span-6): Story & Statement */}
          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:col-span-6 space-y-6"
          >
            <h4 className="font-mono text-emerald-400 text-sm sm:text-base font-bold uppercase tracking-widest block">
              // FILOSOFÍA DE DESARROLLO
            </h4>
            <div className="space-y-5 text-stone-200 text-base leading-relaxed font-normal">
              <p>
                Llevo <strong className="font-extrabold text-white">más de 5 años</strong> transformando ideas en <strong className="font-extrabold text-white">plataformas digitales de alta gama</strong>. No me limito a que tu web "se vea bien"; me aseguro de que funcione rápido, ofrezca una <strong className="font-extrabold text-white">maravillosa experiencia de usuario</strong> y <strong className="font-extrabold text-white">convierta visitantes en clientes</strong>.
              </p>
              <p className="text-stone-300 text-base leading-relaxed font-normal">
                Combino un <strong className="font-extrabold text-white">diseño minimalista y directo</strong>—sin ornamentos innecesarios para no distraer al usuario—con <strong className="font-extrabold text-white">tecnología de punta</strong>, creando verdaderos <strong className="font-extrabold text-white">motores de venta</strong>.
              </p>
            </div>

            {/* Strategic CTA Call to Action to persuade user */}
            <div className="pt-6 flex flex-wrap items-center gap-4">
              <a
                href="https://calendly.com/eslendermacias/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-hover inline-flex items-center gap-2.5 bg-gradient-to-r from-purple-600 via-purple-700 to-emerald-500 text-white font-mono text-[11px] font-bold py-3.5 px-6 rounded-full border border-white/10 shadow-lg hover:shadow-purple-500/20 active:scale-95 transition-all duration-300 uppercase cursor-pointer animate-pulse-glow"
              >
                <CalendarRange size={13} />
                <span>AGENDAR LLAMADA DE 30 MIN</span>
                <ArrowUpRight size={13} className="text-emerald-300" />
              </a>
              <span className="font-mono text-xs sm:text-sm text-stone-500 font-bold uppercase tracking-widest block">// CUPO LIMITADO SEMANAL</span>
            </div>
          </motion.div>

          {/* Right Column (col-span-12 lg:col-span-6): Bento Attributes + Magnetic Skills */}
          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:col-span-6 space-y-8"
          >
            
            {/* Traits Core Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white/[0.02] border border-white/5 hover:border-purple-500/30 rounded-2xl transition-all duration-300 flex items-start gap-3 group/trait">
                <div className="p-2 bg-purple-500/10 rounded-xl group-hover/trait:bg-purple-500/20 transition-all duration-300">
                  <Laptop size={16} className="text-purple-400" />
                </div>
                <div>
                  <h5 className="font-mono text-white text-sm font-bold uppercase tracking-wider mb-1">Diseño & Código</h5>
                  <p className="text-stone-300 text-base leading-relaxed">Sitios visualmente impactantes que cargan en milisegundos.</p>
                </div>
              </div>

              <div className="p-4 bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 rounded-2xl transition-all duration-300 flex items-start gap-3 group/trait">
                <div className="p-2 bg-emerald-500/10 rounded-xl group-hover/trait:bg-emerald-500/20 transition-all duration-300">
                  <Briefcase size={16} className="text-emerald-400" />
                </div>
                <div>
                  <h5 className="font-mono text-white text-sm font-bold uppercase tracking-wider mb-1">+35 Activos</h5>
                  <p className="text-stone-300 text-base leading-relaxed">Plataformas construidas estratégicamente para vender.</p>
                </div>
              </div>

              <div className="p-4 bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 rounded-2xl transition-all duration-300 flex items-start gap-3 group/trait">
                <div className="p-2 bg-cyan-500/10 rounded-xl group-hover/trait:bg-cyan-500/20 transition-all duration-300">
                  <HeartHandshake size={16} className="text-cyan-400" />
                </div>
                <div>
                  <h5 className="font-mono text-white text-sm font-bold uppercase tracking-wider mb-1">Comunicación Clara</h5>
                  <p className="text-stone-300 text-base leading-relaxed">Cero tecnicismos, reportes transparentes y cercanía constante.</p>
                </div>
              </div>

              <div className="p-4 bg-white/[0.02] border border-white/5 hover:border-pink-500/30 rounded-2xl transition-all duration-300 flex items-start gap-3 group/trait">
                <div className="p-2 bg-pink-500/10 rounded-xl group-hover/trait:bg-pink-500/20 transition-all duration-300">
                  <Award size={16} className="text-pink-400" />
                </div>
                <div>
                  <h5 className="font-mono text-white text-sm font-bold uppercase tracking-wider mb-1">Estilo Directo</h5>
                  <p className="text-stone-300 text-base leading-relaxed">Interfaces limpias que captan la atención y guían al usuario sin fricciones.</p>
                </div>
              </div>
            </div>

            {/* Skills Tag Section */}
            <div className="space-y-4 pt-4 border-t border-white/5">
              <h4 className="font-mono text-stone-500 text-[10px] uppercase tracking-widest flex items-center gap-2">
                <Target size={11} className="text-cyan-400" />
                // HABILIDADES CLAVE (MAGNETIC TAGS)
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {SKILLS_LIST.map((skill) => (
                  <MagneticTag key={skill} text={skill} />
                ))}
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

// Subcomponent to deliver the request for magnetic hover tags
function MagneticTag({ text }: { text: string; key?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.45, y: y * 0.45 }); // Scale pull strength to 45%
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 180, damping: 15 }}
      className="interactive-hover bg-neutral-900 hover:bg-zinc-800 text-stone-300 font-mono text-[11px] py-1.5 px-3.5 rounded-full border border-white/5 uppercase transition-colors duration-300 shadow-sm inline-block cursor-pointer select-none"
    >
      {text}
    </motion.div>
  );
}
