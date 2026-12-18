// Configuración centralizada y utilidades editoriales de Heartmade By M
// Inspirado en la arquitectura de Caddow (MIT)

export type Tone = "default" | "muted" | "sage" | "inverse" | "accent";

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
    { label: "El Taller", href: "/atelier" },
    { label: "Novedades", href: "/#novedades" },
    { label: "Instagram", href: "/#comunidad" },
  ] as Link[],
  cta: { label: "Contacto", href: "/#contacto" } as Link,
  footer: [
    {
      heading: "Explorar",
      links: [
        { label: "Inicio", href: "/" },
        { label: "Todas las Colecciones", href: "/collections" },
        { label: "El Taller & Origen", href: "/atelier" },
        { label: "Novedades", href: "/#novedades" },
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
    subtitle: "Belenes artesanales, adornos y decoración invernal",
    cover: "/belen1.webp",
    coverAlt: "Nacimiento de Navidad tejido a mano en crochet sobre madera",
  },
];

// Cuatro fotografías horizontales reales para la sección Novedades (sin texto sobre las imágenes)
export const novedadesGallery = [
  {
    id: 208,
    img: "/accesorio8.webp",
    alt: "Gargantilla artesanal calada en hilo metálico bronce sobre lino natural",
  },
  {
    id: 418,
    img: "/bebe18.webp",
    alt: "Conjunto artesanal para bebé de sonajero conejo en madera y chupetero",
  },
  {
    id: 310,
    img: "/juguete10.webp",
    alt: "Conejito amigurumi blanco con peto granate y conjunto de girasol",
  },
  {
    id: 402,
    img: "/chupetero2.webp",
    alt: "Chupeteros artesanales tejidos a mano con madera natural",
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
