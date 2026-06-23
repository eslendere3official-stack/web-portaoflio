import mockupGetWell from "./assets/images/get_well_clinics_mockup.jpg";
import mockupTiui from "./assets/images/tiui_mockup.jpg";
import mockupPetInPeace from "./assets/images/pet_and_peace_mockup.jpg";
import serviceUiux from "./assets/images/service_uiux_clean.jpg";
import serviceBrand from "./assets/images/service_brand_clean.jpg";
import serviceWeb from "./assets/images/service_web_clean.jpg";
import serviceApp from "./assets/images/service_app_clean.jpg";

import { Project, Service, BentoStat } from "./types";

export const BENTO_STATS: BentoStat[] = [
  {
    id: "years",
    value: "+5 Años",
    label: "Experiencia Comprobada",
    sub: "Creando sitios web y aplicaciones que generan resultados reales para los negocios.",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-3",
    bgGradient: "from-purple-950/40 via-violet-900/10 to-transparent",
  },
  {
    id: "continents",
    value: "3 Continentes",
    label: "Alcance Global",
    sub: "Trabajando mano a mano con empresas y agencias en Latam, EE.UU. y Europa.",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-6",
    bgGradient: "from-emerald-950/40 via-teal-900/10 to-transparent",
  },
  {
    id: "ai-speed",
    value: "x2 Velocidad (IA)",
    label: "Desarrollo Ágil",
    sub: "Entregas más rápidas usando Inteligencia Artificial, manteniendo un código limpio y seguro.",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-3",
    bgGradient: "from-emerald-950/40 via-emerald-900/10 to-transparent",
  },
  {
    id: "projects",
    value: "+30 Proyectos",
    label: "Casos de Éxito",
    sub: "Desde tiendas online intuitivas hasta plataformas corporativas robustas.",
    colSpan: "col-span-12 lg:col-span-8",
    bgGradient: "from-purple-950/40 via-violet-900/10 to-transparent",
  },
  {
    id: "role-focus",
    value: "Socio",
    label: "Tu Aliado Tecnológico",
    sub: "Me involucro en tu negocio para asegurar que el product final realmente cumpla sus objetivos.",
    colSpan: "col-span-12 lg:col-span-4",
    bgGradient: "from-green-950/40 via-emerald-900/10 to-transparent",
  },
];

export const SERVICES: Service[] = [
  {
    id: "ui-ux",
    title: "Diseño UI/UX",
    tagline: "Diseños claros y fáciles de usar.",
    description: "Trazo el **camino exacto** que tu cliente debe seguir para comprar o contactarte. Elimino cualquier **confusión visual** para que la navegación sea interactiva.",
    features: [
      "Prototipos interactivos",
      "Mapas de navegación",
      "Pruebas de usuario",
    ],
    color: "from-purple-600/20 to-purple-900/20",
    image: serviceUiux
  },
  {
    id: "branding",
    title: "Branding (Identidad Visual)",
    tagline: "Marcas que transmiten autoridad.",
    description: "Creo **identidades modernas** y memorables. Defino colores, tipografías y logotipos que hacen que tu empresa **destaque desde el primer vistazo**.",
    features: [
      "Logotipos profesionales",
      "Manual de marca",
      "Paletas de color",
    ],
    color: "from-cyan-600/20 to-cyan-900/20",
    image: serviceBrand
  },
  {
    id: "web-dev",
    title: "Diseño & Desarrollo Web",
    tagline: "Sitios ultrarrápidos y de alto rendimiento.",
    description: "Construyo tu web para que cargue al **instante**. Desarrollo a medida enfocado en **alto rendimiento**, estabilidad, seguridad y **conversión directa**.",
    features: [
      "WordPress con Elementor Pro",
      "React",
      "Optimización de velocidad",
    ],
    color: "from-emerald-600/20 to-emerald-950/20",
    image: serviceWeb
  },
  {
    id: "app-dev",
    title: "Desarrollo de Apps",
    tagline: "Tu negocio en el bolsillo del cliente.",
    description: "Aplicaciones móviles **ágiles y seguras** listas para iOS y Android. Creamos **experiencias fluidas** que tus clientes querrán usar todos los días.",
    features: [
      "React Native / Flutter",
      "Publicación en Tiendas",
      "Código escalable",
    ],
    color: "from-purple-600/20 to-neutral-900/40",
    image: serviceApp
  }
];

export const PROJECTS: Project[] = [
  {
    id: "getwell",
    title: "GET WELL CLINICS",
    category: "Diseño UI/UX — Desarrollo WordPress",
    description: "Plataforma web para consultas médicas premium en hoteles. Diseñada para generar confianza y facilitar reservas rápidas.",
    details: [],
    year: "México 2026",
    client: "Get Well Clinics",
    image: mockupGetWell,
    tags: ["Diseño Web", "Salud", "Wordpress", "UI UX", "Responsive"],
    link: "https://getwellclinics.mx/"
  },
  {
    id: "tiui",
    title: "TIUI",
    category: "Diseño UI/UX — Desarrollo WordPress",
    description: "Web corporativa para una empresa de logística líder. Estructurada para transmitir solidez institucional a nivel nacional.",
    details: [],
    year: "México 2026",
    client: "TIUI",
    image: mockupTiui,
    tags: ["Logística", "E-commerce", "Wordpress", "UI UX", "México"],
    link: "https://tiui.mx/"
  },
  {
    id: "pet-in-peace",
    title: "PET IN PEACE",
    category: "Diseño UI/UX — Desarrollo WordPress",
    description: "Interfaz empática e intuitiva para servicios veterinarios a domicilio, facilitando el contacto en momentos delicados.",
    details: [],
    year: "México 2026",
    client: "Pet in Peace",
    image: mockupPetInPeace,
    tags: ["Mascotas", "Servicios", "Wordpress", "UI UX", "Landing Page"],
    link: "https://petinpeace.mx/"
  }
];

export const SKILLS_LIST = [
  "Figma",
  "WordPress",
  "Elementor Pro",
  "React",
  "Tailwind CSS",
  "Shopify",
  "IA Aplicada",
  "Diseño Gráfico",
  "Optimización Web",
];
