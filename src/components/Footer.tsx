import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { Sparkles, CalendarRange, ArrowUpRight, Mail, Linkedin, Dribbble, Globe2 } from "lucide-react";
import { TextAnimate } from "./ui/TextAnimate";
import ColorBends from "./ColorBends";
import MagicRings from "./MagicRings";
import { LegalPageType } from "../types";

interface FooterProps {
  onOpenLegal: (type: LegalPageType) => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  
  // Magnetic spring physics variables
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setBtnOffset({ x: x * 0.35, y: y * 0.35 }); // Pull offset at 35%
  };

  const handleMouseLeave = () => {
    setBtnOffset({ x: 0, y: 0 });
    setIsCtaHovered(false);
  };

  const handleMouseEnter = () => {
    setIsCtaHovered(true);
  };

  return (
    <div className="w-full flex flex-col bg-black">
      {/* ========================================== */}
      {/* SECTION 1: FULL SCREEN "LISTO PARA ESCALAR" */}
      {/* ========================================== */}
      <section
        id="cta-escalar"
        className="relative min-h-screen w-full flex flex-col justify-center items-center py-20 px-6 md:px-12 bg-black overflow-hidden border-t border-white/5 select-none"
      >
        {/* Spectacular interactive background MagicRings from React Bits with Purple to Green colors */}
        <div className="absolute inset-0 z-0 overflow-hidden opacity-45 hover:opacity-75 transition-opacity duration-1000">
          <MagicRings
            color="#a855f7"
            colorTwo="#34d399"
            ringCount={9}
            speed={0.6}
            attenuation={8}
            lineThickness={1.8}
            baseRadius={0.35}
            radiusStep={0.09}
            scaleRate={0.04}
            opacity={0.8}
            blur={0}
            noiseAmount={0.08}
            rotation={35}
            ringGap={1.4}
            fadeIn={0.7}
            fadeOut={0.6}
            followMouse={true}
            mouseInfluence={0.25}
            hoverScale={1.15}
            parallax={0.06}
            clickBurst={true}
          />
        </div>

        {/* Decorative grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none opacity-40" />

        <div className="max-w-6xl mx-auto flex flex-col justify-center items-center relative z-10 w-full text-center">
          
          {/* Subtle category label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] md:text-xs font-mono text-emerald-300 tracking-[0.15em] uppercase"
          >
            <Sparkles size={11} className="text-emerald-400 animate-pulse" />
            <span>EMPEZAR EL CAMINO</span>
          </motion.div>

          {/* Massive Viewport Title with Gradient Highlighted Keyword */}
          <div className="w-full text-center mb-8 select-none">
            <h2 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-[7.5vw] leading-none tracking-tighter text-white uppercase">
              ¿Listo para <span className="bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent font-black block sm:inline">escalar</span>?
            </h2>
          </div>

          {/* Strategic Call to Action reservation block */}
          <div className="flex flex-col items-center justify-center max-w-2xl">
            <p className="font-mono text-xs md:text-sm text-stone-300 tracking-wider uppercase text-center mb-10 leading-relaxed max-w-xl">
              Reserva una sesión estratégica gratuita de 30 minutos y transformemos tus ideas en activos que vendan continuamente.
            </p>

            {/* Magnetic Active booking link button - Animate with continuous elegant pulse-glow */}
            <motion.a
              ref={buttonRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onMouseEnter={handleMouseEnter}
              animate={{ x: btnOffset.x, y: btnOffset.y }}
              transition={{ type: "spring", stiffness: 180, damping: 12 }}
              href="https://calendly.com/eslendermacias/30min" // Standard generic strategy scheduling
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-hover inline-flex items-center gap-2.5 bg-gradient-to-r from-purple-500 to-emerald-400 text-stone-950 font-display font-extrabold text-[11px] sm:text-sm py-3.5 px-6 sm:py-4.5 sm:px-9 rounded-full border border-white/10 shadow-2xl transition-all duration-300 transform scale-100 uppercase cursor-pointer animate-pulse-glow hover:scale-105 whitespace-nowrap lg:relative"
            >
              <CalendarRange size={15} className="animate-pulse text-stone-950" />
              <span>RESERVAR MI SESIÓN</span>
              <ArrowUpRight size={14} className="text-stone-950" />
            </motion.a>
          </div>

        </div>

        {/* Dynamic status coordinates indicators */}
        <div className="absolute bottom-8 left-6 md:left-12 font-mono text-[9px] text-stone-600 hidden md:block">
          // STATUS: DISPONIBLE PARA NUEVOS PROYECTOS Q3-Q4
        </div>
        <div className="absolute bottom-8 right-6 md:right-12 font-mono text-[9px] text-stone-600 hidden md:block">
          LATITUD // 9.008° N, 67.221° W
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 2: THE FOOTER (MIN 50% HEIGHT)     */}
      {/* ========================================== */}
      <footer
        id="footer-section"
        className="relative min-h-[60vh] flex flex-col justify-between pt-20 pb-12 px-6 md:px-12 lg:px-20 bg-neutral-950 select-none border-t border-white/5 overflow-hidden w-full align-middle"
      >
        <div className="w-full flex flex-col justify-between h-full relative z-10 flex-grow">
          
          {/* Main Footer Grid spanning fully responsive columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5 items-start relative z-10 text-left">
            
            {/* Column 1: Strategic Manifesto / Final Phrase (Spans 5 columns) */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase block">
                // PROPÓSITO ESTRATÉGICO
              </span>
              <p className="text-sm md:text-base font-sans text-stone-200 leading-relaxed font-light pr-4">
                "No soy el clásico diseñador que se esconde detrás de términos técnicos complejos que nadie entiende, ni una IA que genera plantillas genéricas. Soy tu socio estratégico."
              </p>
              <div className="inline-flex items-center gap-2 text-[10px] font-mono text-stone-500 uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Enfoque en alta conversión</span>
              </div>
            </div>

            {/* Column 2: Services (Spans 2.5 columns on large screen) */}
            <div className="lg:col-span-2.5 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase block">
                // SERVICIOS
              </span>
              <ul className="space-y-2.5 font-mono text-xs text-stone-300">
                <li className="hover:text-emerald-400 transition-colors duration-300 cursor-pointer">
                  Diseño UI/UX
                </li>
                <li className="hover:text-emerald-400 transition-colors duration-300 cursor-pointer">
                  Diseño Gráfico
                </li>
                <li className="hover:text-emerald-400 transition-colors duration-300 cursor-pointer">
                  Desarrollo Web
                </li>
                <li className="hover:text-emerald-400 transition-colors duration-300 cursor-pointer">
                  Desarrollo Móvil / Apps Android
                </li>
              </ul>
            </div>

            {/* Column 3: Legals (Spans 2 columns on large screen) */}
            <div className="lg:col-span-2 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase block">
                // LEGALES
              </span>
              <ul className="space-y-2.5 font-mono text-xs text-stone-400">
                <li>
                  <button 
                    onClick={() => onOpenLegal("privacy")}
                    className="hover:text-emerald-400 transition-colors duration-300 text-left cursor-pointer"
                  >
                    Política de Privacidad
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onOpenLegal("terms")}
                    className="hover:text-emerald-400 transition-colors duration-300 text-left cursor-pointer"
                  >
                    Aviso legal y condiciones
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onOpenLegal("cookies")}
                    className="hover:text-emerald-400 transition-colors duration-300 text-left cursor-pointer"
                  >
                    Política de Cookies
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact & Social Badges (Spans 2.5 columns) */}
            <div className="lg:col-span-2.5 space-y-5">
              <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase block">
                // CONTACTO
              </span>
              
              {/* Interactive clean circular social badges with micro-interactions */}
              <div className="flex items-center gap-3 select-none">
                <a
                  href="https://www.behance.net/Eslender"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-neutral-900 border border-neutral-800 hover:border-purple-500/50 hover:bg-purple-950/20 text-stone-300 hover:text-purple-400 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 flex items-center justify-center shadow-lg"
                  title="Behance"
                >
                  <Globe2 size={15} />
                </a>
                <a
                  href="mailto:eslendermacias@gmail.com"
                  className="bg-neutral-900 border border-neutral-800 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-stone-300 hover:text-emerald-400 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 flex items-center justify-center shadow-lg"
                  title="Correo"
                >
                  <Mail size={15} />
                </a>
                <a
                  href="https://www.dribbble.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-neutral-900 border border-neutral-800 hover:border-pink-500/50 hover:bg-pink-950/20 text-stone-300 hover:text-pink-400 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 flex items-center justify-center shadow-lg"
                  title="Dribbble"
                >
                  <Dribbble size={15} />
                </a>
                <a
                  href="https://www.linkedin.com/in/eslendermacias/?skipRedirect=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-neutral-900 border border-neutral-800 hover:border-purple-500/50 hover:bg-purple-950/20 text-stone-300 hover:text-purple-400 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 flex items-center justify-center shadow-lg"
                  title="LinkedIn"
                >
                  <Linkedin size={15} />
                </a>
              </div>

              {/* Direct links to email and mobile phone in a single line layout */}
              <div className="space-y-1.5 font-mono text-[11px] text-stone-300">
                <p>
                  <a
                    href="mailto:eslendermacias@gmail.com"
                    className="hover:text-emerald-400 transition-colors duration-300 font-semibold"
                  >
                    eslendermacias@gmail.com
                  </a>
                </p>
                <p className="whitespace-nowrap">
                  <a
                    href="https://wa.me/584122513605?text=Hola%20Eslender,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20sobre%2520un%2520proyecto."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-400 hover:text-emerald-400 transition-colors duration-300 font-bold tracking-wider"
                  >
                    (+58) 412 251 36 05
                  </a>
                </p>
              </div>
            </div>

          </div>

          {/* Copyright banner custom rows */}
          <div className="flex flex-col sm:flex-row justify-between items-center py-8 font-mono text-[10px] text-stone-500 gap-4 relative z-10 text-center sm:text-left">
            <div>
              2026 © Eslender. Todos los derechos reservados.
            </div>
            <div className="text-stone-450 hover:text-stone-300 transition-colors">
              Diseño y Desarrollo por Eslender | UI UX / DEV / BRAND
            </div>
          </div>

          {/* Gigantic "ESLENDER" Brand text inside Footer */}
          <div className="w-full text-center mt-6 select-none overflow-hidden relative pointer-events-none">
            <h1 className="font-display font-black tracking-[-0.055em] text-transparent bg-clip-text bg-gradient-to-b from-neutral-800/80 via-neutral-700/55 to-neutral-900/10 leading-none m-0 text-[19.5vw] sm:text-[16vw] md:text-[18vw] lg:text-[20vw] uppercase select-none">
              ESLENDER
            </h1>
          </div>

        </div>

        {/* Ambient radial lighting at the very bottom center */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-36 bg-gradient-to-t from-emerald-500/5 to-transparent blur-3xl pointer-events-none" />
      </footer>
    </div>
  );
}
