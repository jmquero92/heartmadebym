// Configuración centralizada y utilidades editoriales de Heartmade By M
// Inspirado en la arquitectura de Caddow (MIT)

export type Tone = "default" | "muted" | "sage" | "inverse" | "accent";

// Interruptor único de decoración navideña sutil en toda la web.
// Cambia a `false` tras las fiestas para volver al aspecto habitual al instante.
export const christmasMode = true;

export interface Link {
  label: string;
  href: string;
}

export const site = {
  name: "Heartmade",
  signature: "By M",
  fullName: "Heartmade By M",
  lang: "es",
  locale: "es_ES",
  tagline: "No es solo lana, es tiempo dedicado a crear algo irrepetible.",
  description:
    "Taller artesanal de ganchillo y crochet en La Rambla, Córdoba. Accesorios, amigurumis, detalles para bebés, marcapáginas y piezas únicas hechas a mano en España.",
  email: "hola@heartmadebym.com",
  instagramHandle: "@heartmade_by_m",
  instagramUrl: "https://www.instagram.com/heartmade_by_m/",
  address: "La Rambla, Córdoba · España",
  shareImage: "/logo.webp",
  footerCredit: "Hecho a mano en La Rambla, Córdoba",
};

export const navigation = {
  header: [
    { label: "Colecciones", href: "/collections" },
    { label: "Novedades", href: "/novedades" },
    { label: "El Taller", href: "/atelier" },
    { label: "Instagram", href: "/#comunidad" },
  ] as Link[],
  cta: { label: "Contacto", href: "/#contacto" } as Link,
  footer: [
    {
      heading: "Explorar",
      links: [
        { label: "Inicio", href: "/" },
        { label: "Todas las Colecciones", href: "/collections" },
        { label: "Novedades de Navidad", href: "/novedades" },
        { label: "El Taller & Origen", href: "/atelier" },
      ],
    },
    {
      heading: "Colecciones",
      links: [
        { label: "Accesorios", href: "/collections?category=Accesorios" },
        { label: "Para Bebés", href: "/collections?category=Para%20Beb%C3%A9s" },
        { label: "Amigurumi", href: "/collections?category=Amigurumi" },
        { label: "Marcapáginas", href: "/collections?category=Marcap%C3%A1ginas" },
        { label: "Navidad", href: "/collections?category=Navidad" },
      ],
    },
  ],
};

export interface CollectionMeta {
  slug: string;
  category: string;
  number: string;
  subtitle: string;
  cover: string;
  coverAlt: string;
}

export const featuredCollections: CollectionMeta[] = [
  {
    slug: "accesorios",
    category: "Accesorios",
    number: "01",
    subtitle: "Pañuelos, collares tejidos, pendientes y complementos",
    cover: "/pañuelo.webp",
    coverAlt: "Pañuelo de crochet tejido a mano en tono rosa empolvado",
  },
  {
    slug: "para-bebes",
    category: "Para Bebés",
    number: "02",
    subtitle: "Sonajeros de madera, chupeteros y primeros regalos",
    cover: "/bebe23.webp",
    coverAlt: "Pieza artesanal de ganchillo para bebé tejida a mano",
  },
  {
    slug: "amigurumi",
    category: "Amigurumi",
    number: "03",
    subtitle: "Muñecos de apego y figuras tejidas punto a punto",
    cover: "/juguete28.webp",
    coverAlt: "Pareja de pollitos amigurumi tejidos a mano en ganchillo",
  },
  {
    slug: "marcapaginas",
    category: "Marcapáginas",
    number: "04",
    subtitle: "Flores y detalles de ganchillo para acompañar tus lecturas",
    cover: "/marca1.webp",
    coverAlt: "Marcapáginas floral y abeja tejidos a mano sobre libro abierto",
  },
  {
    slug: "navidad",
    category: "Navidad",
    number: "05",
    subtitle: "Belenes artesanales, Reyes Magos y adornos navideños",
    cover: "/navidad4.webp",
    coverAlt: "Belén artesanal completo con Reyes Magos y portal tejido a mano en crochet",
  },
];

// Cuatro fotografías protagonistas de Navidad para la sección Novedades en portada (sin texto sobre las imágenes)
export const novedadesGallery = [
  {
    id: 1014,
    img: "/navidad4.webp",
    alt: "Belén completo tejido a mano en crochet con casita, estrella dorada y Reyes Magos",
    focus: "50% 62%",
  },
  {
    id: 1015,
    img: "/navidad5.webp",
    alt: "Trío de Reyes Magos artesanales de crochet con coronas doradas junto al portal",
    focus: "50% 52%",
  },
  {
    id: 1011,
    img: "/navidad1.webp",
    alt: "Portal de Belén artesanal con Sagrada Familia en casita blanca y estrella",
    focus: "50% 58%",
  },
  {
    id: 1017,
    img: "/navidad7.webp",
    alt: "Bolas transparentes de árbol de Navidad con mini figuras tejidas a mano en ganchillo",
    focus: "50% 48%",
  },
];

export const ratios = {
  portrait: "4 / 5",
  tall: "3 / 4",
  square: "1 / 1",
  landscape: "4 / 3",
  wide: "16 / 9",
  panorama: "21 / 9",
} as const;

export type RatioName = keyof typeof ratios;

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export function isCurrent(href: string, pathname: string): boolean {
  if (href.startsWith("/#") || href.startsWith("#")) return false;
  const cleanHref = href.replace(/\/+$/, "") || "/";
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  if (cleanHref === "/") return cleanPath === "/";
  return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
}

/** Convierte *cursiva* -> <em> y **negrita** -> <strong> de forma segura */
export function inline(text: string): string {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
}

export function paragraphs(text: string | undefined): string[] {
  if (!text) return [];
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
