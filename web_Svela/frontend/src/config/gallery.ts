/**
 * Imágenes libres de Unsplash para el hero (licencia Unsplash: uso gratis, también comercial).
 * Para producción conviene descargarlas y subirlas desde el panel (Medios).
 */
export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  source: string;
}

const U = (id: string): string => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const HERO_GALLERY: readonly GalleryImage[] = [
  {
    src: U('photo-1756982477754-2c05a288f4db'),
    alt: 'Familia con tres niños abrazada con luz dorada',
    caption: 'Volver a encontrarse en familia',
    source: 'https://unsplash.com/photos/923BGgtzJZ8',
  },
  {
    src: U('photo-1629885342406-2c8bc2bd7e8b'),
    alt: 'Pareja abrazada con su bebé en un campo al atardecer',
    caption: 'Crecer juntos, en pareja y en familia',
    source: 'https://unsplash.com/photos/gDqy1H2shfk',
  },
  {
    src: U('photo-1511632765486-a01980e01a18'),
    alt: 'Grupo de personas abrazadas mirando el atardecer',
    caption: 'No tienes que hacerlo a solas',
    source: 'https://unsplash.com/photos/PGnqT0rXWLs',
  },
  {
    src: U('photo-1795151631946-bf0444afb6d0'),
    alt: 'Madre abrazando a su hija con luz dorada',
    caption: 'Cuidar los vínculos que importan',
    source: 'https://unsplash.com/photos/t8tL8VB8B8U',
  },
];

export const HERO_SATELLITES: readonly GalleryImage[] = [
  {
    src: U('photo-1778958619388-b529cc4e78e8'),
    alt: 'Joven tomando té junto a una ventana',
    caption: 'Darte un respiro',
    source: 'https://unsplash.com/es/fotos/una-joven-sorbe-te-junto-a-una-ventana',
  },
  {
    src: U('photo-1552838671-0e948f9f69b5'),
    alt: 'Mujer sentada en la hierba mirando el sol',
    caption: 'Reconstruirte a tu ritmo',
    source: 'https://unsplash.com/photos/mujer-sentada-en-la-hierba-verde-mirando-al-sol',
  },
];
