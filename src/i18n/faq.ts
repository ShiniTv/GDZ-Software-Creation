import type { Lang } from './translations';

export const SITE_LANGS: Lang[] = ['es', 'en', 'pt', 'de', 'it'];

export const LANG_PATHS: Record<Lang, string> = {
  es: '/',
  en: '/en/',
  pt: '/pt/',
  de: '/de/',
  it: '/it/'
};

export const OG_LOCALES: Record<Lang, string> = {
  es: 'es_VE',
  en: 'en_US',
  pt: 'pt_BR',
  de: 'de_DE',
  it: 'it_IT'
};

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqBundle {
  navLabel: string;
  sectionLabel: string;
  title: string;
  lead: string;
  ctaLabel: string;
  items: FaqItem[];
}

export const FAQ_CONTENT: Record<Lang, FaqBundle> = {
  es: {
    navLabel: 'FAQ',
    sectionLabel: 'Preguntas frecuentes',
    title: 'Dudas clave antes de iniciar.',
    lead: 'Respuestas directas sobre plazos, código propio, soporte y forma de trabajo.',
    ctaLabel: 'Consultar mi caso por WhatsApp',
    items: [
      {
        q: '¿Cuánto tarda desarrollar un sistema a la medida?',
        a: 'Un sitio web o landing optimizada suele tomar entre 2 y 3 semanas. Un sistema operativo con panel administrativo, base de datos y roles de usuario (como GymApure o Cari Salty Food) suele entregarse en fases entre 4 y 10 semanas según el alcance.'
      },
      {
        q: '¿Cómo se define el presupuesto y la forma de pago?',
        a: 'Cotizamos por alcance y entregables concretos antes de escribir código. Trabajamos por hitos verificables (anticipo inicial, avance funcional en entorno de pruebas y entrega final en producción).'
      },
      {
        q: '¿El código fuente y la base de datos quedan a mi nombre?',
        a: 'Sí. Entregamos repositorio, documentación operativa y accesos de despliegue (Vercel, Supabase u otro servidor acordado) para que no dependas de un único proveedor.'
      },
      {
        q: '¿Incluyen soporte y mejoras después del lanzamiento?',
        a: 'Sí. Cada proyecto incluye una ventana de estabilización posterior al despliegue y ofrecemos planes opcionales de mantenimiento, monitoreo y evolución continua según lo que necesite tu operación.'
      },
      {
        q: '¿Trabajan de forma remota con clientes fuera de Venezuela?',
        a: 'Sí. Operamos de forma remota con negocios en Latinoamérica, Estados Unidos y Europa. Atendemos en español, inglés, portugués, alemán e italiano con seguimiento semanal por WhatsApp o videollamada.'
      }
    ]
  },
  en: {
    navLabel: 'FAQ',
    sectionLabel: 'Frequently asked questions',
    title: 'Key answers before we start.',
    lead: 'Direct answers on timelines, source code ownership, support, and how we work.',
    ctaLabel: 'Ask about my project on WhatsApp',
    items: [
      {
        q: 'How long does it take to build a custom system?',
        a: 'A high-speed website or landing page typically takes 2 to 3 weeks. An operational system with an admin panel, database, and user roles (such as GymApure or Cari Salty Food) is delivered in milestones over 4 to 10 weeks depending on scope.'
      },
      {
        q: 'How are pricing and payments structured?',
        a: 'We quote based on clear scope and deliverables before writing a single line of code. Payments follow verifiable milestones: kickoff deposit, functional staging review, and final production handoff.'
      },
      {
        q: 'Do we own the source code and database?',
        a: 'Yes. You receive the repository, operational documentation, and deployment access (Vercel, Supabase, or your chosen host) so you are never locked into a single vendor.'
      },
      {
        q: 'Do you provide support and updates after launch?',
        a: 'Yes. Every delivery includes a post-launch stabilization window, and we offer optional ongoing maintenance, monitoring, and feature iteration as your operation grows.'
      },
      {
        q: 'Do you work remotely with international clients?',
        a: 'Yes. We collaborate remotely with teams across Latin America, North America, and Europe, communicating in Spanish, English, Portuguese, German, and Italian with weekly progress updates.'
      }
    ]
  },
  pt: {
    navLabel: 'FAQ',
    sectionLabel: 'Perguntas frequentes',
    title: 'Dúvidas principais antes de começar.',
    lead: 'Respostas diretas sobre prazos, código próprio, suporte e modelo de trabalho.',
    ctaLabel: 'Consultar meu caso no WhatsApp',
    items: [
      {
        q: 'Quanto tempo leva para desenvolver um sistema sob medida?',
        a: 'Um site ou landing page otimizada leva normalmente de 2 a 3 semanas. Um sistema operacional com painel administrativo, banco de dados e perfis de acesso (como GymApure ou Cari Salty Food) é entregue em etapas entre 4 e 10 semanas.'
      },
      {
        q: 'Como funciona o orçamento e o pagamento?',
        a: 'Orçamos por escopo e entregas concretas antes de iniciar o código. Trabalhamos por marcos verificáveis: entrada inicial, versão funcional em homologação e entrega final em produção.'
      },
      {
        q: 'O código-fonte e o banco de dados ficam no meu nome?',
        a: 'Sim. Entregamos repositório, documentação operacional e acessos de deploy (Vercel, Supabase ou servidor acordado) para garantir autonomia total.'
      },
      {
        q: 'Vocês oferecem suporte após o lançamento?',
        a: 'Sim. Cada projeto inclui um período de estabilização pós-publicação e oferecemos manutenção opcional, monitoramento e evolução contínua conforme a demanda do negócio.'
      },
      {
        q: 'Atendem clientes remotamente em outros países?',
        a: 'Sim. Trabalhamos remotamente com empresas na América Latina, Estados Unidos e Europa, com atendimento em espanhol, inglês, português, alemão e italiano.'
      }
    ]
  },
  de: {
    navLabel: 'FAQ',
    sectionLabel: 'Häufige Fragen',
    title: 'Wichtige Antworten vor dem Projektstart.',
    lead: 'Klare Angaben zu Zeitplänen, Quellcode-Eigentum, Support und Zusammenarbeit.',
    ctaLabel: 'Projekt per WhatsApp anfragen',
    items: [
      {
        q: 'Wie lange dauert die Entwicklung eines individuellen Systems?',
        a: 'Eine optimierte Website dauert in der Regel 2 bis 3 Wochen. Ein operatives System mit Admin-Panel, Datenbank und Benutzerrollen (wie GymApure oder Cari Salty Food) wird je nach Umfang in 4 bis 10 Wochen in Meilensteinen geliefert.'
      },
      {
        q: 'Wie werden Budget und Zahlungen geregelt?',
        a: 'Wir kalkulieren vor Entwicklungsbeginn nach klarem Leistungsumfang und konkreten Ergebnissen. Die Abrechnung erfolgt nach nachprüfbaren Meilensteinen: Startanzahlung, Testumgebung und finaler Produktivgang.'
      },
      {
        q: 'Gehören Quellcode und Datenbank vollständig uns?',
        a: 'Ja. Sie erhalten Repository, Dokumentation und Deployment-Zugänge (Vercel, Supabase oder eigener Server), sodass keine Abhängigkeit von einem einzelnen Anbieter entsteht.'
      },
      {
        q: 'Gibt es Support und Weiterentwicklung nach dem Launch?',
        a: 'Ja. Jedes Projekt enthält eine Stabilisierungsphase nach dem Go-Live. Optional bieten wir laufende Wartung, Monitoring und schrittweise Funktionserweiterungen an.'
      },
      {
        q: 'Arbeiten Sie remote mit internationalen Kunden?',
        a: 'Ja. Wir arbeiten remote mit Unternehmen in Lateinamerika, den USA und Europa und kommunizieren auf Spanisch, Englisch, Portugiesisch, Deutsch und Italienisch.'
      }
    ]
  },
  it: {
    navLabel: 'FAQ',
    sectionLabel: 'Domande frequenti',
    title: 'Risposte chiave prima di iniziare.',
    lead: 'Informazioni dirette su tempistiche, proprietà del codice, supporto e metodo.',
    ctaLabel: 'Chiedi informazioni su WhatsApp',
    items: [
      {
        q: 'Quanto tempo richiede sviluppare un sistema su misura?',
        a: 'Un sito web o una landing page ottimizzata richiede in genere 2–3 settimane. Un sistema operativo con pannello amministrativo, database e ruoli utente (come GymApure o Cari Salty Food) viene consegnato in fasi in 4–10 settimane.'
      },
      {
        q: 'Come vengono definiti preventivo e pagamenti?',
        a: 'Definiamo budget e obiettivi concreti prima di scrivere codice. Lavoriamo per traguardi verificabili: acconto iniziale, demo funzionante in staging e rilascio finale in produzione.'
      },
      {
        q: 'Il codice sorgente e il database restano di mia proprietà?',
        a: 'Sì. Consegnamo repository, documentazione operativa e accessi di deploy (Vercel, Supabase o server concordato) senza vincoli verso un singolo fornitore.'
      },
      {
        q: 'Fornite assistenza dopo il lancio?',
        a: 'Sì. Ogni progetto include una fase di stabilizzazione post-rilascio, con piani opzionali di manutenzione, monitoraggio ed evoluzione continua.'
      },
      {
        q: 'Lavorate da remoto con clienti internazionali?',
        a: 'Sì. Collaboriamo da remoto con aziende in America Latina, Stati Uniti ed Europa in spagnolo, inglese, portoghese, tedesco e italiano.'
      }
    ]
  }
};
