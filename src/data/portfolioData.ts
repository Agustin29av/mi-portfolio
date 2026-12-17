// src/data/portfolioData.ts
import type { NavLink, PortfolioData } from '../types';

const DESKTOP = 'aspect-[16/10] rounded-[10px]';
const PHONE = 'aspect-[390/844] w-[17%] rounded-[9%/4.2%] border-[5px] border-[#0c0e14] [--drift:18%]';

export const portfolioData: PortfolioData = {
  personal: {
    name: 'Agustín Avilés',
    role: 'Desarrollador fullstack',
    bio: 'Experiencia profesional en aplicaciones web, con foco en React, TypeScript y Node.js. Código limpio, mantenible y escalable, en equipos ágiles.',
    email: 'agusaviles26@gmail.com',
    linkedin: 'https://linkedin.com/in/agustin-avilés-a1b05b188',
    github: 'https://github.com/Agustin29av',
    cvUrl: '/Agustin_Aviles_CV.pdf',
    photo: '/perfil.webp',
  },
  facts: [
    ['Actualidad', 'Desarrollador freelance'],
    ['Formación', 'Lic. en Sistemas de Información, en curso'],
    ['Ubicación', 'Entre Ríos, Argentina'],
  ],
  caseStudies: [
    {
      title: 'TuAutoGestión',
      description:
        'Sistema de gestión para concesionarias: stock, clientes, ventas, cuotas y comisiones en un panel, con una vitrina online para cada agencia. Cada concesionaria trabaja con sus datos separados.',
      url: 'https://tuautogestion.com',
      background: '#0B5A43',
      shots: [
        {
          src: '/projects/tuautogestion.webp',
          alt: 'Panel de ventas de TuAutoGestión',
          className: `left-[5%] top-[15%] w-[70%] ${DESKTOP}`,
        },
        {
          src: '/projects/tuautogestion-movil.webp',
          alt: 'Vitrina de autos en el celular',
          className: `right-[5%] top-[30%] ${PHONE}`,
        },
      ],
      facts: [
        ['Rol', 'Proyecto propio: frontend, backend e infraestructura'],
        ['Frontend', 'React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand'],
        ['Backend', 'Node.js, Express, Prisma, PostgreSQL'],
        ['Infra', 'Vercel, Render, Supabase, Cloudinary, GitHub Actions'],
        ['Estado', 'En producción'],
      ],
    },
    {
      title: 'Trading Miami Schooll',
      description:
        'Plataforma de una academia de trading: aula virtual, sesiones en vivo, señales, certificados y retiros. Trabajé en certificados, retiros, recompensas y aula.',
      url: 'https://tradingmiamischooll.com',
      background: '#3A5BD0',
      shots: [
        {
          src: '/projects/tms-calendario.webp',
          alt: 'Calendario de sesiones en vivo',
          className: `right-[5%] top-[11%] w-[54%] ${DESKTOP}`,
        },
        {
          src: '/projects/tms-aula.webp',
          alt: 'Aula virtual con los módulos del curso',
          className: 'left-[5%] top-[30%] w-[62%] aspect-[2.25/1] rounded-[10px]',
        },
      ],
      facts: [
        ['Rol', 'En equipo: frontend, backend e infraestructura'],
        ['Frontend', 'React, TypeScript, Vite, Tailwind CSS'],
        ['Backend', '.NET, ASP.NET Core, Entity Framework, PostgreSQL, SignalR'],
        ['Infra', 'AWS con CDK: ECS, RDS, S3, CloudFront y Amplify. GitHub Actions'],
        ['Estado', 'En producción'],
      ],
    },
    {
      title: 'Carnaval Popular',
      description:
        'Encuesta de la comunidad sobre el carnaval de Gualeguaychú. Cada persona vota por noche y por rubro, y los resultados se actualizan en vivo.',
      url: 'https://carnavalpopular.com',
      background: '#E4803A',
      shots: [
        {
          src: '/projects/carnaval.webp',
          alt: 'Inicio de Carnaval Popular con las posiciones',
          className: `right-[5%] top-[15%] w-[70%] ${DESKTOP}`,
        },
        {
          src: '/projects/carnaval-movil.webp',
          alt: 'Carnaval Popular en el celular',
          className: `left-[5%] top-[30%] ${PHONE}`,
        },
      ],
      facts: [
        ['Rol', 'En equipo: frontend, backend e infraestructura'],
        ['Frontend', 'React, TypeScript, Vite, Tailwind CSS, TanStack Query'],
        ['Backend', 'Node.js, Express, Drizzle, PostgreSQL, eventos en vivo (SSE)'],
        ['Infra', 'Cloudflare Workers y R2, Render, GitHub Actions'],
        ['Estado', 'En producción'],
      ],
    },
  ],
  projects: [
    {
      title: 'deturno.com.ar',
      description:
        'Farmacias de turno en vivo, con un panel para que el Círculo y el Colegio carguen el mes.',
      stack: 'Angular, .NET, PostgreSQL',
      background: '#CFE6DB',
      shot: { src: '/projects/deturno.webp', alt: 'Farmacias de turno ahora en Gualeguaychú' },
      status: 'En desarrollo',
    },
    {
      title: 'Asistente virtual de Sweet',
      description:
        'Atiende por Instagram y chat web, junta los datos del cliente y deriva cada caso a su sede.',
      stack: 'Node.js, TypeScript, Express, Supabase',
      background: '#CBD7F3',
      shot: { src: '/projects/sweet.webp', alt: 'Panel donde los vendedores toman cada caso' },
      status: 'En producción',
    },
    {
      title: 'Session 2820',
      description:
        'Sitio de un ciclo de música electrónica, con los sets, el lineup y la próxima fecha.',
      stack: 'HTML, CSS y JavaScript',
      background: '#B32A1E',
      shot: { src: '/projects/session2820.webp', alt: 'Fecha y lineup de Session Navidad' },
      url: 'https://session2820.com.ar',
    },
    {
      title: 'Carlés Empanadas',
      description:
        'Sitio de un local de comida, con la carta completa y contacto directo por WhatsApp.',
      stack: 'Next.js, TypeScript',
      background: '#EBD3AC',
      shot: { src: '/projects/carles.webp', alt: 'Portada de Carlés Empanadas' },
      status: 'En revisión con el cliente',
    },
  ],
  experiences: [
    {
      title: 'Desarrollador fullstack, freelance',
      period: 'Mayo 2026 a la actualidad',
      summary:
        'Trading Miami Schooll, de julio a noviembre de 2026, y proyectos propios como TuAutoGestión.',
    },
    {
      title: 'Desarrollador frontend, MyIntelli Argentina',
      period: 'Noviembre 2025 a mayo 2026, remoto',
      bullets: [
        'Módulos de una plataforma de gestión de turnos y asistencias, con React y Zustand.',
        'Refactorización de componentes para mejorar la legibilidad y el rendimiento.',
        'Integración con APIs REST y trabajo en equipo con Scrum.',
      ],
    },
    {
      title: 'Licenciatura en Sistemas de Información',
      period: 'Universidad Autónoma de Entre Ríos, desde marzo de 2024, en curso',
    },
  ],
  skills: [
    { title: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Angular', 'Tailwind CSS'] },
    { title: 'Backend', items: ['Node.js', 'Express', '.NET', 'Prisma'] },
    { title: 'Bases de datos', items: ['PostgreSQL', 'MySQL'] },
    { title: 'Infraestructura', items: ['AWS', 'Docker', 'GitHub Actions', 'Vercel', 'Render'] },
    { title: 'Herramientas', items: ['Git y GitHub', 'Figma', 'Scrum'] },
  ],
};

export const navLinks: NavLink[] = [
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#tecnologias', label: 'Tecnologías' },
  { href: '#contacto', label: 'Contacto' },
];
