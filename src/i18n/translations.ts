export type Lang = 'es' | 'en' | 'pt' | 'de' | 'it';

export const LANG_META: Record<Lang, { code: string; label: string }> = {
  es: { code: 'ES', label: 'Español' },
  en: { code: 'EN', label: 'English' },
  pt: { code: 'PT', label: 'Português' },
  de: { code: 'DE', label: 'Deutsch' },
  it: { code: 'IT', label: 'Italiano' }
};

export const UI_TRANSLATIONS: Record<Lang, any> = {
  es: {
    metaTitle: 'GDZ Software Creation — Software Operativo, Redes y Sistemas Web a la Medida',
    metaDesc: 'Desarrollo de software a la medida en Venezuela y Latinoamérica: plataformas operativas, auditoría de redes en Rust y sistemas web con TypeScript, Astro y Supabase.',
    nav: { systems: 'Sistemas', capabilities: 'Capacidades', method: 'Método', contact: 'Contacto', light: 'Modo Claro', dark: 'Modo Oscuro' },
    hero: {
      eyebrow: 'GUERRERO · DELGADO · ZAPATA',
      h1: 'Software operativo, auditoría de red y sistemas web a la medida.',
      lead: 'Diseñamos y programamos plataformas con TypeScript, Rust, Astro y Supabase para empresas que necesitan control diario, velocidad y código propio.',
      ctaPrimary: 'Cotizar un proyecto',
      ctaSecondary: 'Explorar repositorios',
      meta1Title: '4 sistemas en producción',
      meta1Desc: 'Mon-red · GymApure · Cari Salty · Blog Andrea',
      meta2Title: 'Stack principal',
      meta2Desc: 'TypeScript · Rust · Astro · React · Supabase',
      stageLeft: 'GDZ · ARQUITECTURA DE SOFTWARE',
      stageRight: 'SISTEMAS A MEDIDA'
    },
    showcase: {
      label: 'Sistemas en producción',
      h2: 'Sistemas en producción y código abierto',
      desc: 'Inspecciona los repositorios reales, el stack utilizado y los despliegues activos desarrollados por GDZ.',
      desktop: 'Escritorio',
      mobile: 'Móvil',
      techSheet: 'Ficha técnica',
      catLabel: 'Categoría',
      focusLabel: 'Enfoque',
      quoteBtn: 'Cotizar sistema similar',
      prodBadge: 'PRODUCCIÓN REAL',
      zoomHint: 'Ampliar vista ↗',
      viewDesktop: 'Vista escritorio (1440×900)',
      viewMobile: 'Vista móvil (390×844)',
      close: 'Cerrar',
      openSite: 'Abrir sitio',
      modalDescTitle: 'Descripción técnica',
      modalStackTitle: 'Stack verificado',
      modalCatTitle: 'Clasificación',
      modalArchTitle: 'Puntos clave de arquitectura',
      modalRepoTitle: 'Repositorio de referencia',
      modalTechSuffix: ' — Ficha técnica'
    },
    capabilities: {
      label: 'Capacidades técnicas',
      h3Lead: 'Ingeniería de punta a punta',
      pLead: 'Construimos desde el agente local o base de datos relacional hasta la interfaz web final, eligiendo el lenguaje adecuado para cada carga de trabajo.',
      r1Title: 'Plataformas operativas y PWAs',
      r1Desc: 'Control de membresías, roles, MFA, cobros y colas en segundo plano con TypeScript y PostgreSQL.',
      r2Title: 'Auditoría de red y agentes locales',
      r2Desc: 'Agentes en Rust, instaladores Windows y portales de tickets conectados a alertas automáticas por WhatsApp.',
      r3Title: 'Comercio gastronómico y editorial',
      r3Desc: 'Menús con QR por mesa, tickets térmicos (58/80 mm) y blogs de fotografía de carga instantánea con Astro.'
    },
    method: {
      label: 'Método de trabajo',
      h2: 'Proceso de entrega semanal',
      desc: 'Tres etapas claras con entregas visibles cada semana para que nunca pierdas control sobre el avance.',
      f1Num: 'FASE 01', f1Title: 'Arquitectura y alcance', f1Desc: 'Definimos requerimientos, modelo de datos y entregables exactos antes de escribir la primera línea de código.',
      f2Num: 'FASE 02', f2Title: 'Desarrollo por módulos', f2Desc: 'Construcción iterativa con acceso a ambiente de pruebas para validar cada pantalla y flujo con tu equipo.',
      f3Num: 'FASE 03', f3Title: 'Despliegue y soporte', f3Desc: 'Puesta en marcha en servidor, respaldos automatizados, capacitación práctica y soporte post-lanzamiento.',
      teamLabel: 'Socios · Guerrero, Delgado y Zapata',
      zapataRole: 'CEO · ADMINISTRACIÓN Y FINANZAS',
      zapataDesc: 'Dirección ejecutiva, gestión financiera y administración operativa de cada proyecto para asegurar cumplimiento y viabilidad.',
      guerreroRole: 'ESTRATEGIA COMERCIAL Y MARKETING',
      guerreroDesc: 'Publicidad, expansión a nuevos mercados, prospección y cierre de alianzas comerciales con clientes potenciales.',
      delgadoRole: 'ARQUITECTURA Y DESARROLLO',
      delgadoDesc: 'Análisis técnico, diseño de sistema y programación a la medida para transformar la idea del cliente en software funcional.'
    },
    contact: {
      label: 'Contacto directo',
      h2: 'Prepara tu solicitud de proyecto',
      desc: 'Completa los campos para armar un resumen estructurado y enviarlo directo al equipo de GDZ por WhatsApp o correo.',
      nameLabel: 'Nombre o empresa',
      namePh: 'Ej. Andrés / GymApure',
      typeLabel: 'Tipo de sistema',
      types: [
        'Sistema de gestión a medida',
        'Sitio web o catálogo comercial',
        'Monitoreo de red / API / Automatización',
        'Plataforma editorial / Portafolio'
      ],
      timeLabel: 'Plazo estimado',
      times: [
        'Inmediato (2–4 semanas)',
        'Planificado (1–2 meses)',
        'Exploración / Consultoría inicial'
      ],
      stageLabel: 'Etapa del proyecto',
      stages: [
        'MVP / Proyecto nuevo desde cero',
        'Operación activa / Sistematización',
        'Migración o mejora de sistema actual'
      ],
      notesLabel: 'Qué problema quieres resolver',
      notesPh: 'Describe brevemente los módulos o procesos que necesitas...',
      sumTitle: 'Resumen de solicitud',
      sumFree: 'Evaluación sin costo',
      sumName: 'Solicitante',
      sumType: 'Tipo',
      sumStage: 'Etapa',
      sumTime: 'Plazo',
      btnWa: 'Enviar por WhatsApp',
      btnMail: 'Enviar por correo',
      btnCopy: 'Copiar texto',
      btnCopied: 'Mensaje copiado',
      sla: '+58 424-3312500 · gdzsoftwarecreation@gmail.com · Respuesta < 24 h',
      toastCopied: 'Resumen copiado al portapapeles',
      toastFallback: 'Selecciona el texto manualmente',
      defaultName: 'Por definir',
      defaultNotes: 'Quisiera conversar sobre requerimientos y alcance.',
      msgGreeting: 'Hola equipo de GDZ Software Creation,',
      msgName: 'Nombre / Empresa',
      msgType: 'Tipo de sistema',
      msgStage: 'Etapa',
      msgTime: 'Plazo estimado',
      msgDetail: 'Detalle',
      mailSubj: 'Solicitud de proyecto GDZ — '
    },
    footer: {
      desc: 'Ingeniería de software a la medida por Guerrero, Delgado y Zapata. Sistemas web, monitoreo de redes y plataformas operativas.',
      colNav: 'Navegación y código',
      navSys: 'Sistemas en producción',
      navCap: 'Capacidades técnicas',
      navQuote: 'Cotizar proyecto',
      colLegal: 'Legal y privacidad',
      sec: 'Política de Seguridad',
      priv: 'Privacidad',
      cookies: 'Política de Cookies',
      terms: 'Términos de Uso',
      prefs: 'Preferencias locales',
      top: 'Arriba',
      understood: 'Entendido',
      saveSel: 'Guardar selección',
      acceptAll: 'Aceptar todas',
      prefsSaved: 'Preferencias de cookies guardadas',
      allAccepted: 'Todas las cookies aceptadas'
    },
    projects: {
      monred: {
        desc: 'Auditor de redes empresariales con agente nativo en Rust, backend/frontend en TypeScript e integración directa con WhatsApp para alertas y tickets.',
        cat: 'Auditoría de Redes',
        focus: 'Agente Rust + Portal de Tickets',
        liveLabel: 'Ver repositorio',
        uiHeader: 'MON-RED · AUDITORÍA DE REDES',
        alt: 'Captura real de Mon-red (Auditor de redes empresariales)',
        details: [
          'Agente de monitoreo escrito en Rust para bajo consumo en equipos Windows/servidor.',
          'Módulo de integración whatsapp-webjs para emitir alertas y gestionar tickets públicos.',
          'Compilación automatizada con scripts PowerShell e instalador Inno Setup.'
        ]
      },
      gymapure: {
        desc: 'Plataforma operativa v2.5.1 para gestión integral de gimnasios: membresías, cobros de entrenamiento personalizado y nutrición, MFA y workers.',
        cat: 'Gestión Comercial (PWA)',
        focus: '347 commits · 286 deploys',
        liveLabel: 'Abrir demo en vivo',
        uiHeader: 'GYMAPURE v2.5.1 · PANEL EN PRODUCCIÓN',
        alt: 'Captura real del panel administrativo de GymApure',
        details: [
          'Más de 347 commits en producción con pipeline CI, gitleaks y pruebas automatizadas.',
          'Control de acceso con MFA, políticas DSR de privacidad y blindaje en consultas Supabase.',
          'Instalable como PWA para recepción y seguimiento de clientes.'
        ]
      },
      carisalty: {
        desc: 'Sistema gastronómico en Astro + React + Supabase con menú digital, QR por mesa, módulo de salón para meseros, delivery y ticket térmico 58/80mm.',
        cat: 'Gastronomía y POS Web',
        focus: '70 deploys en Vercel',
        liveLabel: 'Abrir sitio en vivo',
        uiHeader: 'CARI SALTY FOOD · SITIO EN PRODUCCIÓN',
        alt: 'Captura real de Cari Salty Food en producción',
        details: [
          'Alineado a la identidad gráfica del restaurante con pruebas E2E en producción.',
          'Soporta pedidos en mesa vía QR (/salon), recepción y despacho por delivery.',
          'Impresión directa de comandas en formato térmico venezolano de 58 mm y 80 mm.'
        ]
      },
      blogandrea: {
        desc: 'Blog de fotografía y narrativa desplegado en Vercel con Astro y Supabase, optimización de medios y panel de administración móvil.',
        cat: 'Editorial y Fotografía',
        focus: 'Astro + Media Optimizada',
        liveLabel: 'Abrir sitio en vivo',
        uiHeader: 'BLOG ANDREA · SITIO EN PRODUCCIÓN',
        alt: 'Captura real de Blog Andrea en producción',
        details: [
          'Optimización previa de galerías fotográficas para carga rápida en redes móviles.',
          'Panel de administración adaptado para publicar desde teléfono.',
          'Arquitectura ligera sobre Astro + Supabase.'
        ]
      }
    }
  },
  en: {
    metaTitle: 'GDZ Software Creation — Operational Software, Networks & Custom Web Systems',
    metaDesc: 'Custom software engineering by Guerrero, Delgado & Zapata: operational platforms, Rust network auditing, and web systems built with TypeScript, Astro & Supabase.',
    nav: { systems: 'Systems', capabilities: 'Capabilities', method: 'Method', contact: 'Contact', light: 'Light Mode', dark: 'Dark Mode' },
    hero: {
      eyebrow: 'GUERRERO · DELGADO · ZAPATA',
      h1: 'Operational software, network auditing & custom web systems.',
      lead: 'We design and engineer platforms with TypeScript, Rust, Astro, and Supabase for businesses that need daily control, speed, and full code ownership.',
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Explore repositories',
      meta1Title: '4 systems in production',
      meta1Desc: 'Mon-red · GymApure · Cari Salty · Blog Andrea',
      meta2Title: 'Core stack',
      meta2Desc: 'TypeScript · Rust · Astro · React · Supabase',
      stageLeft: 'GDZ · SOFTWARE ARCHITECTURE',
      stageRight: 'CUSTOM ENGINEERING'
    },
    showcase: {
      label: 'Systems in production',
      h2: 'Production systems & open-source work',
      desc: 'Inspect real repositories, the underlying tech stack, and active deployments engineered by GDZ.',
      desktop: 'Desktop',
      mobile: 'Mobile',
      techSheet: 'Tech specs',
      catLabel: 'Category',
      focusLabel: 'Focus',
      quoteBtn: 'Quote similar system',
      prodBadge: 'LIVE PRODUCTION',
      zoomHint: 'Expand view ↗',
      viewDesktop: 'Desktop view (1440×900)',
      viewMobile: 'Mobile view (390×844)',
      close: 'Close',
      openSite: 'Open site',
      modalDescTitle: 'Technical overview',
      modalStackTitle: 'Verified stack',
      modalCatTitle: 'Classification',
      modalArchTitle: 'Key architecture highlights',
      modalRepoTitle: 'Reference repository',
      modalTechSuffix: ' — Tech specs'
    },
    capabilities: {
      label: 'Technical capabilities',
      h3Lead: 'End-to-end engineering',
      pLead: 'We build from the local agent or relational database up to the final web interface, choosing the right language for every workload.',
      r1Title: 'Operational platforms & PWAs',
      r1Desc: 'Membership control, roles, MFA, billing, and background queues built with TypeScript and PostgreSQL.',
      r2Title: 'Network auditing & local agents',
      r2Desc: 'Rust monitoring agents, Windows installers, and ticket portals wired to automated WhatsApp alerts.',
      r3Title: 'Food-tech & editorial commerce',
      r3Desc: 'Table QR menus, thermal receipt printing (58/80 mm), and instant-loading photography blogs with Astro.'
    },
    method: {
      label: 'Workflow',
      h2: 'Weekly delivery cadence',
      desc: 'Three clear stages with visible weekly milestones so you never lose control over progress.',
      f1Num: 'PHASE 01', f1Title: 'Architecture & scope', f1Desc: 'We define requirements, data models, and exact deliverables before writing the first line of code.',
      f2Num: 'PHASE 02', f2Title: 'Modular development', f2Desc: 'Iterative builds with staging access so your team validates every screen and workflow.',
      f3Num: 'PHASE 03', f3Title: 'Deployment & support', f3Desc: 'Production launch, automated backups, hands-on training, and post-launch support.',
      teamLabel: 'Partners · Guerrero, Delgado & Zapata',
      zapataRole: 'CEO · ADMINISTRATION & FINANCE',
      zapataDesc: 'Executive leadership, financial planning, and operational management to ensure delivery and business viability.',
      guerreroRole: 'COMMERCIAL STRATEGY & MARKETING',
      guerreroDesc: 'Advertising, market expansion, outreach, and closing commercial partnerships with prospective clients.',
      delgadoRole: 'ARCHITECTURE & SOFTWARE DEVELOPMENT',
      delgadoDesc: 'Technical analysis, system design, and custom programming to turn client ideas into working software.'
    },
    contact: {
      label: 'Direct contact',
      h2: 'Prepare your project inquiry',
      desc: 'Fill in the fields to assemble a structured brief and send it directly to the GDZ team via WhatsApp or email.',
      nameLabel: 'Name or company',
      namePh: 'e.g. Andrew / GymApure',
      typeLabel: 'System type',
      types: [
        'Custom management system',
        'Website or commercial catalog',
        'Network monitoring / API / Automation',
        'Editorial platform / Portfolio'
      ],
      timeLabel: 'Estimated timeline',
      times: [
        'Immediate (2–4 weeks)',
        'Planned (1–2 months)',
        'Discovery / Initial consulting'
      ],
      stageLabel: 'Project stage',
      stages: [
        'MVP / New project from scratch',
        'Active operation / Systematization',
        'Migration or upgrade of existing system'
      ],
      notesLabel: 'What problem do you want to solve',
      notesPh: 'Briefly describe the modules or workflows you need...',
      sumTitle: 'Request summary',
      sumFree: 'Free initial review',
      sumName: 'Requester',
      sumType: 'Type',
      sumStage: 'Stage',
      sumTime: 'Timeline',
      btnWa: 'Send via WhatsApp',
      btnMail: 'Send via email',
      btnCopy: 'Copy text',
      btnCopied: 'Copied',
      sla: '+58 424-3312500 · gdzsoftwarecreation@gmail.com · Response < 24 h',
      toastCopied: 'Summary copied to clipboard',
      toastFallback: 'Select the text manually',
      defaultName: 'To be defined',
      defaultNotes: 'I would like to discuss requirements and scope.',
      msgGreeting: 'Hello GDZ Software Creation team,',
      msgName: 'Name / Company',
      msgType: 'System type',
      msgStage: 'Stage',
      msgTime: 'Estimated timeline',
      msgDetail: 'Details',
      mailSubj: 'GDZ Project Inquiry — '
    },
    footer: {
      desc: 'Custom software engineering by Guerrero, Delgado & Zapata. Web systems, network monitoring, and operational platforms.',
      colNav: 'Navigation & code',
      navSys: 'Systems in production',
      navCap: 'Technical capabilities',
      navQuote: 'Request a quote',
      colLegal: 'Legal & privacy',
      sec: 'Security Policy',
      priv: 'Privacy',
      cookies: 'Cookie Policy',
      terms: 'Terms of Use',
      prefs: 'Local preferences',
      top: 'Top',
      understood: 'Got it',
      saveSel: 'Save selection',
      acceptAll: 'Accept all',
      prefsSaved: 'Cookie preferences saved',
      allAccepted: 'All cookies accepted'
    },
    projects: {
      monred: {
        desc: 'Enterprise network auditor with a native Rust agent, TypeScript backend/frontend, and direct WhatsApp integration for alerts and tickets.',
        cat: 'Network Auditing',
        focus: 'Rust Agent + Ticket Portal',
        liveLabel: 'View repository',
        uiHeader: 'MON-RED · NETWORK AUDITING',
        alt: 'Live screenshot of Mon-red (Enterprise Network Auditor)',
        details: [
          'Monitoring agent written in Rust for low-footprint operation on Windows/servers.',
          'whatsapp-webjs integration module for real-time alerts and public ticket tracking.',
          'Automated PowerShell build scripts and Inno Setup Windows installer.'
        ]
      },
      gymapure: {
        desc: 'Operational platform v2.5.1 for full gym management: memberships, PT & nutrition billing, MFA security, and background workers.',
        cat: 'Business Management (PWA)',
        focus: '347 commits · 286 deploys',
        liveLabel: 'Open live demo',
        uiHeader: 'GYMAPURE v2.5.1 · LIVE ADMIN PANEL',
        alt: 'Live screenshot of GymApure admin panel',
        details: [
          'Over 347 production commits with CI pipelines, gitleaks, and automated tests.',
          'MFA access control, DSR privacy policies, and hardened Supabase queries.',
          'Installable PWA for front-desk check-in and member tracking.'
        ]
      },
      carisalty: {
        desc: 'Food-service platform built with Astro + React + Supabase featuring digital menus, table QR ordering (/salon), delivery, and 58/80mm thermal tickets.',
        cat: 'Food-Tech & Web POS',
        focus: '70 Vercel deploys',
        liveLabel: 'Open live site',
        uiHeader: 'CARI SALTY FOOD · LIVE PRODUCTION',
        alt: 'Live screenshot of Cari Salty Food',
        details: [
          'Aligned to the restaurant brand with production E2E verification.',
          'Supports table QR ordering (/salon), front-desk intake, and delivery dispatch.',
          'Direct thermal receipt printing in 58 mm and 80 mm formats.'
        ]
      },
      blogandrea: {
        desc: 'Photography and storytelling blog deployed on Vercel with Astro & Supabase, media optimization pipeline, and mobile admin panel.',
        cat: 'Editorial & Photography',
        focus: 'Astro + Optimized Media',
        liveLabel: 'Open live site',
        uiHeader: 'BLOG ANDREA · LIVE PRODUCTION',
        alt: 'Live screenshot of Blog Andrea',
        details: [
          'Pre-optimized photography galleries for fast loading on mobile networks.',
          'Mobile-friendly admin interface for publishing on the go.',
          'Lightweight architecture powered by Astro + Supabase.'
        ]
      }
    }
  },
  pt: {
    metaTitle: 'GDZ Software Creation — Software Operacional, Redes e Sistemas Web sob Medida',
    metaDesc: 'Engenharia de software sob medida por Guerrero, Delgado e Zapata: plataformas operacionais, auditoria de rede em Rust e sistemas web com TypeScript, Astro e Supabase.',
    nav: { systems: 'Sistemas', capabilities: 'Capacidades', method: 'Método', contact: 'Contato', light: 'Modo Claro', dark: 'Modo Escuro' },
    hero: {
      eyebrow: 'GUERRERO · DELGADO · ZAPATA',
      h1: 'Software operacional, auditoria de rede e sistemas web sob medida.',
      lead: 'Projetamos e programamos plataformas com TypeScript, Rust, Astro e Supabase para empresas que precisam de controle diário, velocidade e código próprio.',
      ctaPrimary: 'Solicitar orçamento',
      ctaSecondary: 'Explorar repositórios',
      meta1Title: '4 sistemas em produção',
      meta1Desc: 'Mon-red · GymApure · Cari Salty · Blog Andrea',
      meta2Title: 'Stack principal',
      meta2Desc: 'TypeScript · Rust · Astro · React · Supabase',
      stageLeft: 'GDZ · ARQUITETURA DE SOFTWARE',
      stageRight: 'ENGENHARIA SOB MEDIDA'
    },
    showcase: {
      label: 'Sistemas em produção',
      h2: 'Sistemas em produção e código aberto',
      desc: 'Inspecione repositórios reais, a stack utilizada e as implantações ativas desenvolvidas pela GDZ.',
      desktop: 'Desktop',
      mobile: 'Celular',
      techSheet: 'Ficha técnica',
      catLabel: 'Categoria',
      focusLabel: 'Foco',
      quoteBtn: 'Orçar sistema similar',
      prodBadge: 'PRODUÇÃO REAL',
      zoomHint: 'Ampliar vista ↗',
      viewDesktop: 'Visão desktop (1440×900)',
      viewMobile: 'Visão celular (390×844)',
      close: 'Fechar',
      openSite: 'Abrir site',
      modalDescTitle: 'Descrição técnica',
      modalStackTitle: 'Stack verificada',
      modalCatTitle: 'Classificação',
      modalArchTitle: 'Pontos-chave da arquitetura',
      modalRepoTitle: 'Repositório de referência',
      modalTechSuffix: ' — Ficha técnica'
    },
    capabilities: {
      label: 'Capacidades técnicas',
      h3Lead: 'Engenharia de ponta a ponta',
      pLead: 'Construímos desde o agente local ou banco de dados relacional até a interface web final, escolhendo a linguagem certa para cada demanda.',
      r1Title: 'Plataformas operacionais e PWAs',
      r1Desc: 'Controle de assinaturas, perfis, MFA, cobranças e filas em segundo plano com TypeScript e PostgreSQL.',
      r2Title: 'Auditoria de rede e agentes locais',
      r2Desc: 'Agentes em Rust, instaladores Windows e portais de chamados integrados a alertas automáticos no WhatsApp.',
      r3Title: 'Gastronomia e comércio editorial',
      r3Desc: 'Cardápios com QR por mesa, cupons térmicos (58/80 mm) e blogs de fotografia ultrarrápidos com Astro.'
    },
    method: {
      label: 'Método de trabalho',
      h2: 'Entregas semanais contínuas',
      desc: 'Três etapas claras com entregas visíveis toda semana para você manter o controle total do avanço.',
      f1Num: 'FASE 01', f1Title: 'Arquitetura e escopo', f1Desc: 'Definimos requisitos, modelo de dados e entregas exatas antes de escrever a primeira linha de código.',
      f2Num: 'FASE 02', f2Title: 'Desenvolvimento modular', f2Desc: 'Construção iterativa com acesso ao ambiente de testes para validar cada tela com sua equipe.',
      f3Num: 'FASE 03', f3Title: 'Implantação e suporte', f3Desc: 'Publicação em servidor, backups automáticos, treinamento prático e suporte pós-lançamento.',
      teamLabel: 'Sócios · Guerrero, Delgado e Zapata',
      zapataRole: 'CEO · ADMINISTRAÇÃO E FINANÇAS',
      zapataDesc: 'Direção executiva, gestão financeira e administração operacional de cada projeto para garantir entrega e viabilidade.',
      guerreroRole: 'ESTRATÉGIA COMERCIAL E MARKETING',
      guerreroDesc: 'Publicidade, expansão para novos mercados, prospecção e fechamento de parcerias comerciais.',
      delgadoRole: 'ARQUITETURA E DESENVOLVIMENTO',
      delgadoDesc: 'Análise técnica, arquitetura de sistemas e programação sob medida para transformar ideias em software funcional.'
    },
    contact: {
      label: 'Contato direto',
      h2: 'Prepare sua solicitação de projeto',
      desc: 'Preencha os campos para montar um resumo estruturado e enviá-lo diretamente à equipe GDZ por WhatsApp ou e-mail.',
      nameLabel: 'Nome ou empresa',
      namePh: 'Ex. André / GymApure',
      typeLabel: 'Tipo de sistema',
      types: [
        'Sistema de gestão sob medida',
        'Site ou catálogo comercial',
        'Monitoramento de rede / API / Automação',
        'Plataforma editorial / Portfólio'
      ],
      timeLabel: 'Prazo estimado',
      times: [
        'Imediato (2–4 semanas)',
        'Planejado (1–2 meses)',
        'Exploração / Consultoria inicial'
      ],
      stageLabel: 'Etapa do projeto',
      stages: [
        'MVP / Projeto novo do zero',
        'Operação ativa / Sistematização',
        'Migração ou melhoria de sistema atual'
      ],
      notesLabel: 'Qual problema você quer resolver',
      notesPh: 'Descreva brevemente os módulos ou processos necessários...',
      sumTitle: 'Resumo da solicitação',
      sumFree: 'Avaliação gratuita',
      sumName: 'Solicitante',
      sumType: 'Tipo',
      sumStage: 'Etapa',
      sumTime: 'Prazo',
      btnWa: 'Enviar por WhatsApp',
      btnMail: 'Enviar por e-mail',
      btnCopy: 'Copiar texto',
      btnCopied: 'Copiado',
      sla: '+58 424-3312500 · gdzsoftwarecreation@gmail.com · Resposta < 24 h',
      toastCopied: 'Resumo copiado para a área de transferência',
      toastFallback: 'Selecione o texto manualmente',
      defaultName: 'A definir',
      defaultNotes: 'Gostaria de conversar sobre requisitos e escopo.',
      msgGreeting: 'Olá equipe da GDZ Software Creation,',
      msgName: 'Nome / Empresa',
      msgType: 'Tipo de sistema',
      msgStage: 'Etapa',
      msgTime: 'Prazo estimado',
      msgDetail: 'Detalhes',
      mailSubj: 'Solicitação de projeto GDZ — '
    },
    footer: {
      desc: 'Engenharia de software sob medida por Guerrero, Delgado e Zapata. Sistemas web, monitoramento de redes e plataformas operacionais.',
      colNav: 'Navegação e código',
      navSys: 'Sistemas em produção',
      navCap: 'Capacidades técnicas',
      navQuote: 'Solicitar orçamento',
      colLegal: 'Legal e privacidade',
      sec: 'Política de Segurança',
      priv: 'Privacidade',
      cookies: 'Política de Cookies',
      terms: 'Termos de Uso',
      prefs: 'Preferências locais',
      top: 'Topo',
      understood: 'Entendido',
      saveSel: 'Salvar seleção',
      acceptAll: 'Aceitar todos',
      prefsSaved: 'Preferências de cookies salvas',
      allAccepted: 'Todos os cookies aceitos'
    },
    projects: {
      monred: {
        desc: 'Auditor de redes corporativas com agente nativo em Rust, backend/frontend em TypeScript e integração direta ao WhatsApp para alertas e chamados.',
        cat: 'Auditoria de Redes',
        focus: 'Agente Rust + Portal de Chamados',
        liveLabel: 'Ver repositório',
        uiHeader: 'MON-RED · AUDITORIA DE REDES',
        alt: 'Captura real do Mon-red (Auditor de redes corporativas)',
        details: [
          'Agente de monitoramento em Rust para baixo consumo em servidores e estações Windows.',
          'Módulo whatsapp-webjs para alertas automáticos e portal público de chamados.',
          'Scripts automatizados em PowerShell e instalador Inno Setup.'
        ]
      },
      gymapure: {
        desc: 'Plataforma operacional v2.5.1 para gestão completa de academias: matrículas, cobranças de personal e nutrição, MFA e workers.',
        cat: 'Gestão Comercial (PWA)',
        focus: '347 commits · 286 deploys',
        liveLabel: 'Abrir demo ao vivo',
        uiHeader: 'GYMAPURE v2.5.1 · PAINEL EM PRODUÇÃO',
        alt: 'Captura real do painel administrativo do GymApure',
        details: [
          'Mais de 347 commits em produção com CI, gitleaks e testes automatizados.',
          'Controle de acesso com MFA, políticas de privacidade DSR e consultas blindadas no Supabase.',
          'Instalável como PWA para recepção e acompanhamento de alunos.'
        ]
      },
      carisalty: {
        desc: 'Sistema gastronômico em Astro + React + Supabase com cardápio digital, QR por mesa (/salon), delivery e cupom térmico 58/80mm.',
        cat: 'Gastronomia e PDV Web',
        focus: '70 deploys na Vercel',
        liveLabel: 'Abrir site ao vivo',
        uiHeader: 'CARI SALTY FOOD · EM PRODUÇÃO',
        alt: 'Captura real do Cari Salty Food em produção',
        details: [
          'Alinhado à identidade visual do restaurante com testes E2E em produção.',
          'Suporta pedidos na mesa via QR (/salon), balcão e despacho por delivery.',
          'Impressão direta de comandas em formato térmico de 58 mm e 80 mm.'
        ]
      },
      blogandrea: {
        desc: 'Blog de fotografia e narrativa publicado na Vercel com Astro e Supabase, otimização de mídia e painel administrativo móvel.',
        cat: 'Editorial e Fotografia',
        focus: 'Astro + Mídia Otimizada',
        liveLabel: 'Abrir site ao vivo',
        uiHeader: 'BLOG ANDREA · EM PRODUÇÃO',
        alt: 'Captura real do Blog Andrea em produção',
        details: [
          'Otimização prévia de galerias fotográficas para carregamento rápido em redes móveis.',
          'Painel administrativo adaptado para publicar direto do celular.',
          'Arquitetura leve sobre Astro + Supabase.'
        ]
      }
    }
  },
  de: {
    metaTitle: 'GDZ Software Creation — Operative Software, Netzwerke & Maßgeschneiderte Websysteme',
    metaDesc: 'Maßgeschneiderte Softwareentwicklung von Guerrero, Delgado & Zapata: operative Plattformen, Rust-Netzwerkaudits und Websysteme mit TypeScript, Astro & Supabase.',
    nav: { systems: 'Systeme', capabilities: 'Kompetenzen', method: 'Methode', contact: 'Kontakt', light: 'Heller Modus', dark: 'Dunkler Modus' },
    hero: {
      eyebrow: 'GUERRERO · DELGADO · ZAPATA',
      h1: 'Operative Software, Netzwerkaudits und maßgeschneiderte Websysteme.',
      lead: 'Wir entwickeln Plattformen mit TypeScript, Rust, Astro und Supabase für Unternehmen, die tägliche Kontrolle, Geschwindigkeit und eigenen Quellcode brauchen.',
      ctaPrimary: 'Projekt anfragen',
      ctaSecondary: 'Repositories ansehen',
      meta1Title: '4 Systeme in Produktion',
      meta1Desc: 'Mon-red · GymApure · Cari Salty · Blog Andrea',
      meta2Title: 'Haupt-Stack',
      meta2Desc: 'TypeScript · Rust · Astro · React · Supabase',
      stageLeft: 'GDZ · SOFTWAREARCHITEKTUR',
      stageRight: 'MASSANFERTIGUNG'
    },
    showcase: {
      label: 'Systeme in Produktion',
      h2: 'Produktivsysteme & Open Source',
      desc: 'Prüfen Sie echte Repositories, den verwendeten Tech-Stack und aktive Deployments von GDZ.',
      desktop: 'Desktop',
      mobile: 'Mobil',
      techSheet: 'Datenblatt',
      catLabel: 'Kategorie',
      focusLabel: 'Fokus',
      quoteBtn: 'Ähnliches System anfragen',
      prodBadge: 'LIVE-PRODUKTION',
      zoomHint: 'Ansicht vergrößern ↗',
      viewDesktop: 'Desktop-Ansicht (1440×900)',
      viewMobile: 'Mobil-Ansicht (390×844)',
      close: 'Schließen',
      openSite: 'Website öffnen',
      modalDescTitle: 'Technische Beschreibung',
      modalStackTitle: 'Verifizierter Stack',
      modalCatTitle: 'Klassifizierung',
      modalArchTitle: 'Architektur-Highlights',
      modalRepoTitle: 'Referenz-Repository',
      modalTechSuffix: ' — Datenblatt'
    },
    capabilities: {
      label: 'Technische Kompetenzen',
      h3Lead: 'End-to-End-Engineering',
      pLead: 'Wir entwickeln vom lokalen Agenten und der relationalen Datenbank bis zur finalen Weboberfläche in der jeweils optimalen Sprache.',
      r1Title: 'Operative Plattformen & PWAs',
      r1Desc: 'Mitgliederverwaltung, Rollen, MFA, Abrechnung und Hintergrundprozesse mit TypeScript und PostgreSQL.',
      r2Title: 'Netzwerkaudits & lokale Agenten',
      r2Desc: 'Rust-Monitoring-Agenten, Windows-Installer und Ticketportale mit automatischen WhatsApp-Benachrichtigungen.',
      r3Title: 'Gastronomie & Editorial-Systeme',
      r3Desc: 'Tisch-QR-Menüs, Thermobondruck (58/80 mm) und blitzschnelle Fotoblogs mit Astro.'
    },
    method: {
      label: 'Arbeitsweise',
      h2: 'Wöchentliche Lieferungen',
      desc: 'Drei klare Phasen mit wöchentlich sichtbaren Ergebnissen, damit Sie jederzeit die volle Kontrolle behalten.',
      f1Num: 'PHASE 01', f1Title: 'Architektur & Umfang', f1Desc: 'Wir definieren Anforderungen, Datenmodell und exakte Lieferobjekte vor der ersten Codezeile.',
      f2Num: 'PHASE 02', f2Title: 'Modulare Entwicklung', f2Desc: 'Iterative Umsetzung mit Testzugang, damit Ihr Team jede Ansicht und jeden Ablauf prüft.',
      f3Num: 'PHASE 03', f3Title: 'Deployment & Support', f3Desc: 'Server-Inbetriebnahme, automatische Backups, Einweisung und Support nach dem Launch.',
      teamLabel: 'Partner · Guerrero, Delgado & Zapata',
      zapataRole: 'CEO · VERWALTUNG & FINANZEN',
      zapataDesc: 'Geschäftsführung, Finanzplanung und operative Steuerung jedes Projekts für Termintreue und Wirtschaftlichkeit.',
      guerreroRole: 'VERTRIEBSSTRATEGIE & MARKETING',
      guerreroDesc: 'Marketing, Erschließung neuer Märkte, Akquise und Abschluss von Partnerschaften mit potenziellen Kunden.',
      delgadoRole: 'ARCHITEKTUR & ENTWICKLUNG',
      delgadoDesc: 'Technische Analyse, Systemdesign und individuelle Programmierung zur Umsetzung Ihrer Idee in funktionale Software.'
    },
    contact: {
      label: 'Direktkontakt',
      h2: 'Projektanfrage vorbereiten',
      desc: 'Füllen Sie die Felder aus, um eine strukturierte Anfrage direkt per WhatsApp oder E-Mail an das GDZ-Team zu senden.',
      nameLabel: 'Name oder Unternehmen',
      namePh: 'z. B. Lukas / GymApure',
      typeLabel: 'Systemtyp',
      types: [
        'Maßgeschneidertes Verwaltungssystem',
        'Website oder Produktkatalog',
        'Netzwerkmonitoring / API / Automatisierung',
        'Redaktionsplattform / Portfolio'
      ],
      timeLabel: 'Geschätzter Zeitrahmen',
      times: [
        'Sofort (2–4 Wochen)',
        'Geplant (1–2 Monate)',
        'Analyse / Erstberatung'
      ],
      stageLabel: 'Projektphase',
      stages: [
        'MVP / Neues Projekt von Grund auf',
        'Aktiver Betrieb / Systematisierung',
        'Migration oder Optimierung eines Systems'
      ],
      notesLabel: 'Welches Problem möchten Sie lösen',
      notesPh: 'Beschreiben Sie kurz die benötigten Module oder Abläufe...',
      sumTitle: 'Anfrage-Zusammenfassung',
      sumFree: 'Kostenlose Erstprüfung',
      sumName: 'Anfragender',
      sumType: 'Typ',
      sumStage: 'Phase',
      sumTime: 'Zeitrahmen',
      btnWa: 'Per WhatsApp senden',
      btnMail: 'Per E-Mail senden',
      btnCopy: 'Text kopieren',
      btnCopied: 'Kopiert',
      sla: '+58 424-3312500 · gdzsoftwarecreation@gmail.com · Antwort < 24 Std.',
      toastCopied: 'Zusammenfassung in die Zwischenablage kopiert',
      toastFallback: 'Text manuell markieren',
      defaultName: 'Noch offen',
      defaultNotes: 'Ich möchte Anforderungen und Projektumfang besprechen.',
      msgGreeting: 'Hallo GDZ Software Creation Team,',
      msgName: 'Name / Unternehmen',
      msgType: 'Systemtyp',
      msgStage: 'Phase',
      msgTime: 'Zeitrahmen',
      msgDetail: 'Details',
      mailSubj: 'GDZ Projektanfrage — '
    },
    footer: {
      desc: 'Maßgeschneiderte Softwareentwicklung von Guerrero, Delgado & Zapata. Websysteme, Netzwerkmonitoring und operative Plattformen.',
      colNav: 'Navigation & Code',
      navSys: 'Systeme in Produktion',
      navCap: 'Technische Kompetenzen',
      navQuote: 'Projekt anfragen',
      colLegal: 'Rechtliches & Datenschutz',
      sec: 'Sicherheitsrichtlinie',
      priv: 'Datenschutz',
      cookies: 'Cookie-Richtlinie',
      terms: 'Nutzungsbedingungen',
      prefs: 'Lokale Einstellungen',
      top: 'Nach oben',
      understood: 'Verstanden',
      saveSel: 'Auswahl speichern',
      acceptAll: 'Alle akzeptieren',
      prefsSaved: 'Cookie-Einstellungen gespeichert',
      allAccepted: 'Alle Cookies akzeptiert'
    },
    projects: {
      monred: {
        desc: 'Unternehmens-Netzwerkauditor mit nativem Rust-Agenten, TypeScript-Backend/Frontend und direkter WhatsApp-Integration für Alarme und Tickets.',
        cat: 'Netzwerkaudit',
        focus: 'Rust-Agent + Ticketportal',
        liveLabel: 'Repository ansehen',
        uiHeader: 'MON-RED · NETZWERKAUDIT',
        alt: 'Live-Screenshot von Mon-red',
        details: [
          'Monitoring-Agent in Rust für minimalen Ressourcenverbrauch auf Windows/Servern.',
          'whatsapp-webjs-Modul für automatische Warnungen und öffentliches Ticketportal.',
          'Automatisierte PowerShell-Builds und Inno-Setup-Installer.'
        ]
      },
      gymapure: {
        desc: 'Betriebsplattform v2.5.1 für Fitnessstudios: Mitgliedschaften, Personal-Training- & Ernährungsabrechnung, MFA und Background-Worker.',
        cat: 'Unternehmenssoftware (PWA)',
        focus: '347 Commits · 286 Deploys',
        liveLabel: 'Live-Demo öffnen',
        uiHeader: 'GYMAPURE v2.5.1 · LIVE-ADMIN-PANEL',
        alt: 'Live-Screenshot des GymApure-Adminpanels',
        details: [
          'Über 347 Produktiv-Commits mit CI-Pipeline, Gitleaks und automatisierten Tests.',
          'MFA-Zugriffskontrolle, DSR-Datenschutz und gehärtete Supabase-Abfragen.',
          'Als PWA installierbar für Empfang und Mitgliederverwaltung.'
        ]
      },
      carisalty: {
        desc: 'Gastronomiesystem auf Astro + React + Supabase mit digitaler Speisekarte, Tisch-QR (/salon), Lieferdienst und 58/80mm-Thermobon.',
        cat: 'Gastronomie & Web-POS',
        focus: '70 Vercel-Deploys',
        liveLabel: 'Live-Website öffnen',
        uiHeader: 'CARI SALTY FOOD · PRODUKTION',
        alt: 'Live-Screenshot von Cari Salty Food',
        details: [
          'Auf das Markenbild abgestimmt mit verifizierten E2E-Tests in Produktion.',
          'Unterstützt Tischbestellung per QR (/salon), Theke und Lieferservice.',
          'Direkter Thermodruck im 58-mm- und 80-mm-Format.'
        ]
      },
      blogandrea: {
        desc: 'Fotografie- und Storytelling-Blog auf Vercel mit Astro & Supabase, Medienoptimierung und mobilem Admin-Bereich.',
        cat: 'Editorial & Fotografie',
        focus: 'Astro + Optimierte Medien',
        liveLabel: 'Live-Website öffnen',
        uiHeader: 'BLOG ANDREA · PRODUKTION',
        alt: 'Live-Screenshot von Blog Andrea',
        details: [
          'Voroptimierte Fotogalerien für schnelles Laden in Mobilfunknetzen.',
          'Mobilfreundliches Admin-Panel für Beiträge unterwegs.',
          'Schlanke Architektur mit Astro + Supabase.'
        ]
      }
    }
  },
  it: {
    metaTitle: 'GDZ Software Creation — Software Operativo, Reti e Sistemi Web su Misura',
    metaDesc: 'Ingegneria del software su misura di Guerrero, Delgado e Zapata: piattaforme operative, audit di rete in Rust e sistemi web con TypeScript, Astro e Supabase.',
    nav: { systems: 'Sistemi', capabilities: 'Capacità', method: 'Metodo', contact: 'Contatto', light: 'Modalità Chiara', dark: 'Modalità Scura' },
    hero: {
      eyebrow: 'GUERRERO · DELGADO · ZAPATA',
      h1: 'Software operativo, audit di rete e sistemi web su misura.',
      lead: 'Progettiamo e sviluppiamo piattaforme con TypeScript, Rust, Astro e Supabase per aziende che cercano controllo quotidiano, velocità e codice proprietario.',
      ctaPrimary: 'Richiedi preventivo',
      ctaSecondary: 'Esplora repository',
      meta1Title: '4 sistemi in produzione',
      meta1Desc: 'Mon-red · GymApure · Cari Salty · Blog Andrea',
      meta2Title: 'Stack principale',
      meta2Desc: 'TypeScript · Rust · Astro · React · Supabase',
      stageLeft: 'GDZ · ARCHITETTURA SOFTWARE',
      stageRight: 'SISTEMI SU MISURA'
    },
    showcase: {
      label: 'Sistemi in produzione',
      h2: 'Sistemi in produzione e open source',
      desc: 'Esplora i repository reali, lo stack tecnologico utilizzato e i deploy attivi realizzati da GDZ.',
      desktop: 'Desktop',
      mobile: 'Mobile',
      techSheet: 'Scheda tecnica',
      catLabel: 'Categoria',
      focusLabel: 'Focus',
      quoteBtn: 'Preventivo sistema simile',
      prodBadge: 'PRODUZIONE REALE',
      zoomHint: 'Ingrandisci vista ↗',
      viewDesktop: 'Vista desktop (1440×900)',
      viewMobile: 'Vista mobile (390×844)',
      close: 'Chiudi',
      openSite: 'Apri sito',
      modalDescTitle: 'Descrizione tecnica',
      modalStackTitle: 'Stack verificato',
      modalCatTitle: 'Classificazione',
      modalArchTitle: 'Punti chiave dell’architettura',
      modalRepoTitle: 'Repository di riferimento',
      modalTechSuffix: ' — Scheda tecnica'
    },
    capabilities: {
      label: 'Capacità tecniche',
      h3Lead: 'Ingegneria end-to-end',
      pLead: 'Sviluppiamo dall’agente locale e dal database relazionale fino all’interfaccia web finale, scegliendo il linguaggio ideale per ogni carico di lavoro.',
      r1Title: 'Piattaforme operative e PWA',
      r1Desc: 'Gestione abbonamenti, ruoli, MFA, pagamenti e code in background con TypeScript e PostgreSQL.',
      r2Title: 'Audit di rete e agenti locali',
      r2Desc: 'Agenti in Rust, installer Windows e portali ticket collegati ad avvisi automatici su WhatsApp.',
      r3Title: 'Ristorazione ed editoria digitale',
      r3Desc: 'Menu con QR al tavolo, stampa termica (58/80 mm) e blog fotografici ad alta velocità con Astro.'
    },
    method: {
      label: 'Metodo di lavoro',
      h2: 'Consegne settimanali',
      desc: 'Tre fasi chiare con avanzamenti visibili ogni settimana per mantenere il pieno controllo sul progetto.',
      f1Num: 'FASE 01', f1Title: 'Architettura e ambito', f1Desc: 'Definiamo requisiti, modello dati e deliverable esatti prima di scrivere la prima riga di codice.',
      f2Num: 'FASE 02', f2Title: 'Sviluppo modulare', f2Desc: 'Costruzione iterativa con accesso all’ambiente di test per validare ogni schermata con il tuo team.',
      f3Num: 'FASE 03', f3Title: 'Rilascio e supporto', f3Desc: 'Messa in produzione su server, backup automatici, formazione pratica e supporto post-lancio.',
      teamLabel: 'Soci · Guerrero, Delgado e Zapata',
      zapataRole: 'CEO · AMMINISTRAZIONE E FINANZA',
      zapataDesc: 'Direzione esecutiva, gestione finanziaria e amministrazione operativa per garantire puntualità e sostenibilità.',
      guerreroRole: 'STRATEGIA COMMERCIALE E MARKETING',
      guerreroDesc: 'Pubblicità, espansione in nuovi mercati, ricerca clienti e chiusura di accordi commerciali.',
      delgadoRole: 'ARCHITETTURA E SVILUPPO',
      delgadoDesc: 'Analisi tecnica, progettazione di sistema e programmazione su misura per trasformare l’idea in software reale.'
    },
    contact: {
      label: 'Contatto diretto',
      h2: 'Prepara la tua richiesta',
      desc: 'Compila i campi per generare un riepilogo strutturato e inviarlo direttamente al team GDZ su WhatsApp o email.',
      nameLabel: 'Nome o azienda',
      namePh: 'Es. Marco / GymApure',
      typeLabel: 'Tipo di sistema',
      types: [
        'Sistema gestionale su misura',
        'Sito web o catalogo commerciale',
        'Monitoraggio rete / API / Automazione',
        'Piattaforma editoriale / Portfolio'
      ],
      timeLabel: 'Tempistica stimata',
      times: [
        'Immediato (2–4 settimane)',
        'Pianificato (1–2 mesi)',
        'Analisi / Consulenza iniziale'
      ],
      stageLabel: 'Fase del progetto',
      stages: [
        'MVP / Nuovo progetto da zero',
        'Operatività attiva / Sistematizzazione',
        'Migrazione o miglioramento sistema attuale'
      ],
      notesLabel: 'Quale problema vuoi risolvere',
      notesPh: 'Descrivi brevemente i moduli o i flussi di cui hai bisogno...',
      sumTitle: 'Riepilogo richiesta',
      sumFree: 'Valutazione gratuita',
      sumName: 'Richiedente',
      sumType: 'Tipo',
      sumStage: 'Fase',
      sumTime: 'Tempistica',
      btnWa: 'Invia su WhatsApp',
      btnMail: 'Invia via email',
      btnCopy: 'Copia testo',
      btnCopied: 'Copiato',
      sla: '+58 424-3312500 · gdzsoftwarecreation@gmail.com · Risposta < 24 h',
      toastCopied: 'Riepilogo copiato negli appunti',
      toastFallback: 'Seleziona il testo manualmente',
      defaultName: 'Da definire',
      defaultNotes: 'Vorrei discutere requisiti e ambito del progetto.',
      msgGreeting: 'Ciao team GDZ Software Creation,',
      msgName: 'Nome / Azienda',
      msgType: 'Tipo di sistema',
      msgStage: 'Fase',
      msgTime: 'Tempistica stimata',
      msgDetail: 'Dettagli',
      mailSubj: 'Richiesta progetto GDZ — '
    },
    footer: {
      desc: 'Ingegneria del software su misura di Guerrero, Delgado e Zapata. Sistemi web, monitoraggio reti e piattaforme operative.',
      colNav: 'Navigazione e codice',
      navSys: 'Sistemi in produzione',
      navCap: 'Capacità tecniche',
      navQuote: 'Richiedi preventivo',
      colLegal: 'Legale e privacy',
      sec: 'Politica di Sicurezza',
      priv: 'Privacy',
      cookies: 'Politica sui Cookie',
      terms: 'Termini d’Uso',
      prefs: 'Preferenze locali',
      top: 'Su',
      understood: 'Capito',
      saveSel: 'Salva selezione',
      acceptAll: 'Accetta tutti',
      prefsSaved: 'Preferenze cookie salvate',
      allAccepted: 'Tutti i cookie accettati'
    },
    projects: {
      monred: {
        desc: 'Auditor di reti aziendali con agente nativo in Rust, backend/frontend in TypeScript e integrazione diretta con WhatsApp per avvisi e ticket.',
        cat: 'Audit di Rete',
        focus: 'Agente Rust + Portale Ticket',
        liveLabel: 'Vedi repository',
        uiHeader: 'MON-RED · AUDIT DI RETE',
        alt: 'Screenshot reale di Mon-red',
        details: [
          'Agente di monitoraggio scritto in Rust per un consumo minimo su Windows/server.',
          'Modulo whatsapp-webjs per avvisi automatici e portale ticket pubblico.',
          'Script PowerShell automatizzati e installer Inno Setup.'
        ]
      },
      gymapure: {
        desc: 'Piattaforma operativa v2.5.1 per la gestione completa di palestre: abbonamenti, pagamenti PT e nutrizione, sicurezza MFA e worker.',
        cat: 'Gestione Commerciale (PWA)',
        focus: '347 commit · 286 deploy',
        liveLabel: 'Apri demo live',
        uiHeader: 'GYMAPURE v2.5.1 · PANNELLO LIVE',
        alt: 'Screenshot reale del pannello GymApure',
        details: [
          'Oltre 347 commit in produzione con pipeline CI, gitleaks e test automatici.',
          'Controllo accessi MFA, policy privacy DSR e query protette su Supabase.',
          'Installabile come PWA per reception e monitoraggio clienti.'
        ]
      },
      carisalty: {
        desc: 'Sistema per ristorazione in Astro + React + Supabase con menu digitale, QR al tavolo (/salon), delivery e scontrino termico 58/80mm.',
        cat: 'Ristorazione & POS Web',
        focus: '70 deploy su Vercel',
        liveLabel: 'Apri sito live',
        uiHeader: 'CARI SALTY FOOD · PRODUZIONE',
        alt: 'Screenshot reale di Cari Salty Food',
        details: [
          'Allineato all’identità del locale con test E2E verificati in produzione.',
          'Supporta ordini al tavolo via QR (/salon), cassa e consegne a domicilio.',
          'Stampa diretta delle comande in formato termico 58 mm e 80 mm.'
        ]
      },
      blogandrea: {
        desc: 'Blog di fotografia e narrativa su Vercel con Astro e Supabase, ottimizzazione media e pannello di amministrazione mobile.',
        cat: 'Editoria e Fotografia',
        focus: 'Astro + Media Ottimizzati',
        liveLabel: 'Apri sito live',
        uiHeader: 'BLOG ANDREA · PRODUZIONE',
        alt: 'Screenshot reale di Blog Andrea',
        details: [
          'Gallerie fotografiche pre-ottimizzate per caricamento rapido su rete mobile.',
          'Pannello admin adattato per pubblicare comodamente da smartphone.',
          'Architettura leggera basata su Astro + Supabase.'
        ]
      }
    }
  }
};
