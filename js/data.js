/* ==========================================================================
   Contenido del sitio.
   Edita este archivo para añadir proyectos, fotos, habilidades, etc.
   No hace falta tocar HTML ni CSS para actualizar el contenido.
   ========================================================================== */

/* ---------- HABILIDADES ----------
   icon: slug de https://simpleicons.org (se carga como imagen desde cdn.simpleicons.org)
   brand: icono de marca dibujado a mano en main.js (BRAND_ICONS) para marcas que
          no existen en Simple Icons ('chatgpt', 'excel', 'word')
   fallback: si no hay icono de marca, usa uno de los genéricos definidos en main.js
             ('puzzle', 'cpu', 'sparkles', 'database')
------------------------------------------------------------------------- */
const SKILLS = [
  {
    category: { es: 'Desarrollo Web', en: 'Web Development' },
    items: [
      { name: 'WordPress', icon: 'wordpress', level: { es: 'Avanzado', en: 'Advanced' } },
      { name: 'Elementor', icon: 'elementor', level: { es: 'Avanzado', en: 'Advanced' } },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css' },
      { name: 'Sass', icon: 'sass' },
      { name: 'Bootstrap', icon: 'bootstrap' },
    ],
  },
  {
    category: { es: 'E-commerce & CMS', en: 'E-commerce & CMS' },
    items: [
      { name: 'Shopify', icon: 'shopify' },
      { name: 'PrestaShop', icon: 'prestashop' },
      { name: 'Moodle', icon: 'moodle' },
    ],
  },
  {
    category: { es: 'No-code & Automatización', en: 'No-code & Automation' },
    items: [
      { name: { es: 'Herramientas No-code', en: 'No-code tools' }, fallback: 'puzzle' },
      { name: { es: 'Automatización de flujos', en: 'Workflow automation' }, fallback: 'cpu' },
      { name: 'Webflow', icon: 'webflow' },
    ],
  },
  {
    category: { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
    items: [
      { name: 'ChatGPT', brand: 'chatgpt' },
      { name: 'Claude Code', icon: 'claudecode' },
      { name: 'GitHub Copilot', icon: 'githubcopilot' },
      { name: 'DeepSeek', icon: 'deepseek' },
      { name: 'OpenRouter', fallback: 'sparkles' },
      { name: 'InsForge', fallback: 'database' },
      { name: { es: 'Agentes autónomos', en: 'Autonomous agents' }, fallback: 'cpu' },
    ],
  },
  {
    category: { es: 'Ofimática', en: 'Office Tools' },
    items: [
      { name: 'Excel', brand: 'excel' },
      { name: 'Word', brand: 'word' },
    ],
  },
];

/* ---------- EXPERIENCIA ---------- */
const EXPERIENCE = [
  {
    role: { es: 'Diseñador Web Freelance', en: 'Freelance Web Designer' },
    company: 'Freelance',
    place: { es: 'Remoto', en: 'Remote' },
    date: { es: '01/2026 – Actualidad', en: '01/2026 – Present' },
    points: [
      { es: 'Desarrollo de páginas web con WordPress y constructores visuales (Elementor).', en: 'Web development with WordPress and visual page builders (Elementor).' },
      { es: 'Creación de webs optimizadas y adaptadas a cada cliente.', en: 'Building optimized, tailor-made websites for clients.' },
      { es: 'Implementación de funcionalidades mediante herramientas no-code.', en: 'Implementing features using no-code tools.' },
      { es: 'Gestión autónoma de clientes y proyectos de principio a fin.', en: 'End-to-end autonomous client and project management.' },
      { es: 'Integración de IA (ChatGPT, Claude, Copilot) en flujos de trabajo para optimizar contenido y automatizar tareas.', en: 'Integrating AI (ChatGPT, Claude, Copilot) into workflows to optimize content and automate tasks.' },
    ],
  },
  {
    role: { es: 'Desarrollador WordPress', en: 'WordPress Developer' },
    company: 'CARABA – Creciendo juntos',
    place: { es: 'Barcelona, España (remoto)', en: 'Barcelona, Spain (remote)' },
    date: { es: '05/2024 – Actualidad', en: '05/2024 – Present' },
    points: [
      { es: 'Desarrollo de sitios WordPress a medida para múltiples clientes en una agencia digital, además de mantenimiento y mejora de proyectos ya existentes.', en: 'Building custom WordPress sites for multiple clients at a digital agency, plus maintaining and improving existing projects.' },
      { es: 'Uso habitual de soluciones no-code y low-code para acelerar el desarrollo manteniendo los proyectos flexibles y fáciles de gestionar.', en: 'Regular use of no-code and low-code solutions to speed up development while keeping projects flexible and easy to manage.' },
      { es: 'Optimización del rendimiento, estructura SEO e implementación de buenas prácticas de seguridad en cada lanzamiento.', en: 'Performance optimization, SEO structure and security best practices on every release.' },
      { es: 'Colaboración estrecha con diseñadores y gestores de proyecto en la dirección visual y los plazos de entrega.', en: 'Close collaboration with designers and project managers on visual direction and delivery timelines.' },
      { es: 'Soporte a proyectos de e-commerce con WooCommerce, Shopify y PrestaShop: creación y actualización de tiendas online, gestión de integraciones y mantenimiento continuo.', en: 'Supporting e-commerce projects with WooCommerce, Shopify and PrestaShop: building and updating online stores, managing integrations and ongoing maintenance.' },
    ],
  },
  {
    role: { es: 'Operador de Sistemas Informáticos (prácticas)', en: 'IT Systems Operator (internship)' },
    company: 'Forin-Tec',
    place: 'Granada',
    date: '03/2022 – 04/2022',
    points: [
      { es: 'Formateo e instalación de sistemas operativos.', en: 'Formatting and installing operating systems.' },
      { es: 'Diagnóstico y cambio de piezas de hardware.', en: 'Hardware diagnostics and component replacement.' },
    ],
  },
];

/* ---------- FORMACIÓN ----------
   Orden: lo más nuevo / en curso arriba, lo más antiguo abajo.
------------------------------------------------------------------------- */
const EDUCATION = [
  {
    title: {
      es: 'FP Grado Medio en Sistemas Microinformáticos y Redes',
      en: 'Vocational Degree in Microcomputer Systems and Networks',
    },
    school: { es: 'A distancia, Andalucía · En curso', en: 'Distance learning, Andalucía · In progress' },
    date: { es: 'En curso', en: 'In progress' },
  },
  {
    title: {
      es: 'IA Pro para Pymes: Automatización Cognitiva y Agentes Autónomos',
      en: 'AI Pro for SMEs: Cognitive Automation and Autonomous Agents',
    },
    school: 'Universidad Camilo José Cela',
    date: '2026',
    tags: ['Claude AI', 'AI Automation', 'Chatbot', 'ChatGPT'],
    link: 'https://kdrive.infomaniak.com/app/share/2949350/05a2e7e7-11dd-4e99-8487-0c509ebfc6d7',
  },
  {
    title: { es: 'Desarrollo Web', en: 'Web Development' },
    school: 'CoderHouse',
    date: '2022',
    tags: ['HTML5', 'Sass', 'Bootstrap', 'CSS3'],
    link: 'https://kdrive.infomaniak.com/app/share/2949350/5e3da601-f4f4-44e5-a689-f09fdbd1c860',
  },
  {
    title: {
      es: 'Certificado de Profesionalidad en Operación de Sistemas Informáticos',
      en: 'Professional Certificate in IT Systems Operation',
    },
    school: 'Academia Hermanos Naranjo, Granada',
    date: '10/2021 – 04/2022',
  },
];

/* ---------- PROYECTOS ----------
   Añade aquí cada proyecto/trabajo cuando lo termines. Al hacer clic en una
   tarjeta se abre un popup con la portada, la descripción larga y una o dos
   cuadrículas de fotos (clic en una foto = visor a pantalla completa,
   deslizable). Estructura completa:

   {
     title: 'Nombre del proyecto',
     aiAssisted: true,                                       // opcional: muestra la etiqueta "Hecho con IA" en tarjeta y popup
     description: { es: 'Descripción breve para la tarjeta.', en: 'Short card description.' },
     longDescription: { es: 'Descripción larga en un único párrafo (se usa si no hay whatIsIt/problem).', en: 'Long description as a single paragraph (used when whatIsIt/problem are absent).' },
     whatIsIt: { es: 'Qué es (si se da junto con problem, sustituye a longDescription con dos apartados).', en: 'What it is (given together with problem, replaces longDescription with two sections).' },
     problem: { es: 'Qué problema resuelve.', en: 'What problem it solves.' },
     features: [                                             // opcional: lista de funcionalidades del popup
       { es: 'Descripción de la funcionalidad.', en: 'Feature description.' },
     ],
     techStack: [                                            // opcional: tecnología agrupada por categoría en el popup
       { label: { es: 'Frontend', en: 'Frontend' }, items: ['React', 'TypeScript'] },
       { label: { es: 'Backend', en: 'Backend' }, items: ['InsForge', 'PostgreSQL'] },
     ],
     image: 'assets/img/projects/mi-proyecto-portada.jpg',   // portada (tarjeta + arriba del popup)
     gallery: [                                              // opcional: cuadrícula de fotos (escritorio) del popup
       'assets/img/projects/mi-proyecto-1.jpg',
       'assets/img/projects/mi-proyecto-2.jpg',
     ],
     galleryMobile: [                                        // opcional: cuadrícula de capturas de móvil, aparte
       'assets/img/projects/mi-proyecto-movil-1.jpg',
     ],
     tags: ['WordPress', 'Elementor'],                       // pills rápidas (siempre visibles en la tarjeta)
     colors: ['#1fd88f', '#0b1f17', '#ffffff'], // opcional: paleta de colores usada en esa web (mínimo 3)
     link: 'https://sitio-del-cliente.com',     // opcional: web publicada
     repo: 'https://github.com/usuario/repo',   // opcional: repositorio de código
   }
------------------------------------------------------------------------- */
/* Copia de seguridad estática: se usa mientras carga (o si falla) la
   sincronización en vivo con Contentful — ver js/contentful.js. */
const PROJECTS_FALLBACK = [
  {
    title: 'La Tienda de Úbeda',
    description: {
      es: 'Tienda online de dulces, aperitivos, encurtidos y otros productos de alimentación.',
      en: 'Online store for sweets, snacks, pickles and other food products.',
    },
    longDescription: {
      es: 'E-commerce de alimentación especializado en dulces, aperitivos y encurtidos, con catálogo organizado por categorías y pasarela de pago para venta directa.',
      en: 'Food e-commerce specialized in sweets, snacks and pickles, with a catalog organized by category and a payment gateway for direct sales.',
    },
    image: 'assets/img/projects/tienda-ubeda/cover.jpg',
    gallery: [
      'assets/img/projects/tienda-ubeda/gallery-1.jpg',
      'assets/img/projects/tienda-ubeda/gallery-2.jpg',
    ],
    tags: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    colors: ['#1b438f', '#ffffff'],
    link: 'https://latiendadeubeda.com',
  },
  {
    title: 'Hashtag Movil',
    description: {
      es: 'Tienda online especializada en fundas personalizadas y accesorios para dispositivos móviles.',
      en: 'Online store specialized in personalized phone cases and mobile device accessories.',
    },
    longDescription: {
      es: 'E-commerce enfocado en fundas a medida y accesorios de móvil, con fichas de producto detalladas y checkout gestionado con WooCommerce.',
      en: 'E-commerce focused on custom phone cases and mobile accessories, with detailed product pages and a WooCommerce-managed checkout.',
    },
    image: 'assets/img/projects/hashtag-movil/cover.jpg',
    gallery: [],
    tags: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    colors: ['#FACD1B', '#000000', '#FFFFFF'],
    link: 'https://hashtagmovil.com',
  },
  {
    title: 'Doctor Abraham Arenas',
    description: {
      es: 'Web profesional del Dr. Abraham B. Arenas: educador, investigador y conferenciante internacional especializado en autismo y neurodiversidad.',
      en: 'Professional website for Dr. Abraham B. Arenas: educator, researcher and international speaker specialized in autism and neurodiversity.',
    },
    longDescription: {
      es: 'Web corporativa con secciones de sobre mí, servicios de asesoramiento, cursos y prensa/multimedia, pensada para reforzar la autoridad profesional del cliente.',
      en: 'Corporate website with about, advisory services, courses and press/multimedia sections, designed to reinforce the client’s professional authority.',
    },
    image: 'assets/img/projects/abraham-arenas/cover.jpg',
    gallery: [
      'assets/img/projects/abraham-arenas/gallery-2.jpg',
      'assets/img/projects/abraham-arenas/gallery-3.jpg',
    ],
    tags: ['WordPress', 'Elementor', 'Yoast SEO', 'PHP'],
    colors: ['#0c1323', '#f5f1ed', '#f9e581'],
    link: 'https://doctorabrahamarenas.com',
  },
  {
    title: 'Tienda la Cochera',
    description: {
      es: 'Tienda online dedicada a la venta de chuches y productos comestibles.',
      en: 'Online store dedicated to selling candy and food products.',
    },
    longDescription: {
      es: 'E-commerce de chuches con tienda organizada por surtidos, fichas de producto y sección "Nosotros" para dar cercanía a la marca.',
      en: 'Candy e-commerce with a store organized by assortments, product pages and an "About us" section to give the brand a personal touch.',
    },
    image: 'assets/img/projects/tienda-cochera/cover.jpg',
    gallery: [
      'assets/img/projects/tienda-cochera/gallery-1.jpg',
      'assets/img/projects/tienda-cochera/gallery-2.jpg',
      'assets/img/projects/tienda-cochera/gallery-3.jpg',
      'assets/img/projects/tienda-cochera/gallery-4.jpg',
      'assets/img/projects/tienda-cochera/gallery-5.jpg',
    ],
    tags: ['WordPress', 'WooCommerce', 'Elementor', 'Rank Math'],
    colors: ['#dd3963', '#fca2b5', '#33a2ae', '#ffffff'],
    link: 'https://tiendalacochera.com',
  },
  {
    title: 'CMS3 Trade Interiorismo',
    description: {
      es: 'Empresa especializada en diseño de interiores y soluciones para espacios comerciales.',
      en: 'Company specialized in interior design and solutions for commercial spaces.',
    },
    longDescription: {
      es: 'Web corporativa con secciones de sobre nosotros, proyectos realizados y contacto, financiada a través del Kit Digital.',
      en: 'Corporate website with about, portfolio and contact sections, funded through Spain’s Kit Digital program.',
    },
    image: 'assets/img/projects/cms3-interiorismo/cover.jpg',
    gallery: [
      'assets/img/projects/cms3-interiorismo/gallery-1.jpg',
      'assets/img/projects/cms3-interiorismo/gallery-2.jpg',
      'assets/img/projects/cms3-interiorismo/gallery-3.jpg',
    ],
    tags: ['WordPress', 'Elementor', 'Yoast SEO', 'Kit Digital'],
    colors: ['#e8782c', '#363333', '#ffffff'],
    link: 'https://cms3trade.com',
  },
  {
    title: 'Frankfurt Diagonal Rock Bar',
    description: {
      es: 'Bar especializado en frankfurts y comida rápida, con ambientación rock.',
      en: 'Bar specialized in hot dogs and fast food, with a rock-themed vibe.',
    },
    longDescription: {
      es: 'Web de hostelería con carta, ubicación y contacto, pensada para dar visibilidad local al negocio.',
      en: 'Hospitality website with menu, location and contact, designed to give the business local visibility.',
    },
    image: 'assets/img/projects/frankfurt-diagonal/cover.jpg',
    gallery: [
      'assets/img/projects/frankfurt-diagonal/gallery-1.jpg',
    ],
    tags: ['WordPress', 'Elementor', 'Yoast SEO', 'PHP'],
    colors: ['#f5b907', '#cb2d1b', '#060607'],
    link: 'https://frankfurtrockbar.com',
  },
  {
    title: 'Antor Alquileres',
    description: {
      es: 'Landing page diseñada para la promoción de alquileres vacacionales.',
      en: 'Landing page designed to promote vacation rentals.',
    },
    longDescription: {
      es: 'Landing enfocada en conversión, con presentación del alojamiento y formulario de contacto directo.',
      en: 'Conversion-focused landing page, showcasing the property with a direct contact form.',
    },
    image: 'assets/img/projects/antor-alquileres/cover.jpg',
    gallery: [
      'assets/img/projects/antor-alquileres/gallery-1.jpg',
    ],
    tags: ['WordPress', 'Elementor', 'Yoast SEO'],
    colors: ['#f9c396', '#ffffff'],
    link: 'https://antoralquileres.com',
  },
  {
    title: 'Toldos Europa',
    description: {
      es: 'Empresa especializada en la fabricación de toldos personalizados para uso industrial.',
      en: 'Company specialized in manufacturing custom awnings for industrial use.',
    },
    longDescription: {
      es: 'Web corporativa con secciones de transportes, nosotros y catálogo, orientada a captar clientes industriales.',
      en: 'Corporate website with transport, about and catalog sections, aimed at attracting industrial clients.',
    },
    image: 'assets/img/projects/toldos-europa/cover.jpg',
    gallery: [],
    tags: ['WordPress', 'Elementor', 'Rank Math'],
    colors: ['#fdef02', '#323c94', '#1f2f4a'],
    link: 'https://toldoset.com',
  },
  {
    title: 'Mendietaaa',
    description: {
      es: 'Tienda online de ropa vintage personalizada.',
      en: 'Online store for personalized vintage clothing.',
    },
    longDescription: {
      es: 'E-commerce de moda vintage con catálogo de producto y checkout gestionado con WooCommerce.',
      en: 'Vintage fashion e-commerce with a product catalog and a WooCommerce-managed checkout.',
    },
    image: 'assets/img/projects/mendietaaa/cover.jpg',
    gallery: [
      'assets/img/projects/mendietaaa/gallery-1.jpg',
    ],
    tags: ['WordPress', 'WooCommerce', 'Elementor', 'Rank Math'],
    colors: ['#1e5327', '#df0810', '#ffffff'],
    link: 'https://mendietaaa.com',
  },
  {
    title: 'Gerd Satorras — Filmmaker & Motiongrapher',
    description: {
      es: 'Web profesional de creador audiovisual especializado en vídeo y motion graphics.',
      en: 'Professional website for an audiovisual creator specialized in video and motion graphics.',
    },
    longDescription: {
      es: 'Portfolio audiovisual con proyectos destacados, pensado para mostrar el trabajo del cliente de forma directa y visual.',
      en: 'Audiovisual portfolio with featured projects, designed to showcase the client’s work in a direct, visual way.',
    },
    image: 'assets/img/projects/gerd-satorras/cover.jpg',
    gallery: [
      'assets/img/projects/gerd-satorras/gallery-1.jpg',
      'assets/img/projects/gerd-satorras/gallery-2.jpg',
    ],
    tags: ['WordPress', 'Elementor', 'Rank Math', 'PHP'],
    colors: ['#94e58d', '#0b0b0b'],
    link: 'https://gerdsatorras.com',
  },
  {
    title: 'Rosa Preto Productions',
    description: {
      es: 'Sitio web profesional de realizadora y filmmaker para mostrar proyectos audiovisuales.',
      en: 'Professional website for a filmmaker to showcase audiovisual productions.',
    },
    longDescription: {
      es: 'Web de producción audiovisual con servicios, localizaciones, acomodaciones, testimonios y FAQ, orientada a clientes internacionales de rodaje.',
      en: 'Audiovisual production website with services, locations, accommodations, testimonials and FAQ, aimed at international film production clients.',
    },
    image: 'assets/img/projects/rosa-preto/cover.jpg',
    gallery: [
      'assets/img/projects/rosa-preto/gallery-1.jpg',
      'assets/img/projects/rosa-preto/gallery-2.jpg',
      'assets/img/projects/rosa-preto/gallery-3.jpg',
      'assets/img/projects/rosa-preto/gallery-4.jpg',
      'assets/img/projects/rosa-preto/gallery-5.jpg',
    ],
    tags: ['WordPress', 'Elementor', 'Yoast SEO', 'PHP'],
    colors: ['#81bbc5', '#ffffff'],
    link: 'https://rosapretoproductions.com',
  },
  {
    title: 'Bar Llacuna',
    description: {
      es: 'Bar de comida tradicional que combina recetas clásicas con un enfoque moderno.',
      en: 'Traditional food bar combining classic recipes with a modern approach.',
    },
    longDescription: {
      es: 'Web de hostelería con galería propia y sección de contacto, pensada para reforzar la presencia local del negocio.',
      en: 'Hospitality website with its own gallery and contact section, designed to strengthen the business’s local presence.',
    },
    image: 'assets/img/projects/bar-llacuna/cover.jpg',
    gallery: [
      'assets/img/projects/bar-llacuna/gallery-1.jpg',
      'assets/img/projects/bar-llacuna/gallery-2.jpg',
    ],
    tags: ['WordPress', 'Elementor', 'Yoast SEO', 'PHP'],
    colors: ['#1b7144', '#aa3822', '#f5ecec'],
    link: 'https://barllacuna.com',
  },
  {
    title: 'LezzGoPizza',
    description: {
      es: 'Pizzería local que necesitaba una presencia digital moderna para mostrar su carta y contacto.',
      en: 'Local pizzeria that needed a modern digital presence to showcase its menu and contact info.',
    },
    longDescription: {
      es: 'Web de restauración con menú, sección "sobre nosotros" y contacto, con la masa italiana como reclamo principal del negocio.',
      en: 'Restaurant website with menu, "about us" section and contact, highlighting authentic Italian dough as the business’s main draw.',
    },
    image: 'assets/img/projects/lezzgopizza/cover.jpg',
    gallery: [
      'assets/img/projects/lezzgopizza/gallery-1.jpg',
    ],
    tags: ['WordPress', 'Elementor', 'Yoast SEO', 'PHP'],
    colors: ['#f8f7ec', '#b81824', '#010308'],
    link: 'https://lezzgopizza.com',
  },
];

/* PROJECTS se sustituye en caliente por los datos reales de Contentful en
   cuanto responde la API (ver js/contentful.js). Hasta entonces se pinta
   este snapshot para que la sección nunca se vea vacía. */
let PROJECTS = PROJECTS_FALLBACK;

/* ---------- PROYECTOS PERSONALES ----------
   Para proyectos propios/demos que no son trabajo para clientes (esos van
   en PROJECTS, sincronizados con Contentful). Misma estructura que un
   proyecto normal — se muestran con la misma tarjeta y el mismo popup.
------------------------------------------------------------------------- */
const PERSONAL_PROJECTS = [
  {
    title: 'Parking Admin',
    aiAssisted: true,
    description: {
      es: 'App interna para gestionar un parking sin barrera: entradas, salidas, ingresos y reservas en tiempo real desde el móvil.',
      en: 'Internal app to manage a barrier-free parking lot: entries, exits, revenue and reservations in real time from a phone.',
    },
    whatIsIt: {
      es: 'Una aplicación web de gestión para administradores de un parking sin barrera de acceso. No es una app para los clientes del parking, sino una herramienta interna que usa el personal (desde el móvil) para llevar el control de ocupación, ingresos y reservas en tiempo real.',
      en: "A web management app for administrators of a barrier-free parking lot. It's not an app for the parking's customers, but an internal tool used by staff (from their phones) to track occupancy, revenue and reservations in real time.",
    },
    problem: {
      es: 'En un parking sin barrera física no hay ningún sistema automático que sepa cuántos coches hay dentro en cada momento, ni permite calcular cuánto se ha ingresado en el día. Todo ese control se hacía manualmente o "a ojo". La app centraliza esa gestión: cada entrada y salida se registra con un toque, y a partir de ahí se calculan solos la ocupación, los ingresos y las estadísticas del día.',
      en: 'In a parking lot without a physical barrier, there\'s no automatic system that knows how many cars are inside at any given moment, nor does it allow calculating how much has been earned that day. All of that used to be tracked manually, "by eye". The app centralizes that management: every entry and exit is logged with one tap, and from there occupancy, revenue and daily stats are calculated automatically.',
    },
    features: [
      { es: 'Panel principal con contador en vivo de plazas libres/ocupadas (sobre 50) y botones grandes de Entrada/Salida pensados para el pulgar.', en: 'Main panel with a live free/occupied spot counter (out of 50) and large thumb-friendly Entry/Exit buttons.' },
      { es: 'Resumen diario: coches atendidos, hora punta y valle, ingresos (5 € fijos por coche), propinas y total combinado — descargable en CSV.', en: 'Daily summary: cars served, peak and quiet hours, revenue (flat 5 € per car), tips and combined total — downloadable as CSV.' },
      { es: 'Resumen mensual con los mismos totales agregados por mes y navegación entre meses.', en: 'Monthly summary with the same totals aggregated by month and navigation between months.' },
      { es: 'Propinas: registro rápido de importe y nota opcional, sumadas automáticamente al total del día.', en: "Tips: quick entry of amount and optional note, automatically added to the day's total." },
      { es: 'Reservas: calendario mensual para reservar plazas a nombre de un cliente; se descuentan solas de la disponibilidad hasta eliminarse.', en: "Reservations: monthly calendar to reserve spots under a customer's name; automatically deducted from availability until removed." },
      { es: 'Acceso restringido solo a administradores, con registro público desactivado.', en: 'Admin-only restricted access, with public sign-up disabled.' },
      { es: 'Diseño mobile-first, instalable como PWA y también como app nativa para Android sin barra de navegador.', en: 'Mobile-first design, installable as a PWA and also as a native Android app with no browser bar.' },
    ],
    techStack: [
      {
        label: { es: 'Frontend', en: 'Frontend' },
        items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v3.4'],
      },
      {
        label: { es: 'Backend — InsForge', en: 'Backend — InsForge' },
        items: ['PostgreSQL', 'Row Level Security', 'InsForge Auth', '@insforge/sdk'],
      },
      {
        label: { es: 'Despliegue', en: 'Deployment' },
        items: ['InsForge + Vercel', 'Migraciones SQL versionadas'],
      },
      {
        label: { es: 'Empaquetado móvil', en: 'Mobile packaging' },
        items: ['PWA (manifest + iconos)', 'APK Android (TWA con Bubblewrap)', 'Digital Asset Links'],
      },
    ],
    image: 'assets/img/projects/parking-admin/cover.jpg',
    gallery: [
      'assets/img/projects/parking-admin/desktop-1.jpg',
      'assets/img/projects/parking-admin/desktop-2.jpg',
      'assets/img/projects/parking-admin/desktop-3.jpg',
      'assets/img/projects/parking-admin/desktop-4.jpg',
      'assets/img/projects/parking-admin/desktop-5.jpg',
    ],
    galleryMobile: [
      'assets/img/projects/parking-admin/mobile-1.jpg',
      'assets/img/projects/parking-admin/mobile-2.jpg',
      'assets/img/projects/parking-admin/mobile-3.jpg',
      'assets/img/projects/parking-admin/mobile-4.jpg',
      'assets/img/projects/parking-admin/mobile-5.jpg',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'InsForge', 'PWA', 'Android APK'],
    colors: ['#2F63EB', '#0E9F6E', '#D6194A', '#F5F7FA'],
  },
  {
    title: 'Malla',
    aiAssisted: true,
    description: {
      es: 'Web interna para que un boss cree proyectos y se los asigne a agentes de su equipo, con permisos reales a nivel de base de datos.',
      en: 'Internal web app for a boss to create projects and assign them to team agents, with real database-level permissions.',
    },
    longDescription: {
      es: 'Una web interna para que un boss cree proyectos y se los asigne a agentes de su equipo, de forma que cada agente vea únicamente lo suyo. Sustituye el reparto de proyectos por WhatsApp/carpetas sueltas por un sitio único donde queda centralizado el material (imágenes, archivos descargables, enlaces), el estado, la conversación y el historial de cambios de cada proyecto.',
      en: "An internal web app for a boss to create projects and assign them to their team's agents, so each agent only sees their own work. It replaces handing out projects over WhatsApp or loose folders with a single place that centralizes each project's material (images, downloadable files, links), status, conversation and change history.",
    },
    features: [
      { es: 'Rol Boss: crea y edita proyectos, sube adjuntos, asigna agentes, puede vincular a otro boss al mismo proyecto y gestiona altas de agentes.', en: 'Boss role: creates and edits projects, uploads attachments, assigns agents, can link another boss to the same project, and manages agent onboarding.' },
      { es: 'Rol Agente: solo ve sus proyectos asignados; puede subir archivos, cambiar el estado y usar el chat.', en: 'Agent role: only sees their assigned projects; can upload files, change status and use the chat.' },
      { es: 'Rol Admin: hereda todo lo de boss, más dos paneles propios — Limpieza (libera almacenamiento de proyectos con más de 15 meses) y Log de conexiones (IP, país e intentos de login, con contadores de éxitos/fallos/bloqueos).', en: 'Admin role: inherits everything from boss, plus two own panels — Cleanup (frees up storage on projects older than 15 months) and Connection log (IP, country and login attempts, with success/failure/lockout counters).' },
      { es: 'El control de acceso vive en la base de datos (Row Level Security), no solo en la interfaz — un agente no puede ver nada ajeno ni aunque intente saltarse la UI.', en: "Access control lives in the database (Row Level Security), not just the interface — an agent can't see anything that isn't theirs, even if they try to bypass the UI." },
      { es: 'Proyectos con descripción enriquecida y estados.', en: 'Projects with rich-text descriptions and status tracking.' },
      { es: 'Galería de imágenes y archivos descargables.', en: 'Image gallery and downloadable files.' },
      { es: 'Enlaces con favicon automático.', en: 'Links with automatic favicon detection.' },
      { es: 'Chat por proyecto e historial de ediciones.', en: 'Per-project chat and edit history.' },
      { es: 'Notas compartidas con permisos de editor/lector.', en: 'Shared notes with editor/reader permissions.' },
      { es: 'Notificaciones en la app y por correo.', en: 'In-app and email notifications.' },
      { es: 'Gestión de usuarios: invitación por email o contraseña, reset y avatar.', en: 'User management: invite by email or password, reset and avatar.' },
      { es: 'Seguridad de acceso: Turnstile anti-bot, bloqueo tras intentos fallidos y registro de conexiones.', en: 'Access security: Turnstile anti-bot, lockout after failed attempts, and connection logging.' },
    ],
    techStack: [
      {
        label: { es: 'Frontend', en: 'Frontend' },
        items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Tiptap'],
      },
      {
        label: { es: 'Backend — InsForge', en: 'Backend — InsForge' },
        items: ['PostgreSQL', 'Row Level Security', 'InsForge Auth', 'Funciones edge (Deno)', 'Tareas programadas'],
      },
      {
        label: { es: 'Almacenamiento', en: 'Storage' },
        items: ['Cloudflare R2 (URLs firmadas)'],
      },
      {
        label: { es: 'Email', en: 'Email' },
        items: ['Resend (SMTP)'],
      },
      {
        label: { es: 'Despliegue', en: 'Deployment' },
        items: ['Vercel', 'Cloudflare (dominio propio)'],
      },
    ],
    image: 'assets/img/projects/malla/cover.jpg',
    gallery: [
      'assets/img/projects/malla/desktop-7.jpg',
      'assets/img/projects/malla/desktop-1.jpg',
      'assets/img/projects/malla/desktop-2.jpg',
      'assets/img/projects/malla/desktop-3.jpg',
      'assets/img/projects/malla/desktop-4.jpg',
      'assets/img/projects/malla/desktop-5.jpg',
      'assets/img/projects/malla/desktop-6.jpg',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'InsForge', 'Cloudflare R2'],
    colors: ['#4F46E5', '#1E1B4B', '#FFFFFF'],
    link: 'https://panel.malla.dev',
    repo: 'https://github.com/IamYisuSB/organizador-proyectos',
  },
];
