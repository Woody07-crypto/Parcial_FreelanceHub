export type SeedUser = {
  email: string;
  name: string;
  password: string;
};

export type SeedService = {
  title: string;
  category: string;
  description: string;
  price: number;
  providerEmail: string;
};

export const seedUsers: SeedUser[] = [
  {
    email: 'ana.design@freelancehub.com',
    name: 'Ana García',
    password: 'ana123',
  },
  {
    email: 'carlos.dev@freelancehub.com',
    name: 'Carlos Méndez',
    password: 'carlos123',
  },
  {
    email: 'lucia.marketing@freelancehub.com',
    name: 'Lucía Fernández',
    password: 'lucia123',
  },
  {
    email: 'diego.write@freelancehub.com',
    name: 'Diego Ramírez',
    password: 'diego123',
  },
];

export const seedServices: SeedService[] = [
  {
    title: 'Diseño de logo profesional',
    category: 'Diseño',
    description:
      'Creación de logo único con 3 propuestas iniciales, revisiones ilimitadas y entrega en formatos PNG, SVG y PDF.',
    price: 120,
    providerEmail: 'ana.design@freelancehub.com',
  },
  {
    title: 'Identidad visual completa',
    category: 'Diseño',
    description:
      'Manual de marca, paleta de colores, tipografías y aplicaciones para redes sociales.',
    price: 350,
    providerEmail: 'ana.design@freelancehub.com',
  },
  {
    title: 'Landing page en React',
    category: 'Desarrollo',
    description:
      'Desarrollo de landing responsive con formulario de contacto, SEO básico y despliegue incluido.',
    price: 280,
    providerEmail: 'carlos.dev@freelancehub.com',
  },
  {
    title: 'API REST con NestJS',
    category: 'Desarrollo',
    description:
      'Diseño e implementación de API REST documentada con Swagger, autenticación JWT y PostgreSQL.',
    price: 500,
    providerEmail: 'carlos.dev@freelancehub.com',
  },
  {
    title: 'Estrategia de redes sociales',
    category: 'Marketing',
    description:
      'Plan mensual de contenido, calendario editorial y métricas de rendimiento para Instagram y LinkedIn.',
    price: 200,
    providerEmail: 'lucia.marketing@freelancehub.com',
  },
  {
    title: 'Campaña de Google Ads',
    category: 'Marketing',
    description:
      'Configuración y optimización de campañas de búsqueda y display con informe semanal de resultados.',
    price: 180,
    providerEmail: 'lucia.marketing@freelancehub.com',
  },
  {
    title: 'Artículos SEO para blog',
    category: 'Redacción',
    description:
      'Redacción de artículos optimizados para SEO (1000–1500 palabras) con investigación de keywords.',
    price: 75,
    providerEmail: 'diego.write@freelancehub.com',
  },
  {
    title: 'Copywriting para landing page',
    category: 'Redacción',
    description:
      'Textos persuasivos para hero, beneficios, CTA y sección de preguntas frecuentes.',
    price: 90,
    providerEmail: 'diego.write@freelancehub.com',
  },
];
