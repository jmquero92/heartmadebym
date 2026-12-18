/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        // 'display' y 'serif' usan Gliker (con Fredoka como equivalente cercano gratuito)
        display: ['"Gliker"', '"Fredoka"', 'sans-serif'],
        serif: ['"Gliker"', '"Fredoka"', 'sans-serif'],
        // 'script' usa Moontime (con Moon Dance como equivalente cercano gratuito)
        script: ['"Moontime"', '"Moon Dance"', 'cursive'],
        // 'sans' usa Kabel (con Josefin Sans como equivalente geométrico gratuito)
        sans: ['"Kabel"', '"Josefin Sans"', 'sans-serif'],
      },
      colors: {
        // Paleta oficial del Manual de Marca Heartmade By M
        brand: {
          garnet: '#9D352F',    // Rojo teja / granate (acentos principales, CTAs)
          tan: '#CAA584',       // Taupe / arena tostada (etiquetas, bordes suaves)
          sage: '#C9DA8B',      // Verde pistacho / salvia (insignias, descarga inmediata)
          cocoa: '#865D3D',     // Marrón cacao (titulares y superficies cálidas)
          cocoaDark: '#4A321F', // Marrón cacao profundo (texto legible y barras oscuras)
          mustard: '#FFDB59',   // Amarillo mostaza / miel (destacados e indicadores)
          butter: '#FBF7AB',    // Amarillo mantequilla luminoso (fondos de marca)
          cream: '#FFFDF0',     // Crema mantequilla suave (superficies de lectura)
        }
      }
    },
  },
  plugins: [],
}