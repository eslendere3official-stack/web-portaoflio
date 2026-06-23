import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie, Settings, ShieldAlert, Check, X } from "lucide-react";

interface CookieBannerProps {
  onOpenCookiesPolicy: () => void;
}

export default function CookieBanner({ onOpenCookiesPolicy }: CookieBannerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  
  // Custom states for configuration preferences
  const [allowAnalytics, setAllowAnalytics] = useState(true);
  const [allowMarketing, setAllowMarketing] = useState(false);

  useEffect(() => {
    const choice = localStorage.getItem("cookie-consent-choice");
    if (!choice) {
      // Small timeout to not disrupt first load animations immediately
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem("cookie-consent-choice", "accepted-all");
    localStorage.setItem("cookie-analytics-enabled", "true");
    localStorage.setItem("cookie-marketing-enabled", "true");
    setIsVisible(false);
  };

  const handleRejectAll = () => {
    localStorage.setItem("cookie-consent-choice", "rejected-all");
    localStorage.setItem("cookie-analytics-enabled", "false");
    localStorage.setItem("cookie-marketing-enabled", "false");
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem("cookie-consent-choice", "custom");
    localStorage.setItem("cookie-analytics-enabled", allowAnalytics ? "true" : "false");
    localStorage.setItem("cookie-marketing-enabled", allowMarketing ? "true" : "false");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-[9990]"
        >
          <div className="bg-neutral-950/90 border border-white/10 p-5 md:p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md relative overflow-hidden select-none">
            {/* Background ambient light stripe */}
            <div className="absolute top-0 right-0 w-32 h-[1px] bg-gradient-to-l from-emerald-500/35 to-transparent" />
            <div className="absolute bottom-0 left-0 w-32 h-[1px] bg-gradient-to-r from-purple-500/35 to-transparent" />

            <div className="flex gap-4 items-start">
              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl shrink-0 flex items-center justify-center text-emerald-400">
                <Cookie size={20} className="animate-spin-slow" />
              </div>

              <div className="space-y-1">
                <h4 className="font-display font-medium text-white text-sm tracking-tight flex items-center gap-1.5">
                  Preferencia de Cookies
                </h4>
                <p className="font-sans text-xs text-stone-300 leading-relaxed">
                  Usamos cookies propias para garantizar el rendimiento óptimo del scroll dinámico y valorar estadísticas de visita de forma anónima.{" "}
                  <button 
                    onClick={onOpenCookiesPolicy}
                    className="text-emerald-400 hover:underline hover:text-emerald-300 transition-all cursor-pointer font-bold inline"
                  >
                    Política de cookies
                  </button>.
                </p>
              </div>
            </div>

            {/* Granular Preferences Config Panel */}
            {showConfig && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-4 pt-4 border-t border-white/10 space-y-3.5 overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-mono text-[10px] uppercase font-bold text-stone-200">
                      Técnicas y Esenciales
                    </h5>
                    <p className="font-sans text-[10px] text-stone-400">
                      Requeridas para la interactividad básica y recordar el consentimiento.
                    </p>
                  </div>
                  <div className="w-8 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center px-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-mono text-[10px] uppercase font-bold text-stone-200">
                      Estadísticas y Rendimiento
                    </h5>
                    <p className="font-sans text-[10px] text-stone-400">
                      Analiza anónimamente visitas para optimizar velocidades de carga.
                    </p>
                  </div>
                  <button 
                    onClick={() => setAllowAnalytics(!allowAnalytics)}
                    className={`w-8 h-4 rounded-full border transition-all flex items-center p-0.5 cursor-pointer ${
                      allowAnalytics 
                        ? "bg-emerald-500/30 border-emerald-500/50 justify-end" 
                        : "bg-stone-900 border-stone-800 justify-start"
                    }`}
                  >
                    <div className={`w-2.5 h-2.5 rounded-full transition-all ${allowAnalytics ? "bg-emerald-400" : "bg-stone-600"}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-mono text-[10px] uppercase font-bold text-stone-200">
                      Marketing y Segmentación
                    </h5>
                    <p className="font-sans text-[10px] text-stone-400">
                      Optimiza y mide el impacto de nuestras campañas publicitarias externas.
                    </p>
                  </div>
                  <button 
                    onClick={() => setAllowMarketing(!allowMarketing)}
                    className={`w-8 h-4 rounded-full border transition-all flex items-center p-0.5 cursor-pointer ${
                      allowMarketing 
                        ? "bg-purple-500/30 border-purple-500/50 justify-end" 
                        : "bg-stone-900 border-stone-800 justify-start"
                    }`}
                  >
                    <div className={`w-2.5 h-2.5 rounded-full transition-all ${allowMarketing ? "bg-purple-400" : "bg-stone-600"}`} />
                  </button>
                </div>

                <button
                  onClick={handleSavePreferences}
                  className="w-full text-center font-display font-bold text-[10px] py-2 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 text-stone-950 hover:scale-103 transition-all cursor-pointer uppercase select-none flex items-center justify-center gap-1.5"
                >
                  <Check size={11} />
                  <span>Guardar Preferencias</span>
                </button>
              </motion.div>
            )}

            {/* Quick Actions Action Bar */}
            <div className="mt-5 flex items-center gap-2 flex-wrap">
              <button
                onClick={handleAcceptAll}
                className="flex-1 text-center font-display font-bold text-[10px] py-3.5 px-3 rounded-2xl bg-gradient-to-r from-purple-400 to-emerald-400 text-stone-950 hover:scale-105 active:scale-95 transition-all cursor-pointer uppercase select-none whitespace-nowrap"
              >
                Aceptar Todo
              </button>
              <button
                onClick={handleRejectAll}
                className="flex-1 text-center font-display font-bold text-[10px] py-3.5 px-3 rounded-2xl bg-neutral-900 border border-white/10 text-stone-300 hover:bg-neutral-850 hover:text-white active:scale-95 transition-all cursor-pointer uppercase select-none whitespace-nowrap"
              >
                Rechazar
              </button>
              <button
                onClick={() => setShowConfig(!showConfig)}
                className="p-3.5 rounded-2xl bg-neutral-900 border border-white/10 text-stone-400 hover:text-white hover:bg-neutral-850 transition-colors cursor-pointer flex items-center justify-center"
                title="Personalizar Cookies"
              >
                <Settings size={13} className={showConfig ? "rotate-90 transition-transform duration-300" : "transition-transform duration-300"} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
