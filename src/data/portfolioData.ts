// src/data/portfolioData.ts
import type { NavLink, PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  personal: {
    name: 'Agustín Avilés',
    roleLine: 'Desarrollador Fullstack — .NET · Node.js · React · TypeScript · AWS',
    headline: { lead: 'Plataformas que ya están', accent: 'en producción.' },
    bio: 'Trabajo de punta a punta con ASP.NET Core, Node.js, React y TypeScript: pagos, tiempo real, infraestructura en AWS y agentes de IA, con foco en arquitectura limpia, seguridad y testing automatizado.',
    email: 'agusaviles26@gmail.com',
    linkedin: 'https://linkedin.com/in/agustin-aviles',
    github: 'https://github.com/Agustin29av',
    cvUrl: '/Agustin_Aviles_CV.pdf',
    location: 'Entre Ríos, Argentina',
  },

  facts: [
    { label: 'ubicación', value: 'Entre Ríos, Argentina' },
    { label: 'ahora', value: 'TuAutoGestión, SaaS propio en producción' },
    { label: 'antes', value: 'Trading Miami School · Sweet S.A. · MyIntelli' },
    { label: 'estudio', value: 'Lic. en Sistemas de Información, UADER' },
  ],

  stats: [
    {
      value: '2',
      label: 'plataformas en producción: Trading Miami School y TuAutoGestión',
    },
    {
      value: '+1.200',
      label: 'tests automatizados en TuAutoGestión, de unitarios a E2E',
    },
    {
      value: '168',
      label: 'tests en Sweet Bot Comercial: reglas, estados, escenarios y webhook',
    },
    {
      value: '.NET 10',
      label: 'y Node.js en backend, React y TypeScript en frontend, AWS con CDK',
    },
  ],

  featured: {
    id: 'tuautogestion',
    name: 'TuAutoGestión',
    period: 'Mayo 2026 – Actualidad',
    summary:
      'CRM/ERP multi-tenant para concesionarias argentinas de autos, utilitarios, motos, cuatriciclos y náutica. Diseño y desarrollo integral: producto, frontend, backend y deploy.',
    link: { label: 'tuautogestion.com', url: 'https://tuautogestion.com' },
    highlights: [
      {
        title: 'Multi-tenant',
        text: 'Aislamiento de datos por organización y vitrina pública con dominio propio por concesionaria, simulador de cuotas, pedido de crédito y toma de usados.',
      },
      {
        title: 'Operación completa',
        text: 'Stock, CRM, agenda y test drives, ventas contado, financiadas y con parte de pago, cuotas, tesorería, gestoría y post-venta. Doble moneda ARS/USD.',
      },
      {
        title: 'Mercado Libre',
        text: 'Cada concesionaria conecta su cuenta por OAuth, con tokens cifrados en AES-256-GCM. Publica, pausa y finaliza avisos desde el stock y responde preguntas desde el panel.',
      },
      {
        title: 'IA con Claude',
        text: 'Asistente en el panel que respeta los permisos del usuario y prepara borradores que se confirman antes de guardar. Bot en la vitrina que convierte la charla en consulta o test drive.',
      },
      {
        title: 'Seguridad',
        text: 'RLS en todas las tablas, sesión con cookies httpOnly, MFA con TOTP y step-up para acciones críticas, rate limiting, captcha invisible y registro de auditoría.',
      },
      {
        title: 'Calidad y deploy',
        text: 'Más de 1.200 tests con Vitest, Supertest, integración contra PostgreSQL y E2E con Playwright. CI en GitHub Actions, frontend en Vercel y backend en Render.',
      },
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'Zustand',
      'Node.js',
      'Express',
      'Prisma ORM',
      'PostgreSQL (Supabase)',
      'Anthropic API',
      'monorepo pnpm',
    ],
    captions: {
      '01-vitrina': 'Vitrina pública por concesionaria',
      '02-stock': 'Panel: stock con estados comerciales',
      '03-inicio': 'Pantalla inicial',
      '04-detalle-auto': 'Detalle de un vehículo en la vitrina',
      '05-nuevo-auto': 'Alta de un vehículo en stock',
      '06-ventas': 'Gestión de ventas',
      '07-stock-ventas': 'Stock desde la sección de ventas',
      '08-comprobante': 'Comprobante de venta',
      '09-cuotas': 'Gestión y seguimiento de cuotas',
      '10-cobro-cuota': 'Detalle y cobro de una cuota',
      '11-login': 'Ingreso al panel',
    },
  },

  experiences: [
    {
      id: 'trading-miami-school',
      name: 'Trading Miami School',
      role: 'Desarrollador Fullstack (.NET / React)',
      period: 'Julio 2026 – Noviembre 2026',
      context: 'Remoto · Freelance, proyecto colaborativo',
      summary:
        'Plataforma educativa y de membresías, hoy en producción. Trabajé sobre backend, frontend e infraestructura.',
      highlights: [
        {
          title: 'Arquitectura',
          text: 'API REST con .NET 10 y ASP.NET Core en un monolito modular, PostgreSQL 17 con EF Core 10, rate limiting y tests de arquitectura.',
        },
        {
          title: 'Pagos',
          text: 'Stripe con webhooks firmados e idempotencia, Hotmart para membresías, billetera de Tokens con ledger inmutable y afiliados con retiros en USDT.',
        },
        {
          title: 'Identidad y acceso',
          text: 'JWT y refresh tokens en cookies HttpOnly, roles separados de los planes comerciales, segundo factor por correo y moderación con auditoría.',
        },
        {
          title: 'Multi-tenant',
          text: 'Cada comunidad opera con su responsable, roles Coach y Support, ofertas, notificaciones y métricas propias, y permisos según el rol.',
        },
        {
          title: 'Tiempo real',
          text: 'Mensajería con SignalR: canales por plan y mensajes privados con estado de lectura. Cola durable de emails con Amazon SES y Resend.',
        },
        {
          title: 'Infraestructura',
          text: 'AWS con CDK en TypeScript: VPC, ALB, ECS/Fargate, RDS y Secrets Manager. CI/CD con GitHub Actions y OIDC, con staging y producción.',
        },
      ],
      stack: [
        'xUnit',
        'FluentAssertions',
        'Testcontainers',
        'Playwright',
        'React',
        'Vite',
        'Tailwind CSS',
        'Next.js',
        'Docker',
        'pull requests, code review y quality gates',
      ],
    },
    {
      id: 'sweet',
      name: 'Sweet S.A.',
      role: 'Desarrollador Backend e IA',
      period: 'Octubre 2026 – Noviembre 2026',
      context: 'Práctica Profesional IT (CILSA)',
      summary:
        'Sweet Bot Comercial: un agente de atención comercial con IA que responde mensajes directos de Instagram, más un chat web incrustable. Probado de punta a punta con una cuenta de prueba; el pase a usuarios reales está presupuestado como siguiente etapa.',
      flow: {
        claim: {
          lead: 'La IA clasifica la intención y extrae datos.',
          accent: 'Nunca elige el destino.',
        },
        steps: [
          { label: 'entrada', text: 'Mensaje de Instagram o chat web' },
          { label: 'ia', text: 'Clasifica intención y releva datos' },
          {
            label: 'reglas en base de datos',
            text: 'Deciden zona, sucursal y vendedor',
            emphasis: true,
          },
          { label: 'salida', text: 'Vendedor, o una persona si hay dudas' },
        ],
      },
      highlights: [
        {
          title: 'Webhooks',
          text: 'Instagram Graph API con validación de firma HMAC-SHA256, idempotencia, procesamiento serializado por usuario y renovación automática del token.',
        },
        {
          title: 'Máquina de estados',
          text: 'Califica minoristas y mayoristas, deriva a atención humana según el horario de cada sede y avisa por correo cada caso derivado.',
        },
        {
          title: 'Panel para vendedores',
          text: 'Cola de casos, toma y resolución de conversaciones, historial completo, filtros y borrado de datos con auditoría.',
        },
        {
          title: 'Con el cliente',
          text: 'Coordiné la comunicación con Recursos Humanos y Ventas para relevar la lógica comercial, definir el alcance y presentar avances.',
        },
      ],
      stack: [
        'Node.js',
        'Express 5',
        'TypeScript estricto',
        'Zod',
        'Supabase (PostgreSQL con RLS)',
        'OpenRouter',
        'Pino',
        'Render',
        '168 tests con node:test',
      ],
    },
    {
      id: 'myintelli',
      name: 'MyIntelli',
      role: 'Desarrollador Frontend',
      period: 'Noviembre 2025 – Mayo 2026',
      context: 'Remoto',
      summary:
        'Módulos frontend para una plataforma de gestión de turnos y asistencias, con React y Zustand. Refactoricé componentes para mejorar legibilidad y rendimiento, integré APIs REST y trabajé en equipo bajo Scrum.',
      highlights: [],
      stack: [],
    },
  ],

  skills: [
    {
      title: 'Backend',
      items: [
        'C#',
        '.NET 10',
        'ASP.NET Core',
        'Entity Framework Core',
        'FluentValidation',
        'Serilog',
        'SignalR',
        'Node.js',
        'Express',
        'Prisma ORM',
        'Zod',
        'APIs REST',
      ],
    },
    {
      title: 'Frontend',
      items: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'Vite',
        'Tailwind CSS',
        'Zustand',
        'TanStack Query',
        'React Hook Form',
        'Recharts',
      ],
    },
    {
      title: 'Cloud y DevOps',
      items: [
        'AWS (ECS/Fargate, ECR, RDS, ALB, VPC, S3, SES, Secrets Manager, CloudWatch, Amplify)',
        'AWS CDK',
        'Docker',
        'GitHub Actions',
        'Vercel',
        'Render',
      ],
    },
    {
      title: 'Testing',
      items: [
        'xUnit',
        'FluentAssertions',
        'Testcontainers',
        'WebApplicationFactory',
        'Playwright',
        'Vitest',
        'Supertest',
      ],
    },
    {
      title: 'IA e integraciones',
      items: [
        'Anthropic Claude API',
        'OpenRouter',
        'Instagram Graph API',
        'Stripe',
        'Hotmart',
        'Mercado Libre',
        'Resend',
        'Cloudinary',
      ],
    },
    {
      title: 'Datos y herramientas',
      items: [
        'PostgreSQL',
        'MySQL',
        'Supabase',
        'Git',
        'GitHub',
        'Swagger/OpenAPI',
        'Scrum',
        'Figma',
      ],
    },
  ],

  education: [
    {
      period: 'Marzo 2024 – En curso',
      title: 'Licenciatura en Sistemas de Información',
      place: 'Universidad Autónoma de Entre Ríos (UADER)',
    },
    {
      period: 'Octubre 2026',
      title: 'Taller "Introducción al Testing de Software"',
      place:
        'CACIC 2026, XXXII Congreso Argentino de Ciencias de la Computación (RedUNCI, UTN FRCU)',
    },
    {
      period: 'Febrero 2026',
      title: 'React JS Avanzado',
      place: 'Platzi',
    },
  ],
};

export const navLinks: NavLink[] = [
  { id: 'proyecto', label: 'Proyecto' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'stack', label: 'Stack' },
  { id: 'contacto', label: 'Contacto' },
];
