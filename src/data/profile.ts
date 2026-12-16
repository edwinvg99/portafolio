// Datos de perfil compartidos por los archivos para agentes de IA (/llms.txt, /llms-full.txt).
// Si cambias experiencia o formación en los componentes, actualiza también aquí.

export const SITE = 'https://edwin-portafolio.up.railway.app';

export const profile = {
  name: 'Edwin Velásquez Giraldo',
  role: 'Desarrollador Full Stack · Ingeniero de Software',
  location: 'Medellín, Colombia (abierto a remoto)',
  email: 'velasquezgiraldoedwin@gmail.com',
  whatsapp: 'https://wa.me/573042225380',
  github: 'https://github.com/edwinvg99',
  linkedin: 'https://www.linkedin.com/in/edwinvelasquezdev/',
  languages: 'Español nativo · Inglés A2 (lectura técnica)',
  summary:
    'Lleva 4 años creando plataformas web, SaaS, puntos de venta y apps de escritorio para clientes reales. ' +
    'Se enfoca en entender el negocio, diseñar bases de datos sólidas y entregar software mantenible que sigue funcionando después del lanzamiento.',
};

export const skills: Record<string, string[]> = {
  Lenguajes: ['TypeScript', 'JavaScript', 'Python', 'PowerShell'],
  'Front-end': ['React', 'Next.js', 'Astro', 'Vite', 'Tailwind CSS', 'Remotion'],
  'Back-end': ['Node.js', 'Express', 'APIs REST', 'Workers 24/7', 'Django', 'Better Auth / JWT', '.NET (WPF)'],
  Datos: ['PostgreSQL', 'Prisma', 'Drizzle', 'MongoDB', 'MySQL', 'Redis'],
  'Cloud y DevOps': ['Railway', 'Cloudflare (Workers, R2)', 'Vercel', 'Docker', 'GitHub Actions', 'Git'],
  'IA aplicada': ['Claude Code', 'Codex / ChatGPT', 'Gemini (API y Antigravity)', 'MCP', 'Skills y agentes en bucle', 'Ollama', 'WhisperX'],
  'Forma de trabajo': ['Scrum', 'Git Flow', 'UX/UI', 'Documentación'],
};

export const experience = [
  {
    role: 'Desarrollador Full Stack y Automatización', org: 'El Derecho Para Todos', period: 'jun. 2025 — presente',
    points: ['CodeLegal: e-commerce de cursos con más de 2.000 usuarios y 3.000 matrículas; migración desde la plataforma anterior sin pérdida de datos.', 'Aula Virtual PGN (concurso de la Procuraduría) y Academia GOBERNAR (diplomados, masterclasses y admisiones).', 'Automatización de procesos internos; despliegues en Railway y Cloudflare.'],
  },
  {
    role: 'Desarrollador Full Stack independiente', org: 'Proyectos para empresas y consultoría digital (remoto)', period: '2022 — 2025',
    points: ['Del Campo POS: punto de venta, inventario y tienda online para un restaurante en Bogotá.', 'Consultoría digital: landing pages y sistemas de registro de alcance nacional integrados con Google Sheets API.', 'Sitios web, dashboards, reportes automáticos e integraciones para pequeñas empresas.'],
  },
  {
    role: 'Practicante de Soporte TI', org: 'Algar Tech — SAP SURA', period: '2023',
    points: ['Gestión de incidentes de plataformas SAP, documentación y escalamiento.'],
  },
];

export const education = [
  'Ingeniero en Software — Tecnológico de Antioquia, Institución Universitaria (graduado el 13 de agosto de 2026). Proyecto de grado: Energía Clara.',
  'Tecnólogo en Sistemas — Tecnológico de Antioquia (2024).',
  'Técnico Profesional en Sistemas — Tecnológico de Antioquia (2023).',
  'Python Developer Certification (300 h) — freeCodeCamp (diciembre de 2026). Verificable: https://www.freecodecamp.org/certification/edwinvg/python-v9',
  'Scrum Foundation Professional Certification (SFPC) — CertiProf (2024).',
  'Oracle Next Education (ONE), formación Full Stack — Oracle + Alura Latam (2022 — 2023).',
  'Ética Profesional (36 h) — COPNIA (2023).',
];
