import React from "react";
import { motion } from "motion/react";
import { Award, Building2, Globe2, Sparkles } from "lucide-react";

interface Client {
  name: string;
  location: string;
  tag?: string;
}

const clients: Client[] = [
  { name: "GRAND AND BUSINESS DEVELOPMENT", location: "USA", tag: "Enterprise" },
  { name: "ZALTO", location: "Austria", tag: "Lux Brand" },
  { name: "HYO", location: "Colombia", tag: "SaaS Startup" },
  { name: "Marketing para Psicólogos", location: "España", tag: "Lead Gen Agency" },
  { name: "VEPER Digital", location: "Venezuela", tag: "Visual Tech" },
  { name: "Toqen S.R.L", location: "Bolivia - EE.UU.", tag: "Fintech Core" },
  { name: "Merkatail", location: "México", tag: "E-Commerce" },
  { name: "Pixelfy", location: "Brasil", tag: "Growth Marketing" },
  { name: "Ddmetrics", location: "México", tag: "Analytics SaaS" }
];

export default function ClientCarousel() {
  // Let's replicate list to ensure it spans across the screen seamlessly
  const repeatedClients = [...clients, ...clients, ...clients, ...clients];

  return (
    <section 
      id="clients-carousel" 
      className="relative py-14 bg-neutral-950 border-y border-white/5 overflow-hidden select-none"
    >
      {/* Decorative dark background flares */}
      <div className="absolute left-[30%] top-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <span className="text-xs sm:text-sm font-mono tracking-widest text-emerald-400 font-bold uppercase block mb-1">
              // SOCIEDADES GLOBALES
            </span>
            <h4 className="font-display text-xl sm:text-2xl lg:text-3xl text-white font-bold tracking-wide uppercase leading-tight md:leading-tight">
              {/* Accented word: TRABAJÉ has 'É' -> Use a serif font in lowercase as instructed */}
              <span className="bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent font-black">TRABAJÉ</span>{" "}
              CON MARCAS DE RELEVANCIA
            </h4>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-stone-300 font-semibold uppercase">
            <Globe2 size={14} className="text-emerald-400 animate-pulse" />
            <span>PRESENCIA EN AMÉRICA, EUROPA Y LATAM</span>
          </div>
        </motion.div>
      </div>

      {/* Infinite scrolling row */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full overflow-hidden flex py-4 bg-black/30 border-y border-white/[0.02]"
      >
        {/* Symmetrical gradient masks for professional overlay fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-48 bg-gradient-to-r from-neutral-950 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-48 bg-gradient-to-l from-neutral-950 to-transparent z-20 pointer-events-none" />

        {/* Scrolling wrapper */}
        <div className="animate-marquee-left flex gap-6 items-center">
          {repeatedClients.map((client, idx) => (
            <div 
              key={`client-${idx}`}
              className="group shrink-0 flex items-center gap-3.5 bg-neutral-900 border border-white/10 hover:border-purple-500/20 px-6 py-4.5 rounded-2xl transition-all duration-300 backdrop-blur-sm relative overflow-hidden cursor-pointer shadow-md"
            >
              {/* Inner ambient flare */}
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-purple-500/25 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-stone-200 group-hover:text-purple-300 transition-colors">
                <Building2 size={14} />
              </div>

              <div className="text-left">
                <span className="block font-display text-[11px] sm:text-xs text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-emerald-200 transition-all duration-300 font-bold uppercase tracking-wide">
                  {/* Highlight accented words in client names using serif styling */}
                  {client.name.includes("Psicólogos") ? (
                    <>
                      Marketing para{" "}
                      <span className="font-serif italic text-purple-300 tracking-normal capitalize font-normal px-0.5">Psicólogos</span>
                    </>
                  ) : client.name.includes("México") ? (
                    <>
                      {client.name.replace(" (México)", "")}{" "}
                      <span className="font-serif italic text-purple-300 tracking-normal capitalize font-normal px-0.5">México</span>
                    </>
                  ) : (
                    client.name
                  )}
                </span>
                
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-mono text-stone-200 uppercase font-bold">
                    {client.location}
                  </span>
                  <span className="w-1 h-1 bg-stone-500 rounded-full" />
                  <span className="text-[9px] font-mono text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-400/30 uppercase tracking-tight font-bold">
                    {client.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
