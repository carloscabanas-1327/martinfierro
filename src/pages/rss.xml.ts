import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { noticias, sitio } from '../data/novedades';

export const GET: APIRoute = ({ site }) => {
  const novedades = [
    ...noticias.map(({ fecha, titulo, href, resumen }) => ({ fecha, titulo, href, texto: resumen })),
    ...sitio,
  ].sort((a, b) => b.fecha.localeCompare(a.fecha));

  return rss({
    title: 'Novedades de Martín Fierro',
    description: 'Noticias y páginas nuevas de la biblioteca documental y revista cultural Martín Fierro.',
    site: new URL('/novedades/', site),
    customData: '<language>es-AR</language>',
    items: novedades.map(({ fecha, titulo, href, texto }) => ({
      title: titulo,
      link: new URL(href, site).href,
      description: texto,
      pubDate: new Date(fecha + 'T00:00:00Z'),
    })),
  });
};
