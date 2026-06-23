import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../data";
import { CheckCircle2, Sparkles, ArrowRight, Layers, Compass, Eye, Paintbrush, BookOpen, Droplet, Globe, Code, Zap, ShoppingBag, Cpu } from "lucide-react";
import { TextAnimate } from "./ui/TextAnimate";

// Register the ScrollTrigger plugin in GSAP
gsap.registerPlugin(ScrollTrigger);

const getFeatureIcon = (feature: string) => {
  const norm = feature.toLowerCase();
  if (norm.includes("prototipos")) return <Layers size={16} className="text-purple-400 mt-1 flex-shrink-0 animate-pulse" />;
  if (norm.includes("mapas") || norm.includes("navegación")) return <Compass size={16} className="text-cyan-400 mt-1 flex-shrink-0 animate-spin-slow" />;
  if (norm.includes("pruebas")) return <Eye size={16} className="text-pink-400 mt-1 flex-shrink-0" />;
  if (norm.includes("logotipos")) return <Paintbrush size={16} className="text-yellow-400 mt-1 flex-shrink-0" />;
  if (norm.includes("manual")) return <BookOpen size={16} className="text-emerald-400 mt-1 flex-shrink-0" />;
  if (norm.includes("paletas") || norm.includes("color")) return <Droplet size={16} className="text-red-400 mt-1 flex-shrink-0" />;
  if (norm.includes("wordpress") || norm.includes("elementor")) return <Globe size={16} className="text-sky-400 mt-1 flex-shrink-0" />;
  if (norm.includes("react") || norm.includes("flutter")) return <Code size={16} className="text-indigo-400 mt-1 flex-shrink-0" />;
  if (norm.includes("velocidad") || norm.includes("rendimiento")) return <Zap size={16} className="text-amber-400 mt-1 flex-shrink-0 animate-bounce" style={{ animationDuration: "2s" }} />;
  if (norm.includes("tiendas") || norm.includes("publicación")) return <ShoppingBag size={16} className="text-teal-400 mt-1 flex-shrink-0" />;
  if (norm.includes("código") || norm.includes("escalable")) return <Cpu size={16} className="text-emerald-400 mt-1 flex-shrink-0" />;
  
  return <CheckCircle2 size={16} className="text-emerald-400 mt-1 flex-shrink-0" />;
};

const renderFormattedText = (text: string) => {
  if (!text) return "";
  if (!text.includes("**")) return text;
  
  const parts = text.split("**");
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return <strong key={index} className="font-extrabold text-white">{part}</strong>;
    }
    return part;
  });
};

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const trigger = triggerRef.current;
    if (!section || !trigger) return;

    // Create entrance animation that runs once
    const entryAnim = gsap.fromTo(".service-pane-reveal", 
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: trigger,
          start: "top 80%",
          once: true,
        },
      }
    );

    if (isMobile) {
      // Create ScrollTriggers for vertical panel offsets to swap background colors on mobile
      const panels = gsap.utils.toArray(".service-hover-target");
      const triggers: ScrollTrigger[] = [];

      panels.forEach((panel: any, index: number) => {
        const t = ScrollTrigger.create({
          trigger: panel,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => {
            if (self.isActive) {
              setActiveServiceIndex(index);
            }
          },
        });
        triggers.push(t);
      });

      return () => {
        entryAnim.scrollTrigger?.kill();
        entryAnim.kill();
        triggers.forEach((t) => t.kill());
      };
    }

    // Calculate dynamic horizontal translation representation
    const totalPanels = SERVICES.length;
    
    // Create the GSAP ScrollTrigger pin animation
    const pin = gsap.fromTo(
      section,
      { x: 0 },
      {
        x: () => -(section.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: trigger,
          pin: true,
          scrub: 0.1,
          start: "top top",
          end: () => `+=${section.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          // Track when panel indexes transition to update active status
          onUpdate: (self) => {
            const progress = self.progress;
            const index = Math.min(
              Math.floor(progress * totalPanels),
              totalPanels - 1
            );
            setActiveServiceIndex(index);
          },
        },
      }
    );

    return () => {
      // Destory pins and triggers cleanly on unmount to prevent memory leaks
      entryAnim.scrollTrigger?.kill();
      entryAnim.kill();
      pin.scrollTrigger?.kill();
      pin.kill();
    };
  }, [isMobile]);

  // Helper background color changes based on active panel
  const getBackgroundColor = (index: number) => {
    switch (index) {
      case 0: return "bg-neutral-950 text-purple-100";
      case 1: return "bg-neutral-900 text-cyan-100";
      case 2: return "bg-neutral-950 text-emerald-100";
      case 3: return "bg-neutral-900 text-purple-100";
      default: return "bg-black text-stone-100";
    }
  };

  const handleServiceRequest = (e: React.MouseEvent, title: string) => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent) || window.innerWidth < 768;
    
    if (isMobile) {
      e.preventDefault();
      const messageText = `Hola Eslender, vi tu portafolio y me gustaría solicitar información para el servicio de: ${title}.`;
      const waUrl = `https://wa.me/584122513605?text=${encodeURIComponent(messageText)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } else {
      e.preventDefault();
      const messageText = `Hola Eslender, estoy interesado en tu servicio de: ${title}. Me gustaría platicar sobre mi proyecto y mis objetivos comerciales.`;
      
      // Dispatch custom event to pre-populate the Formspree Contact Form message field
      const prefillEvent = new CustomEvent("prefill-contact-form", { detail: messageText });
      window.dispatchEvent(prefillEvent);
      
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        const lenis = (window as any).lenis;
        if (lenis) {
          lenis.scrollTo(contactEl, { duration: 1.2, easing: (t: number) => 1 - Math.pow(1 - t, 3) });
        } else {
          contactEl.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        // Fallback: mailto link
        const mailUrl = `mailto:eslendermacias@gmail.com?subject=${encodeURIComponent("Solicitud de Servicio: " + title)}&body=${encodeURIComponent(messageText)}`;
        window.location.href = mailUrl;
      }
    }
  };

  return (
    <div 
      ref={triggerRef} 
      id="services" 
      className={`transition-colors duration-700 overflow-hidden ${getBackgroundColor(activeServiceIndex)}`}
    >
      {/* Horizontal horizontal wrapper container */}
      <div 
        ref={sectionRef} 
        className="flex flex-col lg:flex-row lg:h-screen items-center relative"
        style={isMobile ? { width: "100%" } : { width: `${SERVICES.length * 100}vw` }}
      >
        {SERVICES.map((service, index) => (
          <div
            key={service.id}
            className="w-full lg:w-screen min-h-screen lg:h-full flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 lg:px-24 py-20 lg:py-24 relative flex-shrink-0 service-hover-target"
          >
            {/* Index label indicator */}
            <div className="absolute top-12 left-6 md:left-12 lg:left-24 font-mono text-xs sm:text-sm text-stone-400 uppercase tracking-widest flex items-center gap-3 select-none font-bold">
              <span className="text-emerald-400 font-bold">0{index + 1} / 0{SERVICES.length}</span>
              <span className="text-stone-700">|</span>
              <span>SERVICIOS QUE TRANSFORMAN IDEAS</span>
            </div>

            {/* Left Column: Fixed details summary cards */}
            <div className="w-full lg:w-5/12 flex flex-col justify-center text-left pt-8 lg:pt-0 service-pane-reveal">
              <span className="text-sm sm:text-base font-mono tracking-widest text-emerald-400 font-bold uppercase mb-3 block">
                {service.title}
              </span>
              <h3 className="font-display text-3xl md:text-4xl lg:text-5xl xl:text-5.5xl text-white font-extrabold leading-tight tracking-tight mb-6 uppercase">
                {service.tagline}
              </h3>
              <p className="text-stone-200 text-base leading-relaxed mb-6 max-w-lg font-normal">
                {renderFormattedText(service.description)}
              </p>

              {/* Grid or bullet list of service structures */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    {getFeatureIcon(feature)}
                    <span className="text-xs sm:text-sm font-mono text-stone-300 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Strategic service booking action trigger */}
              <button
                onClick={(e) => handleServiceRequest(e, service.title)}
                className="interactive-hover inline-flex items-center gap-2.5 bg-gradient-to-r from-purple-400 to-emerald-400 text-stone-950 font-display font-bold text-xs py-4 px-8 rounded-full shadow-lg hover:shadow-purple-500/20 active:scale-95 transition-all duration-300 uppercase cursor-pointer animate-pulse-glow hover:scale-105 self-start mt-2 select-none"
              >
                <span>
                  {service.id === "branding" ? "Solicitar Branding" : `Solicitar ${service.title}`}
                </span>
                <ArrowRight size={12} className="text-stone-950" />
              </button>
            </div>

            {/* Right Column: Visual layout of panel */}
            <div className="w-full lg:w-6/12 h-[350px] lg:h-[450px] mt-8 lg:mt-0 flex items-center justify-center relative overflow-hidden rounded-3xl border border-white/5 bg-neutral-900 group service-pane-reveal">
              {service.image && (
                <img 
                  src={service.image} 
                  alt={service.title} 
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              )}
            </div>

            {/* Hint of scroll to next section */}
            <div className="absolute bottom-6 right-6 md:right-12 lg:right-24 font-mono text-[9px] text-stone-600 select-none hidden lg:block uppercase tracking-wider">
              Desliza en vertical para navegar • Scroll vertical
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
