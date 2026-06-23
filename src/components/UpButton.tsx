import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp } from "lucide-react";

export default function UpButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2, easing: (t: number) => 1 - Math.pow(1 - t, 3) });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          whileHover={{ scale: 1.1, borderColor: "rgba(168, 85, 247, 0.8)" }}
          whileTap={{ scale: 0.95 }}
          className="interactive-hover fixed bottom-8 right-8 z-40 w-11 h-11 rounded-full bg-neutral-900/80 backdrop-blur-md border border-white/10 hidden md:flex items-center justify-center text-cyan-400 font-mono text-[10px] shadow-2xl transition-all duration-300 group cursor-pointer"
          title="Subir al principio"
        >
          <ChevronUp size={16} className="text-cyan-400 group-hover:text-purple-400 group-hover:-translate-y-0.5 transition-all duration-300" />
          <span className="sr-only">Subir</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
