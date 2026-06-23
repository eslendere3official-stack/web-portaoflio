import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown, AppWindow, Cpu, Sparkles, CalendarRange, ArrowUpRight } from "lucide-react";
import DarkVeil from "./DarkVeil";
import { TextAnimate } from "./ui/TextAnimate";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll triggers for text fade or scale
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  // Capture mouse coordinates for mouse-parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Normalize values between -1 and 1
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Compute coordinate shifts for parallax objects
  const parallaxX_fast = mousePos.x * 35;
  const parallaxY_fast = mousePos.y * 35;
  const parallaxX_slow = mousePos.x * -15;
  const parallaxY_slow = mousePos.y * -15;

  const scrollToPortfolio = () => {
    const el = document.getElementById("portfolio");
    if (el) {
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(el, { duration: 1.2, easing: (t: number) => 1 - Math.pow(1 - t, 3) });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const scrollToAbout = () => {
    const el = document.getElementById("about-section");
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
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-12 py-24 overflow-hidden bg-radial from-stone-950 via-neutral-950 to-black select-none"
    >
      {/* DarkVeil Open-source Interactive Background object */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <DarkVeil
          hueShift={280}
          noiseIntensity={0.0}
          scanlineIntensity={0.12}
          speed={0.4}
          scanlineFrequency={3.0}
          warpAmount={0.08}
          resolutionScale={0.8}
        />
      </div>

      {/* Background ambient lighting blobs */}
      <motion.div
        className="absolute w-[45vw] h-[45vw] max-w-[600px] rounded-full bg-violet-700/10 blur-[130px] top-[10%] left-[5%] pointer-events-none z-1"
        style={{
          x: parallaxX_slow,
          y: parallaxY_slow,
          scale: bgScale,
        }}
      />
      <motion.div
        className="absolute w-[35vw] h-[35vw] max-w-[500px] rounded-full bg-emerald-500/10 blur-[110px] bottom-[15%] right-[5%] pointer-events-none z-1"
        style={{
          x: parallaxX_fast,
          y: parallaxY_fast,
          scale: bgScale,
        }}
      />

      {/* Decorative Parallax Grid Board */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-1" />

      {/* Hero Content Area */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 w-full max-w-6xl flex flex-col items-center justify-center text-center mt-8"
      >
        {/* Modernist pill tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] md:text-xs font-mono text-emerald-300 tracking-[0.1em] hover:bg-white/10 transition-all duration-300 pointer-events-auto cursor-pointer"
        >
          <Sparkles size={11} className="text-emerald-400 animate-spin-slow" />
          <span>Diseño gráfico | Web | UI UX | Vibe Coding</span>
        </motion.div>

        {/* Headline with premium gradient highlighted keywords */}
        <div className="w-full h-auto mb-8 max-w-5xl">
          <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight leading-[1.12] text-white uppercase">
            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent font-black">Experiencias digitales</span> que atraen, retienen y <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent font-black">convierten</span>.
          </h1>
        </div>

        {/* Sub-copy: "Diseño y desarrollo estratégico para marcas que buscan resultados reales" */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl text-stone-200 text-sm sm:text-base md:text-lg lg:text-xl font-light mb-10 leading-relaxed"
        >
          Diseño interfaces premium y desarrollo sitios web ultrarrápidos. Sin jerga técnica ni complicaciones, solo soluciones digitales rentables para marcas que buscan escalar.
        </motion.p>

        {/* Hero Strategic Prompt CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-12 pointer-events-auto flex flex-col sm:flex-row items-center gap-4 relative z-20"
        >
          <a
            href="https://calendly.com/eslendermacias/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-hover inline-flex items-center gap-3 bg-gradient-to-r from-purple-400 to-emerald-400 text-stone-950 font-display font-bold text-xs py-4 px-8 rounded-full shadow-2xl transition-all duration-300 transform scale-100 uppercase cursor-pointer animate-pulse-glow hover:scale-105"
          >
            <CalendarRange size={14} className="animate-pulse text-stone-950" />
            <span>RESERVAR SESIÓN ESTRATÉGICA</span>
            <ArrowUpRight size={13} className="text-stone-950" />
          </a>
          <button 
            onClick={scrollToPortfolio}
            className="interactive-hover font-display font-bold text-xs text-stone-300 hover:text-white transition-all duration-300 py-4 px-8 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 uppercase tracking-widest scale-100 hover:scale-105 cursor-pointer"
          >
            VER PROYECTOS ↓
          </button>
        </motion.div>

        {/* Call-to-action trigger */}
        <motion.button
          onClick={scrollToAbout}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="flex items-center gap-2 group text-xs font-mono text-stone-400 hover:text-white cursor-pointer transition-colors duration-300 pointer-events-auto"
        >
          <span>DESCUBRIR MÁS</span>
          <ChevronDown size={14} className="group-hover:translate-y-1 transition-transform duration-300 text-purple-400" />
        </motion.button>
      </motion.div>

      {/* Interactive geometric status dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-ping" />
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block absolute top-0 left-0" />
      </div>
    </section>
  );
}
