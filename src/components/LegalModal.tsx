import { motion } from "motion/react";
import { X, ShieldCheck, ScrollText, Cookie, Scale } from "lucide-react";
import { LegalPageType } from "../types";

interface LegalModalProps {
  type: LegalPageType | null;
  onClose: () => void;
}

export default function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  const getContent = () => {
    switch (type) {
      case "privacy":
        return {
          title: "Política de Privacidad",
          icon: <ShieldCheck className="text-emerald-400 w-8 h-8" />,
          subtitle: "Compromiso de privacidad y protección de tus datos personales.",
          body: (
            <div className="space-y-6 text-stone-300 font-sans text-sm md:text-base leading-relaxed">
              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 1. RESPONSABLE DEL TRATAMIENTO</h3>
                <p>
                  El responsable de los datos recogidos a través de esta web es <strong className="text-white">Eslender Macías</strong>, con domicilio profesional en Caracas, Venezuela, y correo electrónico de contacto <strong className="text-white">eslendermacias@gmail.com</strong>. Garantizamos que tus datos están protegidos bajo los más estrictos estándares de confidencialidad y principios del RGPD (Reglamento General de Protección de Datos) y legislaciones aplicables en LATAM.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 2. DATOS QUE RECOPILAMOS Y SU FINALIDAD</h3>
                <p>
                  Únicamente recopilamos los datos que nos facilitas voluntariamente a través del formulario de propuesta o de reserva:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-stone-400">
                  <li><strong className="text-stone-300">Nombre / Empresa:</strong> Para personalizar la comunicación.</li>
                  <li><strong className="text-stone-300">Correo Electrónico:</strong> Para enviarte propuestas comerciales directas y responder a tus solicitudes.</li>
                  <li><strong className="text-stone-300">Presupuesto y Detalles de Proyecto:</strong> Para evaluar la viabilidad técnica y proponer soluciones realistas.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 3. LEGITIMACIÓN Y CONSERVACIÓN</h3>
                <p>
                  La base legal para el tratamiento de tus datos es el <strong className="text-emerald-400">consentimiento explícito</strong> al enviar los formularios. Conservamos esta información únicamente el tiempo necesario para gestionar nuestra relación comercial y dar seguimiento a los proyectos solicitados, garantizando un borrado seguro cuando así lo requieras.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 4. TRANSFERENCIA DE DATOS</h3>
                <p>
                  <strong className="text-white">No vendemos, alquilamos ni cedemos</strong> tus datos personales a terceros bajo ninguna circunstancia. La información es tratada internamente con herramientas de alta seguridad.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 5. TUS DERECHOS (ARCO)</h3>
                <p>
                  Tienes un control absoluto sobre tu información personal. Puedes ejercer tus derechos de acceso, rectificación, cancelación, oposición, limitación y portabilidad enviando un correo a <strong className="text-emerald-400">eslendermacias@gmail.com</strong> con el asunto "Derechos de Privacidad". Responderemos a tu solicitud en menos de 48 horas laborales de manera gratuita.
                </p>
              </section>
            </div>
          ),
        };
      case "terms":
        return {
          title: "Aviso Legal y Condiciones",
          icon: <Scale className="text-purple-400 w-8 h-8" />,
          subtitle: "Términos de servicio para el uso del portafolio y contratación.",
          body: (
            <div className="space-y-6 text-stone-300 font-sans text-sm md:text-base leading-relaxed">
              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 1. OBJETO Y CONVENIOS</h3>
                <p>
                  Las presentes condiciones regulan el uso de este sitio web propiedad de <strong className="text-white">Eslender Macías</strong>. Al navegar por nuestro portafolio creativo e interactuar con nuestros componentes, te comprometes a hacer un uso lícito de la plataforma y a respetar los derechos intelectuales de todo el software y diseño presentados.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 2. PROPIEDAD INTELECTUAL</h3>
                <p>
                  Todos los diseños de interfaces, animaciones liquid, esquemas GSAP, códigos fuentes visuales, logotipos, mockups tridimensionales y marcas representadas en esta plataforma son propiedad intelectual exclusiva de Eslender o de sus respectivos titulares de licencias. Queda prohibida la reproducción parcial, total o la imitación de los elementos visuales con fines comerciales sin el consentimiento previo y por escrito del autor.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 3. CONDICIONES DE PROPUESTA Y CONTRATACIÓN</h3>
                <p>
                  El envío de estimaciones y solicitudes de proyectos a través de la sección "Conexión Directa" no constituye un contrato vinculante de servicios. Cada propuesta de proyecto web, UX/UI, branding o desarrollo de aplicaciones móviles requiere la posterior firma de un Acuerdo de Nivel de Servicio (SLA) formal antes del inicio de cualquier actividad técnica.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 4. LIMITACIÓN DE RESPONSABILIDAD</h3>
                <p>
                  Eslender pone el máximo esfuerzo en garantizar la disponibilidad continua de este sitio web y el funcionamiento correcto de sus efectos visuales. Sin embargo, no nos hacemos responsables de interrupciones temporales por mantenimiento de servidores, enlaces externos desactualizados o incompatibilidades con navegadores obsoletos.
                </p>
              </section>
            </div>
          ),
        };
      case "cookies":
        return {
          title: "Política de Cookies",
          icon: <Cookie className="text-amber-400 w-8 h-8" />,
          subtitle: "Claridad absoluta sobre la tecnología de rastreo utilizada.",
          body: (
            <div className="space-y-6 text-stone-300 font-sans text-sm md:text-base leading-relaxed">
              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 1. ¿QUÉ SON LAS COOKIES?</h3>
                <p>
                  Una cookie es un pequeño archivo de texto que un sitio web almacena en tu navegador cuando lo visitas. Se utiliza para recordar tus preferencias, mejorar la velocidad de carga de las animaciones y comprender cómo interactúas con los módulos dinámicos sin identificarte como persona individual.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 2. COOKIES UTILIZADAS EN ESTE SITIO</h3>
                <p>
                  Nuestra plataforma prioriza tu velocidad de carga y tu privacidad, utilizando únicamente las siguientes tecnologías:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                  <div className="border border-white/5 bg-stone-900/40 p-4 rounded-xl">
                    <h4 className="font-mono text-emerald-400 text-xs font-bold uppercase tracking-wide mb-1">Esenciales y de Estado (Técnicas)</h4>
                    <p className="text-xs text-stone-400 leading-normal">
                      Guardan tus preferencias de accesibilidad, como tu elección del banner de aceptación de cookies para evitar mostrártelo en futuras sesiones. Son obligatorias.
                    </p>
                  </div>
                  <div className="border border-white/5 bg-stone-900/40 p-4 rounded-xl">
                    <h4 className="font-mono text-purple-400 text-xs font-bold uppercase tracking-wide mb-1">Rendimiento (Lenis & GSAP)</h4>
                    <p className="text-xs text-stone-400 leading-normal">
                      Ayudan a optimizar el rendimiento del scroll suave y a medir los tiempos de respuesta de nuestros marcos interactivos. No almacenan IPs ni información personal.
                    </p>
                  </div>
                </div>
              </section>

              <section className="space-y-2">
                <h3 className="font-display font-bold text-white text-lg">// 3. CÓMO CONFIGURAR O ELIMINAR LAS COOKIES</h3>
                <p>
                  Puedes en cualquier momento permitir, bloquear o eliminar las cookies instaladas en tu equipo a través de los menús de configuración de tu navegador de internet:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-stone-400 text-xs sm:text-sm">
                  <li><strong className="text-stone-300">Google Chrome:</strong> Herramientas → Configuración → Privacidad y seguridad → Cookies.</li>
                  <li><strong className="text-stone-300">Apple Safari:</strong> Preferencias → Privacidad → Bloquear todas las cookies.</li>
                  <li><strong className="text-stone-300">Mozilla Firefox:</strong> Opciones → Privacidad y Seguridad → Cookies y Datos del Sitio.</li>
                </ul>
                <p className="mt-2 text-stone-400">
                  Ten en cuenta que si bloqueas todas las cookies, es posible que el rendimiento de algunas transiciones tridimensionales y el scroll suave se vea ligeramente ralentizado.
                </p>
              </section>
            </div>
          ),
        };
    }
  };

  const content = getContent();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="w-full max-w-3xl bg-neutral-950 border border-white/10 rounded-3xl overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.8)] relative flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="p-6 md:p-8 border-b border-white/5 flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <div className="p-3 bg-white/5 border border-white/10 rounded-2xl shrink-0 flex items-center justify-center">
              {content.icon}
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight">
                {content.title}
              </h2>
              <p className="font-mono text-xs text-stone-400 mt-1 uppercase tracking-wider">
                {content.subtitle}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 cursor-pointer bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-stone-400 hover:text-white transition-all duration-200"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Document Content */}
        <div className="p-6 md:p-8 overflow-y-auto max-h-[50vh] scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {content.body}
        </div>

        {/* Modal Footer Bar */}
        <div className="p-6 md:p-8 border-t border-white/5 flex justify-end">
          <button 
            onClick={onClose}
            className="font-display font-bold text-stone-950 text-xs tracking-wider bg-white hover:bg-stone-200 py-3.5 px-8 rounded-full transition-all duration-300 cursor-pointer uppercase select-none w-full sm:w-auto text-center"
          >
            ENTENDIDO
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
