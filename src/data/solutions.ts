export interface SolutionCase {
  slug: string;
  tag: string;
  shortTitle: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lead: string;
  caseName: string;
  caseUrl: string;
  caseUrlLabel: string;
  desktopImg: string;
  mobileImg: string;
  desktopAlt: string;
  mobileAlt: string;
  problem: string;
  solution: string;
  features: { title: string; desc: string }[];
  stack: string[];
  waPrompt: string;
  gallery?: { img: string; title: string; caption: string; alt: string }[];
}

export const SOLUTIONS: SolutionCase[] = [
  {
    slug: 'restaurantes',
    tag: 'GASTRONOMÍA · QR & POS',
    shortTitle: 'Restaurantes y comida',
    metaTitle: 'Software para Restaurantes con Menú QR y Tickets Térmicos — GDZ Software Creation',
    metaDesc: 'Sistema web a la medida para restaurantes y locales de comida: menú con QR por mesa, comandas en tiempo real e impresión de ticket térmico 58/80mm.',
    h1: 'Control de salón, menú QR por mesa y tickets térmicos.',
    lead: 'Digitaliza pedidos, cocina y caja en una sola plataforma web rápida y sin comisiones por pedido.',
    caseName: 'Cari Salty Food',
    caseUrl: 'https://cari-five.vercel.app',
    caseUrlLabel: 'Ver sistema en vivo',
    desktopImg: '/assets/projects/carisalty-desktop.webp',
    mobileImg: '/assets/projects/carisalty-mobile.webp',
    desktopAlt: 'Panel de escritorio de Cari Salty Food para gestión de pedidos y salón',
    mobileAlt: 'Vista móvil de menú QR por mesa de Cari Salty Food',
    problem: 'Pedidos perdidos en papel, filas en caja en horas pico y errores al pasar comandas entre meseros y cocina.',
    solution: 'Plataforma web con acceso QR por mesa (/salon), panel de control en vivo y soporte para impresoras térmicas de 58 mm y 80 mm.',
    features: [
      { title: 'QR por mesa sin app', desc: 'El cliente escanea y consulta el menú al instante desde cualquier teléfono.' },
      { title: 'Panel de salón y comandas', desc: 'Seguimiento ordenado de pedidos abiertos, listos y cerrados desde escritorio o móvil.' },
      { title: 'Tickets térmicos 58/80mm', desc: 'Emisión rápida de comprobantes y comandas adaptadas a impresoras térmicas estándar.' },
      { title: 'Arquitectura veloz', desc: 'Construido con Astro, React, TypeScript y Supabase para responder rápido incluso con conexión móvil.' }
    ],
    stack: ['Astro', 'React', 'TypeScript', 'Supabase'],
    waPrompt: 'Hola GDZ, me interesa un sistema para restaurante con menú QR por mesa y tickets térmicos (similar a Cari Salty Food).',
    gallery: [
      {
        img: '/assets/projects/cari-menu-editor.webp',
        title: 'Editor de menú con vista previa',
        caption: 'Crea ítems, cambia precios en línea, marca destacados o nuevos, activa/agota disponibilidad y previsualiza en móvil o escritorio.',
        alt: 'Editor de menú de Cari Salty Food con lista de CariBurgers y vista previa en vivo'
      },
      {
        img: '/assets/projects/cari-operacion.webp',
        title: 'Operación en vivo',
        caption: 'Acceso centralizado a Pedidos (cola en vivo, estados y cobros), Reparto, Salón (mesas y zonas) y Ventas (cierres y métodos de pago).',
        alt: 'Módulo Operación de Cari Salty Food con Pedidos, Reparto, Salón y Ventas'
      },
      {
        img: '/assets/projects/cari-catalogo.webp',
        title: 'Catálogo y promociones',
        caption: 'Administración directa de Menú (ítems, precios y disponibilidad) y Promos (combos y descuentos del sitio).',
        alt: 'Módulo Catálogo de Cari Salty Food con accesos a Menú y Promos'
      },
      {
        img: '/assets/projects/cari-sitio.webp',
        title: 'Sitio y marca white-label',
        caption: 'Configura nombre, logo, color y contacto, librería de Imágenes, Reseñas publicables y textos de las páginas públicas.',
        alt: 'Módulo Sitio de Cari Salty Food con Marca white-label, Imágenes, Reseñas y Contenido'
      },
      {
        img: '/assets/projects/cari-administracion.webp',
        title: 'Administración y métodos de pago',
        caption: 'Contabilidad (gastos, proveedores, facturas), Métodos de pago (Bancos, Pago Móvil, Binance, Zelle y tasa USDT) y Equipo con roles.',
        alt: 'Módulo Administración de Cari Salty Food con Contabilidad, Métodos de pago y Equipo'
      },
      {
        img: '/assets/projects/cari-pantallas.webp',
        title: 'Pantallas dedicadas',
        caption: 'Vistas operativas separadas para Caja / Recepción, Salón / Mesas, Pantalla de cocina y Sitio público del cliente.',
        alt: 'Módulo Pantallas de Cari Salty Food con Caja, Salón, Pantalla de cocina y Sitio público'
      }
    ]
  },
  {
    slug: 'gimnasios',
    tag: 'FITNESS · OPERACIÓN',
    shortTitle: 'Gimnasios y centros fitness',
    metaTitle: 'Sistema de Gestión para Gimnasios y Membresías — GDZ Software Creation',
    metaDesc: 'Software operativo para gimnasios: control de membresías, pagos, accesos, PWA móvil y autenticación segura MFA.',
    h1: 'Gestión de socios, membresías y accesos para gimnasios.',
    lead: 'Centraliza socios activos, vencimientos y operación diaria en una PWA rápida con control de seguridad.',
    caseName: 'GymApure',
    caseUrl: 'https://gymapure.onrender.com',
    caseUrlLabel: 'Ver sistema en vivo',
    desktopImg: '/assets/projects/gymapure-desktop.webp',
    mobileImg: '/assets/projects/gymapure-mobile.webp',
    desktopAlt: 'Panel de escritorio de GymApure para control de socios y membresías',
    mobileAlt: 'Panel móvil PWA de GymApure',
    problem: 'Hojas de cálculo desactualizadas, dificultad para controlar cuotas vencidas y falta de visibilidad del negocio desde el teléfono.',
    solution: 'Aplicación web progresiva (PWA) con base de datos relacional en Supabase, verificación MFA y procesos en segundo plano para la operación diaria.',
    features: [
      { title: 'Control de membresías', desc: 'Registro centralizado de socios, planes, renovaciones y estado de cuenta.' },
      { title: 'PWA lista para móvil', desc: 'Instalable en teléfonos y tablets para operar en recepción sin depender de equipos costosos.' },
      { title: 'Seguridad con MFA', desc: 'Autenticación reforzada y reglas de acceso por rol sobre PostgreSQL / Supabase.' },
      { title: 'Rendimiento en producción', desc: 'Sistema maduro con más de 347 commits y 286 despliegues continuos.' }
    ],
    stack: ['TypeScript', 'Supabase', 'PL/pgSQL', 'PWA', 'MFA'],
    waPrompt: 'Hola GDZ, me interesa un sistema de gestión para gimnasio y control de membresías (similar a GymApure).'
  },
  {
    slug: 'redes',
    tag: 'INFRAESTRUCTURA · RUST',
    shortTitle: 'Auditoría y monitoreo de redes',
    metaTitle: 'Software de Auditoría y Monitoreo de Redes Empresariales — GDZ Software Creation',
    metaDesc: 'Herramienta técnica para auditoría y control operativo de redes empresariales en Rust y TypeScript con alertas y panel centralizado.',
    h1: 'Auditoría y monitoreo de redes empresariales.',
    lead: 'Supervisa nodos, detecta incidencias a tiempo y automatiza avisos operativos desde un panel único.',
    caseName: 'Mon-red',
    caseUrl: 'https://github.com/ShiniTv/Mon-red',
    caseUrlLabel: 'Ver repositorio',
    desktopImg: '/assets/projects/monred-desktop.webp',
    mobileImg: '/assets/projects/monred-mobile.webp',
    desktopAlt: 'Panel de escritorio de Mon-red para auditoría de redes',
    mobileAlt: 'Vista móvil de monitoreo de nodos en Mon-red',
    problem: 'Caídas de red detectadas cuando los usuarios ya se están quejando y ausencia de trazabilidad centralizada.',
    solution: 'Motor de auditoría desarrollado en Rust con interfaz web en TypeScript, integraciones con WhatsApp y empaquetado listo para Windows.',
    features: [
      { title: 'Núcleo en Rust', desc: 'Alto rendimiento y bajo consumo de recursos para monitoreo continuo.' },
      { title: 'Panel técnico claro', desc: 'Visualización directa del estado de nodos y eventos críticos en escritorio y móvil.' },
      { title: 'Alertas automatizadas', desc: 'Integración con whatsapp-webjs y scripts PowerShell para respuestas operativas.' },
      { title: 'Instalador propio', desc: 'Distribución empaquetada con Inno Setup para despliegues rápidos en equipos Windows.' }
    ],
    stack: ['Rust', 'TypeScript', 'PowerShell', 'whatsapp-webjs', 'Inno Setup'],
    waPrompt: 'Hola GDZ, me interesa una solución de auditoría o monitoreo de redes empresariales (similar a Mon-red).'
  },
  {
    slug: 'plataformas-web',
    tag: 'WEB · CONTENIDO & VELOCIDAD',
    shortTitle: 'Plataformas web y contenido',
    metaTitle: 'Desarrollo de Plataformas Web Rápidas con Astro y Supabase — GDZ Software Creation',
    metaDesc: 'Sitios web editoriales, portafolios y plataformas de contenido a medida con TypeScript, Astro, Supabase y media optimizada.',
    h1: 'Plataformas web rápidas, gestionables y listas para SEO.',
    lead: 'Publica contenido, optimiza imágenes y carga al instante en cualquier dispositivo con código propio.',
    caseName: 'Blog Andrea',
    caseUrl: 'https://blog-andrea-one.vercel.app',
    caseUrlLabel: 'Ver sitio en vivo',
    desktopImg: '/assets/projects/blogandrea-desktop.webp',
    mobileImg: '/assets/projects/blogandrea-mobile.webp',
    desktopAlt: 'Vista de escritorio de la plataforma web Blog Andrea',
    mobileAlt: 'Vista móvil optimizada de Blog Andrea',
    problem: 'Sitios lentos sobrecargados de plugins que afectan el posicionamiento en Google y dificultan la lectura en móvil.',
    solution: 'Arquitectura web moderna construida con Astro, TypeScript y Supabase, desplegada en Vercel con optimización de medios.',
    features: [
      { title: 'Carga ultrarrápida', desc: 'Generación estática e hidratación mínima para destacar en Core Web Vitals.' },
      { title: 'Gestión con Supabase', desc: 'Base de datos estructurada para administrar contenido de forma segura.' },
      { title: 'Media optimizada', desc: 'Imágenes adaptadas para escritorio y móvil sin sacrificar nitidez.' },
      { title: 'SEO técnico integrado', desc: 'Metadatos, canonical, Open Graph y sitemap listos para indexación en Google.' }
    ],
    stack: ['TypeScript', 'Astro', 'Supabase', 'Vercel'],
    waPrompt: 'Hola GDZ, me interesa una plataforma web rápida a la medida (similar a Blog Andrea).'
  }
];
