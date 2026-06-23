export function downloadCV() {
  const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CV - Eslender Macias</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Inter', sans-serif;
    }
    .font-mono {
      font-family: 'JetBrains Mono', monospace;
    }
    @media print {
      body {
        background-color: #ffffff;
        color: #000000;
      }
      .no-print {
        display: none !important;
      }
      .page-break {
        page-break-before: always;
      }
    }
  </style>
</head>
<body class="bg-gray-50 text-gray-900 min-h-screen">

  <!-- Interactive top preview bar (will be hidden on print) -->
  <div class="no-print bg-neutral-900 text-stone-200 py-3 px-6 flex justify-between items-center shadow-md border-b border-white/5 font-mono text-xs">
    <div class="flex items-center gap-2">
      <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
      <span>Currículum Vitae Digital de Eslender M.</span>
    </div>
    <div class="flex gap-4">
      <button onclick="window.print()" class="bg-emerald-500 hover:bg-emerald-600 text-stone-950 font-bold px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer">
        Imprimir / Guardar como PDF
      </button>
    </div>
  </div>

  <!-- Main CV Container -->
  <div class="max-w-4xl mx-auto my-0 sm:my-8 bg-white shadow-2xl rounded-none sm:rounded-2xl overflow-hidden border border-gray-100 flex flex-col">
    
    <!-- HEADER BLOCK with high-contrast layout -->
    <div class="bg-black text-white p-8 sm:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b-2 border-emerald-500">
      <div class="space-y-4">
        <div>
          <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">Eslender M.</h1>
          <p class="text-emerald-400 font-mono text-xs sm:text-sm uppercase tracking-widest mt-1">
            Diseñador y Desarrollador de Experiencias Digitales
          </p>
        </div>
        
        <div class="space-y-2 text-xs sm:text-sm text-stone-300 font-mono">
          <p class="flex items-center gap-2">
            <span class="text-emerald-400">📧</span> eslendermacias@gmail.com
          </p>
          <p class="flex items-center gap-2">
            <span class="text-emerald-400">📞</span> (+58) 412 251 36 05
          </p>
          <p class="flex items-center gap-2">
            <span class="text-emerald-400">📍</span> Trujilllo, Venezuela
          </p>
        </div>

        <div class="flex flex-wrap gap-2 pt-1">
          <a href="https://www.behance.net/Eslender" target="_blank" class="text-[10px] bg-neutral-900 hover:bg-neutral-800 text-stone-200 border border-neutral-800 rounded px-2.5 py-1 uppercase font-mono transition-all">
            Behance
          </a>
          <a href="https://www.dribbble.com/Eslender" target="_blank" class="text-[10px] bg-neutral-900 hover:bg-neutral-800 text-stone-200 border border-neutral-800 rounded px-2.5 py-1 uppercase font-mono transition-all">
            Dribbble
          </a>
        </div>
      </div>

      <!-- Creator credentials section -->
      <div class="bg-neutral-950 p-6 rounded-xl border border-white/5 space-y-4 w-full md:w-auto md:min-w-[240px]">
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded bg-emerald-500 flex items-center justify-center text-black font-bold text-xs">
            E
          </div>
          <span class="text-sm font-bold tracking-wider font-mono text-white">Eslender.es</span>
        </div>
        <div class="space-y-1.5 text-xs text-stone-400 font-mono">
          <p class="text-[10px] uppercase text-stone-500 tracking-wider font-bold">// Creador de Contenido</p>
          <p class="hover:text-emerald-400">🎥 @eslender_visual_dev</p>
          <p class="hover:text-emerald-400">🎵 @Eslender_Visual_Dev</p>
        </div>
      </div>
    </div>

    <!-- MAIN BODY GRID -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-8 p-8 sm:p-12 bg-white">
      
      <!-- LEFT ASIDE: Profile & Skills -->
      <div class="md:col-span-4 space-y-8 border-b md:border-b-0 md:border-r border-gray-100 pb-8 md:pb-0 md:pr-8">
        
        <!-- Profile Column -->
        <div class="space-y-3">
          <h2 class="text-xs font-bold font-mono tracking-widest text-emerald-600 uppercase flex items-center gap-2">
            👤 Perfil
          </h2>
          <p class="text-xs sm:text-sm text-gray-700 leading-relaxed font-light">
            Diseñador y desarrollador de experiencia digital con más de 5 años de experiencia en diseño de interfaz y experiencia de usuario en diversas plataformas. Capacidad comprobada para combinar estética y funcionalidad en el diseño, trabajando con agencias en México, España y Estados Unidos. Formación continua en las últimas tendencias y herramientas de diseño digital para ofrecer soluciones innovadoras. Amplio conocimiento en creación de sitios web con WordPress usando Elementor. Objetivo: Ofrecer soluciones de diseño intuitivas y atractivas que mejoren la experiencia del usuario y maximicen el valor de la marca.
          </p>
        </div>

        <!-- Skills Column -->
        <div class="space-y-3">
          <h2 class="text-xs font-bold font-mono tracking-widest text-emerald-600 uppercase">
            🛠️ Habilidades
          </h2>
          <div class="flex flex-wrap gap-2 pt-1">
            <span class="text-xs bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg border border-gray-200">WordPress</span>
            <span class="text-xs bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg border border-gray-200">Figma</span>
            <span class="text-xs bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg border border-gray-200">Adobe Suite</span>
            <span class="text-xs bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg border border-gray-200">HTML y CSS</span>
            <span class="text-xs bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg border border-gray-200">Aplicaciones No-Code</span>
            <span class="text-xs bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg border border-gray-200">Aplicaciones IA</span>
            <span class="text-xs bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg border border-gray-200">Cap Cut</span>
            <span class="text-xs bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg border border-gray-200">Shopify</span>
          </div>
        </div>

        <!-- Short and Minor Skills Column -->
        <div class="space-y-3">
          <h2 class="text-xs font-bold font-mono tracking-widest text-emerald-600 uppercase">
            📈 Freelance & MVP
          </h2>
          <ul class="space-y-1.5 text-xs text-gray-600 list-disc list-inside">
            <li>Diseño de sitios web</li>
            <li>Diseño de aplicaciones</li>
            <li>Desarrollo en WordPress</li>
            <li>Desarrollo No-Code</li>
            <li>Investigación UX</li>
            <li>Design Thinking</li>
            <li>Creación de MVP</li>
          </ul>
        </div>
      </div>

      <!-- RIGHT SIDE: Professional Experience -->
      <div class="md:col-span-8 space-y-8">
        <h2 class="text-xs font-bold font-mono tracking-widest text-emerald-600 uppercase flex items-center gap-2">
          💼 Parte de mi experiencia profesional
        </h2>

        <!-- Timeline Space -->
        <div class="relative pl-6 border-l-2 border-emerald-500/20 space-y-6">
          
          <!-- Experience Item 1 -->
          <div class="relative space-y-1.5">
            <span class="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white shadow"></span>
            <div class="flex flex-wrap justify-between items-baseline gap-1">
              <h3 class="text-sm font-bold text-gray-950">Ddmetrics (México)</h3>
              <span class="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">2025 - 2026</span>
            </div>
            <p class="text-xs text-gray-500 font-medium">UX/UI Designer & Web Architect</p>
            <p class="text-xs text-gray-700 leading-relaxed">
              Diseñé experiencias de usuario para productos digitales en diversos sectores y escalas, desarrollando identidades de marca, implementando herramientas de IA para optimizar flujos de trabajo y creando interfaces responsivas y adaptativas. También realicé diseño web para sitios corporativos y tiendas en línea.
            </p>
          </div>

          <!-- Experience Item 2 -->
          <div class="relative space-y-1.5">
            <span class="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-purple-500 border-4 border-white shadow"></span>
            <div class="flex flex-wrap justify-between items-baseline gap-1">
              <h3 class="text-sm font-bold text-gray-950">HYO (Colombia)</h3>
              <span class="text-xs font-mono font-bold text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full">2024</span>
            </div>
            <p class="text-xs text-gray-500 font-medium font-mono">// Generador de Soluciones Web</p>
            <p class="text-xs text-gray-700 leading-relaxed">
              Generé soluciones web que maximizaron la conversión y retención de clientes, creando experiencias de usuario personalizadas enfocadas en las necesidades de cada público objetivo.
            </p>
          </div>

          <!-- Experience Item 3 -->
          <div class="relative space-y-1.5">
            <span class="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-stone-700 border-4 border-white shadow"></span>
            <div class="flex flex-wrap justify-between items-baseline gap-1">
              <h3 class="text-sm font-bold text-gray-950">Marketing para Psicólogos (España)</h3>
              <span class="text-xs font-mono font-bold text-stone-600 bg-stone-100 px-2.5 py-0.5 rounded-full">2023 - 2024</span>
            </div>
            <p class="text-xs text-gray-500 font-medium">Diseñador Web Especialista</p>
            <p class="text-xs text-gray-700 leading-relaxed">
              Diseño de sitios web especializados para nichos específicos, creando experiencias de usuario atractivas y funcionales adaptadas a las necesidades de cada público objetivo.
            </p>
          </div>

          <!-- Experience Item 4 -->
          <div class="relative space-y-1.5">
            <span class="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-stone-700 border-4 border-white shadow"></span>
            <div class="flex flex-wrap justify-between items-baseline gap-1">
              <h3 class="text-sm font-bold text-gray-950">VEPER Digital (Venezuela)</h3>
              <span class="text-xs font-mono font-bold text-stone-600 bg-stone-100 px-2.5 py-0.5 rounded-full">2022 - 2023</span>
            </div>
            <p class="text-xs text-gray-500 font-medium">Diseñador Web & Móvil</p>
            <p class="text-xs text-gray-700 leading-relaxed">
              Diseñé sitios web y aplicaciones móviles, creando interfaces intuitivas y atractivas que brindaron experiencias de usuario coherentes y efectivas.
            </p>
          </div>

          <!-- Experience Item 5 -->
          <div class="relative space-y-1.5">
            <span class="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-stone-700 border-4 border-white shadow"></span>
            <div class="flex flex-wrap justify-between items-baseline gap-1">
              <h3 class="text-sm font-bold text-gray-950">Toqen S.R.L (Bolivia - EE.UU.)</h3>
              <span class="text-xs font-mono font-bold text-stone-600 bg-stone-100 px-2.5 py-0.5 rounded-full">2022 - 2023</span>
            </div>
            <p class="text-xs text-gray-500 font-medium">Video Game UI/UX Designer</p>
            <p class="text-xs text-gray-700 leading-relaxed">
              Diseñé interfaces de usuario inmersivas para videojuegos de disparos en primera persona, optimizando la experiencia del jugador y mejorando la navegación e interacción en entornos de juego intensos.
            </p>
          </div>

          <!-- Experience Item 6 -->
          <div class="relative space-y-1.5">
            <span class="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-stone-700 border-4 border-white shadow"></span>
            <div class="flex flex-wrap justify-between items-baseline gap-1">
              <h3 class="text-sm font-bold text-gray-950">Merkatail (México)</h3>
              <span class="text-xs font-mono font-bold text-stone-600 bg-stone-100 px-2.5 py-0.5 rounded-full">2022</span>
            </div>
            <p class="text-xs text-gray-500 font-medium">WordPress Developer & Prototyper</p>
            <p class="text-xs text-gray-700 leading-relaxed">
              Diseñé y desarrollé sitios web y aplicaciones móviles usando WordPress para construir y lanzar proyectos de manera eficiente. Realicé investigación de usuarios, prototipos y creé productos mínimos viables (MVP) usando metodologías ágiles como Kanban y herramientas no-code.
            </p>
          </div>

          <!-- Experience Item 7 -->
          <div class="relative space-y-1.5">
            <span class="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-stone-700 border-4 border-white shadow"></span>
            <div class="flex flex-wrap justify-between items-baseline gap-1">
              <h3 class="text-sm font-bold text-gray-950">Pixelfy (Brasil)</h3>
              <span class="text-xs font-mono font-bold text-stone-600 bg-stone-100 px-2.5 py-0.5 rounded-full">2021</span>
            </div>
            <p class="text-xs text-gray-500 font-medium">Diseñador y Desarrollador Web</p>
            <p class="text-xs text-gray-700 leading-relaxed">
              Diseñé y desarrollé sitios web y aplicaciones móviles usando WordPress para construir y lanzar proyectos de manera eficiente. Realicé investigación de usuarios para informar mi diseño y mejorar la experiencia.
            </p>
          </div>

        </div>

        <!-- Micro Experiences list -->
        <div class="space-y-3 pt-4">
          <h3 class="text-[10px] font-mono font-bold tracking-widest text-stone-500 uppercase">// EXPERIENCIAS EN PROYECTOS ADICIONALES (3 MESES O MENOS)</h3>
          <div class="grid grid-cols-2 gap-2 text-xs font-mono text-gray-600">
            <div>• Bohiques &bull; <span class="text-stone-400">Puerto Rico</span></div>
            <div>• Grand B.D. &bull; <span class="text-stone-400">EE.UU.</span></div>
            <div>• Genbit &bull; <span class="text-stone-400">Colombia</span></div>
            <div>• Zalto.io &bull; <span class="text-stone-400">Venezuela</span></div>
            <div>• Dotlabs &bull; <span class="text-stone-400">Colombia</span></div>
          </div>
        </div>

      </div>

    </div>

    <!-- CV FOOOTER BAR -->
    <div class="bg-stone-50 border-t border-gray-100 py-6 px-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-400">
      <div>
        © 2026 Eslender. Todos los derechos reservados.
      </div>
      <div>
        Diseño y Desarrollo por Eslender | UI UX / DEV / BRAND
      </div>
    </div>

  </div>

  <script>
    // Automically print when loaded and if user wants
    // window.onload = () => { console.log('CV Ready'); }
  </script>
</body>
</html>`;

  // Create a blob representing the html page to download
  const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.href = url;
  link.download = "CV_Eslender_Macias.html";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
