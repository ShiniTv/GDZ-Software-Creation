export interface ProjectItem {
  id: 'monred' | 'gymapure' | 'carisalty' | 'blogandrea';
  title: string;
  url: string;
  liveUrl: string;
  liveLabel: string;
  desc: string;
  cat: string;
  focus: string;
  typeMatch: string;
  stack: string[];
  uiHeader: string;
  screenshots: {
    desktop: string;
    mobile: string;
    alt: string;
  };
  rows: { title: string; sub: string; status: string }[];
  details: string[];
}

export const GDZ_CONTACT = {
  whatsappPhone: '584243312500',
  email: 'gdzsoftwarecreation@gmail.com'
};

export const PROJECTS: Record<ProjectItem['id'], ProjectItem> = {
  monred: {
    id: 'monred',
    title: 'Mon-red',
    url: 'github.com/ShiniTv/Mon-red',
    liveUrl: 'https://github.com/ShiniTv/Mon-red',
    liveLabel: 'Ver repositorio',
    desc: 'Auditor de redes empresariales con agente nativo en Rust, backend/frontend en TypeScript e integración directa con WhatsApp para alertas y tickets.',
    cat: 'Auditoría de Redes',
    focus: 'Agente Rust + Portal de Tickets',
    typeMatch: 'Monitoreo de red / API / Automatización',
    stack: ['TypeScript 48.3%', 'Rust 47.9%', 'WhatsApp-WebJS', 'Inno Setup'],
    uiHeader: 'MON-RED · AUDITORÍA DE REDES',
    screenshots: {
      desktop: '/assets/projects/monred-desktop.webp',
      mobile: '/assets/projects/monred-mobile.webp',
      alt: 'Captura real de Mon-red (Auditor de redes empresariales)'
    },
    rows: [
      { title: 'Agente de Red (/agent)', sub: 'Recolección nativa compilada en Rust', status: 'Rust' },
      { title: 'Integración WhatsApp', sub: 'Notificaciones y portal público de tickets', status: 'whatsapp-webjs' },
      { title: 'Roles y Límites Server-Side', sub: 'Control de incidencias e instalador Windows', status: 'TypeScript' }
    ],
    details: [
      'Agente de monitoreo escrito en Rust para bajo consumo en equipos Windows/servidor.',
      'Módulo de integración whatsapp-webjs para emitir alertas y gestionar tickets públicos.',
      'Compilación automatizada con scripts PowerShell e instalador Inno Setup.'
    ]
  },
  gymapure: {
    id: 'gymapure',
    title: 'GymApure',
    url: 'github.com/ShiniTv/GymApure',
    liveUrl: 'https://gymapure.onrender.com',
    liveLabel: 'Abrir demo en vivo',
    desc: 'Plataforma operativa v2.5.1 para gestión integral de gimnasios: membresías, cobros de entrenamiento personalizado y nutrición, MFA y workers.',
    cat: 'Gestión Comercial (PWA)',
    focus: '347 commits · 286 deploys',
    typeMatch: 'Sistema de gestión a medida',
    stack: ['TypeScript 97.8%', 'Supabase / PLpgSQL', 'PWA', 'Workers'],
    uiHeader: 'GYMAPURE v2.5.1 · PANEL EN PRODUCCIÓN',
    screenshots: {
      desktop: '/assets/projects/gymapure-desktop.webp',
      mobile: '/assets/projects/gymapure-mobile.webp',
      alt: 'Captura real del panel administrativo de GymApure'
    },
    rows: [
      { title: 'Cobros PT y Nutrición', sub: 'Gestión de planes, ejercicios y membresías', status: 'Supabase' },
      { title: 'Seguridad y MFA', sub: 'Blindaje de queries, logout seguro y auditoría', status: 'Auth / RLS' },
      { title: 'Colas y Procesos PWA', sub: 'Privacidad DSR, workers y despliegue en Render', status: 'Node 22' }
    ],
    details: [
      'Más de 347 commits en producción con pipeline CI, gitleaks y pruebas automatizadas.',
      'Control de acceso con MFA, políticas DSR de privacidad y blindaje en consultas Supabase.',
      'Instalable como PWA para recepción y seguimiento de clientes.'
    ]
  },
  carisalty: {
    id: 'carisalty',
    title: 'Cari Salty Food',
    url: 'github.com/ShiniTv/cari-salty-food',
    liveUrl: 'https://cari-five.vercel.app',
    liveLabel: 'Abrir sitio en vivo',
    desc: 'Sistema gastronómico en Astro + React + Supabase con menú digital, QR por mesa, módulo de salón para meseros, delivery y ticket térmico 58/80mm.',
    cat: 'Gastronomía y POS Web',
    focus: '70 deploys en Vercel',
    typeMatch: 'Sitio web o catálogo comercial',
    stack: ['JavaScript 62.9%', 'TypeScript 32.5%', 'Astro + React', 'Supabase'],
    uiHeader: 'CARI SALTY FOOD · SITIO EN PRODUCCIÓN',
    screenshots: {
      desktop: '/assets/projects/carisalty-desktop.webp',
      mobile: '/assets/projects/carisalty-mobile.webp',
      alt: 'Captura real de Cari Salty Food en producción'
    },
    rows: [
      { title: 'Módulo /salon y QR por Mesa', sub: 'Rol de mesero con aislamiento estricto', status: 'React + Astro' },
      { title: 'Ticket Térmico Venezolano', sub: 'Formato optimizado para impresoras 58/80 mm', status: 'POS Web' },
      { title: 'Persistencia de Pedidos', sub: 'API endurecida para pedidos web y delivery', status: 'PLpgSQL' }
    ],
    details: [
      'Alineado a la identidad gráfica del restaurante con pruebas E2E en producción.',
      'Soporta pedidos en mesa vía QR (/salon), recepción y despacho por delivery.',
      'Impresión directa de comandas en formato térmico venezolano de 58 mm y 80 mm.'
    ]
  },
  blogandrea: {
    id: 'blogandrea',
    title: 'Blog Andrea',
    url: 'github.com/ShiniTv/Blog-Andrea',
    liveUrl: 'https://blog-andrea-one.vercel.app',
    liveLabel: 'Abrir sitio en vivo',
    desc: 'Blog de fotografía y narrativa desplegado en Vercel con Astro y Supabase, optimización de medios y panel de administración móvil.',
    cat: 'Editorial y Fotografía',
    focus: 'Astro + Media Optimizada',
    typeMatch: 'Plataforma editorial / Portafolio',
    stack: ['TypeScript 80.2%', 'Astro 11.3%', 'Supabase', 'Vercel'],
    uiHeader: 'BLOG ANDREA · SITIO EN PRODUCCIÓN',
    screenshots: {
      desktop: '/assets/projects/blogandrea-desktop.webp',
      mobile: '/assets/projects/blogandrea-mobile.webp',
      alt: 'Captura real de Blog Andrea en producción'
    },
    rows: [
      { title: 'Fotografía y Narrativa', sub: 'Pipeline de medios optimizados (/media)', status: 'Astro SSR' },
      { title: 'Admin Móvil Sin Saltos', sub: 'Corrección de scroll-jump y UX administrativa', status: 'TypeScript' },
      { title: 'Despliegue en Vercel', sub: 'Migrado con adaptador oficial de Astro', status: 'En producción' }
    ],
    details: [
      'Optimización previa de galerías fotográficas para carga rápida en redes móviles.',
      'Panel de administración adaptado para publicar desde teléfono.',
      'Arquitectura ligera sobre Astro + Supabase.'
    ]
  }
};
