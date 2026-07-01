export type ProductLineId = 'mediana' | 'grande' | 'especial';

export interface ProductLine {
  id: ProductLineId;
  name: string;
  /** Utilidad Tailwind del acento definida en global.css (Fase 1) */
  accentClass: string;
  useCase: string;
  description: string;
  labelColor: string;
}

export const productLines: ProductLine[] = [
  {
    id: 'mediana',
    name: 'Mediana',
    accentClass: 'bg-mediana',
    useCase: 'Consumo doméstico',
    description:
      'Nuestra vela de tamaño mediano, ideal para el uso diario en el hogar. Buena relación entre duración y precio.',
    labelColor: 'Rosa / Rojo',
  },
  {
    id: 'grande',
    name: 'Grande',
    accentClass: 'bg-grande',
    useCase: 'Hogar / eventos',
    description:
      'Vela de mayor tamaño, pensada para el hogar y ocasiones especiales o eventos, con más horas de duración.',
    labelColor: 'Celeste / Azul',
  },
  {
    id: 'especial',
    name: '4F Especial',
    accentClass: 'bg-especial',
    useCase: 'Uso especial / mayoreo',
    description:
      'Nuestra línea especial, pensada para uso especial y mayoreo. Producción por volumen con condiciones preferenciales.',
    labelColor: 'Morado / Lila',
  },
];

/**
 * Fuente única de datos del sitio. Los valores de `contact` son PLACEHOLDERS
 * hasta confirmar con el cliente (ver docs/prd.md §9 y docs/plan-desarrollo.md).
 * Reemplazar aquí cuando se confirmen — no están hardcodeados en otros componentes.
 */
export const siteConfig = {
  brand: {
    name: 'Velas Montenegro',
    tagline: 'Duran más que las demás',
    description:
      'Velas artesanales hechas en Chiclayo, con tradición familiar y una duración que las distingue.',
    historyPlaceholder:
      'Información de fundación y años de experiencia pendiente de confirmar con el cliente.',
  },
  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'Productos', href: '/productos' },
    { label: 'Nosotros', href: '/nosotros' },
  ],
  contact: {
    whatsappNumber: '51999999999', // PLACEHOLDER — número oficial pendiente
    address: 'Chiclayo, Lambayeque, Perú — dirección exacta pendiente de confirmar',
    hours: 'Horario de atención pendiente de confirmar',
    social: {
      facebook: null as string | null,
      instagram: null as string | null,
    },
  },
  whatsapp: {
    messages: {
      default: 'Hola, quisiera más información sobre las velas Montenegro.',
      wholesale: 'Hola, quisiera cotizar velas Montenegro para mi negocio (mayorista).',
      product: (productName: string) =>
        `Hola, quisiera más información sobre la línea ${productName} de velas Montenegro.`,
    },
  },
};
