import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Quote, Sparkles, MessageSquare, Heart, Star, ChevronRight, CalendarRange, ArrowUpRight } from "lucide-react";

interface Testimonial {
  id: number;
  client: string;
  role: string;
  text: string;
  location: string;
}

const row1: Testimonial[] = [
  {
    id: 1,
    client: "Arbol de Vida Church",
    role: "Liderazgo Institucional",
    location: "México / Latam",
    text: "Necesitábamos un sitio web para nuestra iglesia, y Eslender entendió perfectamente lo que queríamos. Escuchó nuestras necesidades y nos entregó un proyecto completo que superó nuestras expectativas. Incluso mejoró nuestro logotipo, dándole un toque profesional y moderno. Sin duda, hizo un trabajo excelente."
  },
  {
    id: 2,
    client: "Trasciende Foundation",
    role: "Fundadores directivos",
    location: "Soporte Social",
    text: "Somos una fundación sin fines de lucro, y necesitábamos llegar a más personas para recibir donaciones y así poder ayudar a quienes más lo necesitan. Eslender no solo nos ayudó con la página web que buscábamos, sino que también desarrolló toda la estrategia para nuestras redes sociales, los sistemas de recaudación y mucho más. Nos entregó mucho más de lo que esperábamos. ¡Un trabajo excepcional!"
  },
  {
    id: 3,
    client: "HYM Creative Solutions",
    role: "Dirección Creativa",
    location: "Agencia de Diseño",
    text: "Queríamos renovar el diseño web de nuestra agencia, y para salir un poco de lo común, decidimos trabajar con alguien externo. Encontramos a Eslender, y realmente captó lo que teníamos en mente. El resultado fue justo lo que queríamos: un diseño fresco, innovador y muy profesional. ¡No podríamos estar más contentos con su trabajo!"
  },
  {
    id: 4,
    client: "Marketing para Psicólogos",
    role: "Socio de Adquisición Digital",
    location: "Agencia de Lead Gen",
    text: "Eslender fue el diseñador UI/UX principal de mi agencia. La verdad, hizo incontables webs especializadas en un nicho muy específico. No sé cómo lograba crear tantos diseños diferentes para el mismo tipo de proyecto, pero eso demuestra lo versátil y profesional que es. Un gran talento."
  },
  {
    id: 5,
    client: "HYO Colombia",
    role: "Product Owner",
    location: "SaaS Startup",
    text: "Estaba montando mi nueva web app y me recomendaron a Eslender. En Colombia hay mucho talento, pero decidí darle una oportunidad en remoto, ¡y no me arrepiento! Logró llevar mis ideas al siguiente nivel. Es justo lo que estaba buscando."
  }
];

const row2: Testimonial[] = [
  {
    id: 6,
    client: "GSH Andorra",
    role: "Dirección de Partners",
    location: "Andorra",
    text: "Nuestra agencia en Andorra necesitaba un diseñador UI/UX, y cuando entrevistamos a Eslender, hicimos click. Además de su talento para el diseño, destacó por su excelente comunicación verbal frente a los clientes, algo que valoramos muchísimo y que no siempre es fácil de encontrar."
  },
  {
    id: 7,
    client: "Javier Lopez",
    role: "Consultor Técnico Senior",
    location: "Colaborador Estratégico",
    text: "He trabajado con Eslender durante varios años, tanto en la misma agencia como compañeros como en proyectos independientes. Tenemos una excelente sinergia: su creatividad y enfoque en solucionar necesidades de los clientes se alinea perfectamente con mis habilidades."
  },
  {
    id: 8,
    client: "Pixelfy",
    role: "Director de Operaciones",
    location: "Brasil",
    text: "Conocí a Eslender haciendo networking, y desde entonces hemos colaborado en múltiples proyectos para mi agencia en Brasil, tanto personales como para clientes. A lo largo de este tiempo, he visto su notable evolución y crecimiento profesional."
  },
  {
    id: 9,
    client: "Horitzont LLC",
    role: "CEO & Fundador",
    location: "Estados Unidos",
    text: "Eslender me recuerda un poco a mí: es un visionario. Ha realizado diseños y desarrollos para mis clientes en varias partes del mundo, y estoy muy contento de ver que hoy tiene su propia agencia consolidada, asi que muchas felicidades por este logro."
  }
];

export default function Testimonials() {
  return (
    <>
      <section 
        id="testimonials-section" 
        className="relative py-28 bg-[#030303] text-white overflow-hidden select-none"
      >
      {/* Decorative ambient blurred backgrounds */}
      <div className="absolute right-[-10%] top-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute left-[-5%] bottom-1/4 w-[400px] h-[400px] bg-emerald-600/5 rounded-full blur-[110px] pointer-events-none" />

      {/* Grid lines layout accent overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-16 relative z-10">
        {/* Section Header with dynamic once-only scroll entrance */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-left"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm sm:text-base font-mono tracking-widest text-emerald-400 font-bold block">
              TESTIMONIOS // WORLDWIDE
            </span>
            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-ping" />
          </div>

          <h2 className="font-display text-[32px] md:text-[56px] lg:text-[76px] text-white tracking-tight leading-[1.1] max-w-4xl">
            La voz de <span className="font-serif italic font-normal text-purple-400">clientes</span> que{" "}
            <span className="bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent font-extrabold pr-1.5">
              multiplicaron sus ventas
            </span>
          </h2>

          <p className="font-sans text-stone-300 text-base font-normal mt-4 max-w-xl leading-relaxed">
            Descubre por qué marcas e instituciones globales confían en una metodología impulsada por <strong className="font-extrabold text-white">rentabilidad garantizada</strong> y <strong className="font-extrabold text-white">excelencia visual absoluta</strong>.
          </p>
        </motion.div>
      </div>

      {/* Testimonials Infinite Marquees Container with dynamic once-only scroll entrance */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="w-full flex flex-col gap-6 relative z-10"
      >
        
        {/* Row 1: Scrolling Left */}
        <div className="relative overflow-hidden w-full flex py-2 bg-gradient-to-r from-transparent via-white/[0.01] to-transparent border-y border-white/[0.03]">
          {/* Symmetrical fade masks */}
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-40 bg-gradient-to-r from-[#030303] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-40 bg-gradient-to-l from-[#030303] to-transparent z-20 pointer-events-none" />

          {/* Marquee Track 1 (repeated twice for seamless infinite effect) */}
          <div className="animate-marquee-left flex gap-6">
            {[...row1, ...row1, ...row1].map((testimonial, index) => (
              <TestimonialCard key={`row1-${testimonial.id}-${index}`} t={testimonial} cardBg="from-purple-950/20 to-neutral-900/30" />
            ))}
          </div>
        </div>

        {/* Row 2: Scrolling Right */}
        <div className="relative overflow-hidden w-full flex py-2">
          {/* Symmetrical fade masks */}
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-40 bg-gradient-to-r from-[#030303] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-40 bg-gradient-to-l from-[#030303] to-transparent z-20 pointer-events-none" />

          {/* Marquee Track 2 (repeated twice for seamless infinite effect) */}
          <div className="animate-marquee-right flex gap-6">
            {[...row2, ...row2, ...row2].map((testimonial, index) => (
              <TestimonialCard key={`row2-${testimonial.id}-${index}`} t={testimonial} cardBg="from-cyan-950/20 to-neutral-900/30" />
            ))}
          </div>
        </div>

      </motion.div>
    </section>

    {/* Dynamic Formspree Contact Form Section with Light-Themed Portfolio Aesthetic */}
    <section 
      id="contact" 
      className="relative py-28 px-6 md:px-12 bg-stone-50 text-stone-950 overflow-hidden select-none border-t border-stone-200/50"
    >
      {/* Decorative light ambient blurred backgrounds exactly as in WorkPortfolio */}
      <div className="absolute left-[5%] top-[25%] w-[500px] h-[500px] bg-purple-500/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute right-[5%] bottom-[15%] w-[500px] h-[500px] bg-emerald-500/[0.04] rounded-full blur-[120px] pointer-events-none" />
      
      {/* Structural grid background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <span className="text-sm sm:text-base font-mono tracking-widest text-purple-600 uppercase block mb-3 font-bold">// CONEXIÓN DIRECTA</span>
          <h2 className="font-display text-[32px] md:text-[56px] lg:text-[76px] text-stone-900 tracking-tight leading-[1.1] font-medium max-w-4xl mx-auto">
            Inicia tu <span className="font-serif italic font-normal text-purple-600">proyecto</span> <span className="bg-gradient-to-r from-purple-600 via-purple-700 to-emerald-500 bg-clip-text text-transparent font-extrabold">comercial</span> hoy
          </h2>
          <p className="text-stone-600 text-base mt-6 max-w-xl mx-auto font-normal leading-relaxed">
            Completa tus datos y hablemos sobre cómo <strong className="font-extrabold text-stone-950">multiplicar la rentabilidad</strong> y la <strong className="font-extrabold text-stone-950">conversión real de tu marca</strong>.
          </p>
        </motion.div>

        {/* Elegant light card container replacing dark neon wrappers with dynamic scroll-reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-stone-200/80 p-6 md:p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  </>
);
}

function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    const handlePrefill = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setFormState((prev) => ({
        ...prev,
        message: customEvent.detail
      }));
    };
    window.addEventListener("prefill-contact-form", handlePrefill);
    return () => {
      window.removeEventListener("prefill-contact-form", handlePrefill);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const response = await fetch("https://formspree.io/f/xeedvdoo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formState)
      });
      if (response.ok) {
        setStatus("success");
        setFormState({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-10 space-y-12">
        <div className="w-16 h-16 bg-emerald-550/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
          <Sparkles size={24} />
        </div>
        <div className="space-y-4">
          <h4 className="font-display text-xl text-stone-900 font-bold uppercase tracking-wide">¡Propuesta enviada con éxito!</h4>
          <p className="text-stone-600 text-xs md:text-sm max-w-md mx-auto leading-relaxed font-light">
            Gracias por contactarme. Analizaré tu idea y me comunicaré para agendar nuestra sesión estratégica de manera inmediata.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="block text-left text-[10px] font-mono text-stone-600 uppercase tracking-widest select-none font-bold">
            Nombre Completo
          </label>
          <input
            id="name"
            type="text"
            name="name"
            required
            value={formState.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full bg-stone-50/70 border border-stone-200 hover:border-purple-400 hover:bg-white focus:bg-white focus:border-purple-600 focus:ring-1 focus:ring-purple-500/20 px-4 py-3 rounded-xl text-xs md:text-sm text-stone-900 placeholder-stone-400 outline-none transition-all duration-300 font-display"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-left text-[10px] font-mono text-stone-600 uppercase tracking-widest select-none font-bold">
            Correo Corporativo
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            value={formState.email}
            onChange={handleChange}
            placeholder="johndoe@empresa.com"
            className="w-full bg-stone-50/70 border border-stone-200 hover:border-emerald-400 hover:bg-white focus:bg-white focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/20 px-4 py-3 rounded-xl text-xs md:text-sm text-stone-900 placeholder-stone-400 outline-none transition-all duration-300 font-display"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-left text-[10px] font-mono text-stone-600 uppercase tracking-widest select-none font-bold">
          ¿En qué te puedo ayudar?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={formState.message}
          onChange={handleChange}
          placeholder="Ej: Necesito rediseñar mi página web para que cargue más rápido y atraiga más clientes..."
          className="w-full bg-stone-50/70 border border-stone-200 hover:border-purple-400 hover:bg-white focus:bg-white focus:border-purple-600 focus:ring-1 focus:ring-purple-500/20 px-4 py-3 rounded-xl text-xs md:text-sm text-stone-900 placeholder-stone-400 outline-none transition-all duration-300 resize-none font-display leading-relaxed"
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-4 border-t border-stone-200/80">
        <p className="text-left text-[9px] font-mono text-stone-500 leading-snug max-w-sm select-none">
          Al enviar este formulario, tu información se direcciona de manera de acuerdo con políticas de seguridad de datos de alto estándar.
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="interactive-hover w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-3 bg-gradient-to-r from-purple-400 to-emerald-400 text-stone-950 font-display font-bold text-xs py-4 px-8 rounded-full shadow-lg hover:shadow-purple-500/10 active:scale-95 transition-all duration-300 uppercase cursor-pointer hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? (
            <>
              <span className="w-3 h-3 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
              <span>Enviando propuesta...</span>
            </>
          ) : (
            <>
              <span>ENVIAR PROPUESTA</span>
              <ArrowUpRight size={13} className="text-stone-950 font-bold" />
            </>
          )}
        </button>
      </div>

      {status === "error" && (
        <p className="text-red-400 text-xs text-left font-mono animate-pulse">
          Ocurrió un error al despachar tus datos. Inténtalo de nuevo o envía un email directamente.
        </p>
      )}
    </form>
  );
}

function TestimonialCard({ t, cardBg }: { t: Testimonial; cardBg: string; key?: string }) {
  return (
    <div 
      className={`w-[290px] md:w-[380px] shrink-0 rounded-2xl bg-neutral-950/40 p-6 md:p-8 border border-white/5 flex flex-col justify-between relative overflow-hidden group hover:border-[#a855f7]/30 transition-all duration-500 hover:shadow-[0_10px_30px_rgba(168,85,247,0.05)]`}
    >
      {/* Splay glowing highlight */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div>
        {/* Card Header with rating icons */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={11} className="fill-purple-400 text-purple-400" />
            ))}
          </div>
          <Quote size={18} className="text-stone-800 group-hover:text-purple-500/30 transition-colors duration-500" />
        </div>

        {/* Review body paragraph */}
        <p className="text-stone-300 font-sans text-xs md:text-sm leading-relaxed mb-6 italic select-all">
          "{t.text}"
        </p>
      </div>

      {/* Card Footer with names */}
      <div className="border-t border-white/5 pt-4 flex justify-between items-center relative z-10">
        <div>
          <h4 className="font-display text-[11px] md:text-xs text-white uppercase tracking-wider group-hover:text-purple-400 transition-colors">
            {t.client.includes("Psicólogos") ? (
              <>
                Marketing para{" "}
                <span className="font-serif italic text-purple-300 tracking-normal capitalize font-normal px-0.5">Psicólogos</span>
              </>
            ) : t.client}
          </h4>
          <span className="text-[10px] text-stone-500 font-mono block mt-0.5 uppercase tracking-wide">
            {t.role}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[9px] font-mono text-emerald-400 border border-emerald-400/20 bg-emerald-400/5 px-2 py-0.5 rounded-full uppercase tracking-wider">
            {t.location}
          </span>
        </div>
      </div>
    </div>
  );
}
