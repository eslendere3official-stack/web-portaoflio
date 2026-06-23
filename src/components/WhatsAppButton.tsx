import React from "react";
import { motion } from "motion/react";

export default function WhatsAppButton() {
  const messageText = "Hola Eslender, vi tu portafolio y me gustaría conversar sobre un proyecto.";
  const waUrl = `https://wa.me/584122513605?text=${encodeURIComponent(messageText)}`;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.5, type: "spring" }}
      className="fixed bottom-24 right-6 z-40 md:hidden"
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-12 h-12 bg-[#25D366] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_24px_rgba(37,211,102,0.6)] cursor-pointer hover:scale-110 active:scale-95 transition-all duration-300 group"
        aria-label="Contactar por WhatsApp"
      >
        {/* Continuous ambient pulse rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-35" />
        <span className="absolute -inset-1.5 rounded-full border border-[#25D366]/40 animate-pulse" />

        {/* Crisp vector WhatsApp brand path icon */}
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="currentColor"
          className="relative z-10 transition-transform duration-300 group-hover:rotate-12"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.324 5.328 0 11.859 0c3.166.001 6.141 1.233 8.377 3.469 2.235 2.237 3.466 5.212 3.464 8.381-.003 6.535-5.328 11.859-11.859 11.859-2.007-.001-3.98-.513-5.728-1.488L0 24zm6.59-4.817c1.657.983 3.284 1.503 4.904 1.503 5.4 0 9.794-4.393 9.796-9.792.001-2.614-1.015-5.071-2.861-6.918C16.634 2.13 14.18 1.116 11.863 1.116c-5.4 0-9.794 4.393-9.796 9.792-.001 1.733.473 3.418 1.369 4.908l-.936 3.418 3.557-.933zm11.236-7.391c-.267-.134-1.581-.78-1.821-.867-.243-.088-.419-.133-.596.134-.176.267-.687.867-.839 1.044-.15.178-.303.201-.57.067-.267-.134-1.126-.416-2.146-1.326-.792-.708-1.329-1.582-1.484-1.85-.157-.267-.018-.411.116-.544.121-.121.267-.312.4-.469.133-.156.177-.267.267-.445.089-.178.044-.334-.022-.469-.067-.134-.596-1.436-.816-1.97-.215-.518-.432-.448-.596-.456l-.503-.008c-.176 0-.463.067-.704.306-.243.239-.926.906-.926 2.21 0 1.303.948 2.561 1.08 2.739.132.178 1.866 2.851 4.521 3.999.632.272 1.125.435 1.509.557.635.202 1.213.174 1.67.106.509-.076 1.581-.647 1.802-1.272.222-.625.222-1.161.156-1.272-.067-.111-.243-.178-.51-.312z" />
        </svg>

        {/* Hover label tooltip */}
        <span className="absolute right-14 bg-neutral-900 border border-white/10 text-stone-250 font-mono text-[9px] uppercase tracking-wider py-1 px-2.5 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-x-2 group-hover:translate-x-0 hidden sm:block">
          Escríbeme por WhatsApp
        </span>
      </a>
    </motion.div>
  );
}
