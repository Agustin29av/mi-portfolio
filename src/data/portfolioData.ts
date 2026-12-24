// src/data/portfolioData.ts
import type { NavLink, PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  personal: {
    name: 'Agustín Avilés',
    role: 'Desarrollador fullstack',
    headline: 'Construyo aplicaciones web *de punta a punta:* interfaz, API e infraestructura.',
    about:
      'Soy desarrollador fullstack en Entre Ríos, Argentina. Me entusiasma crear productos que la gente use de verdad y llevar una idea hasta producción: la API, la base de datos, la interfaz y el despliegue. Trabajo con .NET, Node.js, React y TypeScript, y con agentes de IA como parte del proceso, para avanzar más rápido y poner el foco en el producto.',
    availability: 'Abierto a proyectos y búsquedas',
    email: 'agusaviles26@gmail.com',
    linkedin: 'https://www.linkedin.com/in/agustin-aviles/',
    github: 'https://github.com/Agustin29av',
    instagram: 'https://www.instagram.com/agustinaviles.dev/',
    whatsapp: `https://wa.me/5493446324912?text=${encodeURIComponent('Hola Agustín, vi tu portfolio y quería hacerte una consulta.')}`,
    cvUrl: '/Agustin_Aviles_CV.pdf',
    photo: '/perfil.webp',
  },
  facts: [
    ['Actualidad', 'Desarrollador freelance'],
    ['Formación', 'Lic. en Sistemas de Información, en curso'],
    ['Ubicación', 'Entre Ríos, Argentina'],
  ],
  // El orden es la jerarquía: primero los productos propios, después el trabajo en equipo.
  caseStudies: [
    {
      title: 'TuAutoGestión',
      kind: 'Gestión para concesionarias',
      description:
        'Stock, clientes, ventas, cuotas y comisiones en un panel, con una vitrina online para cada agencia. Cada concesionaria trabaja con sus datos separados, y puede sumar un asistente de IA en el panel y un bot que atiende en la vitrina.',
      role: 'Proyecto propio: frontend, backend e infraestructura',
      status: 'En producción',
      url: 'https://tuautogestion.com',
      color: '#1F74B3',
      tone: 'dark',
      stack: [
        ['Backend', 'Node.js, Express, Prisma, PostgreSQL, API de Claude'],
        ['Frontend', 'React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand'],
        ['Infra', 'Supabase, Cloudinary, GitHub Actions'],
      ],
      shots: {
        front: { src: '/projects/tuautogestion.webp', alt: 'Panel de ventas de TuAutoGestión' },
        phone: {
          src: '/projects/tuautogestion-movil.webp',
          alt: 'Vitrina de autos en el celular',
        },
      },
    },
    {
      title: 'DeTurno',
      kind: 'Farmacias de turno, en vivo',
      description:
        'Página pública para ver qué farmacias están de turno ahora en Gualeguaychú, con letra grande y sin iniciar sesión. Detrás, un panel donde el Círculo y el Colegio de Farmacéuticos cargan el mes a mano, con un reparto automático o desde una foto de la planilla.',
      role: 'Proyecto propio: frontend, backend e infraestructura',
      status: 'En producción',
      url: 'https://deturno.vercel.app',
      color: '#B5E3C8',
      tone: 'light',
      stack: [
        ['Backend', '.NET, ASP.NET Core, Entity Framework, PostgreSQL, API de Claude'],
        ['Frontend', 'Angular con SSR, TypeScript'],
        ['Infra', 'Supabase'],
      ],
      shots: {
        front: { src: '/projects/deturno.webp', alt: 'Farmacias de turno ahora en Gualeguaychú' },
        back: {
          src: '/projects/deturno-panel.webp',
          alt: 'Panel con el calendario de turnos del mes',
        },
        phone: { src: '/projects/deturno-movil.webp', alt: 'DeTurno en el celular' },
      },
    },
    {
      title: 'Trading Miami Schooll',
      kind: 'Plataforma de una academia de trading',
      description:
        'Aula virtual, sesiones en vivo, señales, certificados y retiros. Trabajé en certificados, retiros, recompensas y aula.',
      role: 'En equipo: frontend, backend e infraestructura',
      status: 'En producción',
      url: 'https://tradingmiamischooll.com',
      color: '#2D4BC0',
      tone: 'dark',
      stack: [
        ['Backend', '.NET, ASP.NET Core, Entity Framework, PostgreSQL, SignalR'],
        ['Frontend', 'React, TypeScript, Vite, Tailwind CSS'],
        ['Infra', 'AWS con CDK: ECS, RDS, S3, CloudFront y Amplify. GitHub Actions'],
      ],
      shots: {
        front: { src: '/projects/tms-aula.webp', alt: 'Aula virtual con los módulos del curso' },
        back: { src: '/projects/tms-calendario.webp', alt: 'Calendario de sesiones en vivo' },
      },
    },
    {
      title: 'Gestech',
      kind: 'Gestión para locales de celulares',
      description:
        'Stock por unidad, ventas con canje, señas y cuotas, caja y garantías en un panel, con un catálogo público para cada local. Un solo despliegue atiende a todos los locales, cada uno con sus datos y su diseño.',
      role: 'Proyecto propio: frontend, backend e infraestructura',
      status: 'En desarrollo',
      color: '#E9E2D3',
      tone: 'light',
      stack: [
        ['Backend', '.NET, ASP.NET Core, Entity Framework, PostgreSQL'],
        ['Frontend', 'React, TypeScript, Tailwind, TanStack Query'],
        ['Infra', 'Docker, Cloudinary'],
      ],
      shots: {
        front: { src: '/projects/gestech.webp', alt: 'Catálogo público de un local con sus equipos' },
        back: {
          src: '/projects/gestech-panel.webp',
          alt: 'Panel del local con lo que hay para atender hoy y la caja del día',
        },
        phone: { src: '/projects/gestech-movil.webp', alt: 'Catálogo de Gestech en el celular' },
      },
    },
  ],
  projects: [
    {
      title: 'Carnaval Popular',
      description:
        'Encuesta de la comunidad sobre el carnaval de Gualeguaychú. Cada persona vota por noche y por rubro, y los resultados se actualizan en vivo.',
      stack: 'React, TypeScript, Node.js, PostgreSQL, SSE',
      role: 'En equipo',
      status: 'En producción',
      url: 'https://carnavalpopular.com',
      color: '#E4803A',
      shot: { src: '/projects/carnaval.webp', alt: 'Inicio de Carnaval Popular con las posiciones' },
    },
    {
      title: 'Session 2820',
      description:
        'Sitio de un ciclo de música electrónica, con los sets, el lineup y la próxima fecha.',
      stack: 'HTML, CSS y JavaScript',
      status: 'En producción',
      url: 'https://session2820.com.ar',
      color: '#B32A1E',
      shot: { src: '/projects/session2820.webp', alt: 'Fecha y lineup de Session Navidad' },
    },
    {
      title: 'Carlés Empanadas',
      description:
        'Propuesta de sitio para un local de comida, con la carta completa y contacto directo por WhatsApp.',
      stack: 'Next.js, TypeScript',
      status: 'Propuesta enviada',
      url: 'https://empanadas-carles.vercel.app',
      color: '#EBD3AC',
      shot: { src: '/projects/carles.webp', alt: 'Portada de Carlés Empanadas' },
    },
    {
      title: 'Don Santia',
      description:
        'Propuesta de landing para un taller de equipamiento 4x4 y estética vehicular de Gualeguaychú, con los servicios, los trabajos hechos y el pedido de turno por WhatsApp.',
      stack: 'HTML, CSS y JavaScript',
      status: 'Propuesta enviada',
      color: '#C9CED6',
      shot: { src: '/projects/donsantia.webp', alt: 'Portada de la landing de Don Santia' },
    },
    {
      title: 'Asistente virtual de Sweet',
      description:
        'Bot con inteligencia artificial que atiende por Instagram y chat web, junta los datos del cliente y deriva cada caso a su sede.',
      stack: 'Node.js, TypeScript, Express, Supabase',
      status: 'En producción',
      color: '#CBD7F3',
      shot: { src: '/projects/sweet.webp', alt: 'Panel donde los vendedores toman cada caso' },
    },
  ],
  ai: {
    intro:
      'Uso modelos de lenguaje dentro de los productos y agentes para construirlos. En los dos casos la regla es la misma: la IA hace el trabajo pesado y una persona decide.',
    cases: [
      {
        project: 'TuAutoGestión',
        kind: 'Asistente del panel y bot de la vitrina',
        title: 'Un asistente que conoce la concesionaria',
        body: 'En el panel, el equipo le pregunta por la agenda, los clientes o las cuotas atrasadas, y cada usuario recibe solo lo que tiene permiso de ver. Los turnos, tareas y notas los arma como borradores que la persona confirma antes de guardar. En la vitrina, un bot atiende a los clientes con los autos publicados, ofrece el test drive y deja la consulta en el CRM.',
        tags: ['API de Claude', 'Herramientas sobre los datos', 'Borradores con confirmación'],
        visual: 'assistant',
        featured: true,
      },
      {
        project: 'DeTurno',
        kind: 'Lectura de planillas',
        title: 'De una foto al calendario del mes',
        body: 'Quien carga los turnos sube una foto o un PDF de la planilla y el panel arma el mes. El modelo copia lo que ve y devuelve datos con un formato fijo. Lo que no se llega a leer queda marcado para que lo complete una persona.',
        tags: ['API de Claude', 'Salida estructurada', 'Revisión humana'],
        visual: 'scan',
      },
      {
        project: 'Asistente virtual de Sweet',
        kind: 'Atención al cliente',
        title: 'Atiende, pregunta y deriva',
        body: 'Un bot que responde por Instagram y por chat web, junta los datos del cliente y pasa cada caso a su sede. Cuando hace falta una persona, un vendedor lo toma desde el panel.',
        tags: ['Instagram y chat web', 'Derivación por sede', 'Panel para vendedores'],
        visual: 'chat',
      },
    ],
    principles: [
      {
        title: 'Problema primero',
        body: 'La IA entra donde le ahorra trabajo real a alguien: cargar un mes entero a mano o contestar cien veces la misma consulta.',
      },
      {
        title: 'Datos con formato',
        body: 'Le pido al modelo respuestas con una estructura fija, que el sistema puede validar antes de guardarlas.',
      },
      {
        title: 'Una persona decide',
        body: 'Lo que no puede fallar pasa por una revisión humana. El modelo no completa lo que no sabe.',
      },
      {
        title: 'Agentes para construir',
        body: 'Desarrollo con agentes de IA: planifico, les reparto el trabajo y reviso cada cambio antes de publicarlo.',
      },
    ],
  },
  experiences: [
    {
      title: 'Desarrollador fullstack',
      place: 'Freelance',
      period: '05/2026 — Hoy',
      summary:
        'Trading Miami Schooll, de julio a noviembre de 2026, y proyectos propios como TuAutoGestión.',
    },
    {
      title: 'Desarrollador frontend',
      place: 'MyIntelli Argentina, remoto',
      period: '11/2025 — 05/2026',
      bullets: [
        'Módulos de una plataforma de gestión de turnos y asistencias, con React y Zustand.',
        'Refactorización de componentes para mejorar la legibilidad y el rendimiento.',
        'Integración con APIs REST y trabajo en equipo con Scrum.',
      ],
    },
    {
      title: 'Licenciatura en Sistemas de Información',
      place: 'Universidad Autónoma de Entre Ríos',
      period: '03/2024 — En curso',
    },
  ],
  skills: [
    { title: 'Backend', items: ['.NET', 'Node.js', 'Express', 'Prisma'] },
    { title: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Angular', 'Tailwind CSS'] },
    { title: 'Bases de datos', items: ['PostgreSQL', 'MySQL'] },
    { title: 'Infraestructura', items: ['AWS', 'Docker', 'GitHub Actions'] },
    { title: 'Herramientas', items: ['Git y GitHub', 'Agentes de IA', 'Figma', 'Scrum'] },
  ],
};

export const navLinks: NavLink[] = [
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#ia', label: 'IA' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#tecnologias', label: 'Tecnologías' },
  { href: '#contacto', label: 'Contacto' },
];
