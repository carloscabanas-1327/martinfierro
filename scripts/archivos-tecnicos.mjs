// Directiva 13 (parte C): genera rss.xml y llms.txt a partir de las páginas ya construidas.
// rss.xml: las 30 páginas indexables publicadas o actualizadas más recientemente (fechas reales del JSON-LD).
// llms.txt: portada, secciones principales y portadas de cada idioma, con sus títulos y descripciones.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist'), origin='https://martinfierro.org';
async function walk(d){const o=[];for(const e of await readdir(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isDirectory())o.push(...await walk(f));else if(e.name==='index.html')o.push(f);}return o;}
const dec=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const paginas=new Map();
for(const f of await walk(root)){
 const html=await readFile(f,'utf8');
 if(/<meta\s+name="robots"[^>]*noindex/i.test(html))continue;
 const url=(html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)||[])[1]; if(!url)continue;
 const titulo=dec((html.match(/<meta property="og:title" content="([^"]*)"/)||html.match(/<title>([^<]*)<\/title>/)||[])[1]||'');
 const desc=dec((html.match(/<meta name="description" content="([^"]*)"/)||[])[1]||'');
 const pub=(html.match(/"datePublished":"([^"]+)"/)||[])[1], mod=(html.match(/"dateModified":"([^"]+)"/)||[])[1];
 const lang=(html.match(/<html\s+lang="([^"]+)"/)||[])[1]||'es';
 paginas.set(url,{url,titulo,desc,pub,mod,lang});
}
// RSS 2.0
const conFecha=[...paginas.values()].filter(p=>p.pub||p.mod).map(p=>({...p,fecha:new Date(p.mod||p.pub)})).filter(p=>!isNaN(p.fecha)).sort((a,b)=>b.fecha-a.fecha).slice(0,30);
const items=conFecha.map(p=>`  <item>\n   <title>${esc(p.titulo)}</title>\n   <link>${esc(p.url)}</link>\n   <guid isPermaLink="true">${esc(p.url)}</guid>\n   <pubDate>${p.fecha.toUTCString()}</pubDate>\n   <description>${esc(p.desc)}</description>\n  </item>`).join('\n');
const ultima=conFecha[0]?.fecha.toUTCString()||new Date().toUTCString();
await writeFile(path.join(root,'rss.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n <channel>\n  <title>Martín Fierro · MARTINFIERRO.ORG</title>\n  <link>${origin}/</link>\n  <description>Martín Fierro de José Hernández: poema completo, guías de estudio, revista cultural y ediciones en nueve idiomas.</description>\n  <language>es-AR</language>\n  <lastBuildDate>${ultima}</lastBuildDate>\n  <atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml"/>\n${items}\n </channel>\n</rss>\n`,'utf8');
// llms.txt
const secciones=['/','/leer/','/martin-fierro-resumen/','/personajes/','/consejos-martin-fierro/','/martin-fierro-frases/','/martin-fierro-preguntas-y-respuestas/','/que-es-un-gaucho/','/jose-hernandez/','/estudiantes/','/revista/','/biblioteca/','/archivo/','/cultura-gauchesca/','/novedades/','/indice-general/'];
const idiomas=['/en/','/it/','/pt/','/fr/','/de/','/ru/','/zh/','/ja/'];
const linea=u=>{const p=paginas.get(origin+u);return p?`- [${p.titulo}](${p.url})${p.desc?': '+p.desc:''}`:null;};
const llms=['# Martín Fierro · MARTINFIERRO.ORG','',`> ${paginas.get(origin+'/')?.desc||'Martín Fierro de José Hernández: poema completo y guías de estudio.'}`,'','## Secciones principales',...secciones.map(linea).filter(Boolean),'','## Otros idiomas',...idiomas.map(linea).filter(Boolean),'','## Archivos',`- [RSS](${origin}/rss.xml): últimas páginas publicadas o actualizadas`,`- [Sitemap XML](${origin}/sitemap.xml): todas las páginas indexables`,''].join('\n');
await writeFile(path.join(root,'llms.txt'),llms,'utf8');
console.log(`Archivos técnicos: rss.xml (${conFecha.length} entradas) y llms.txt (${secciones.length+idiomas.length} enlaces posibles).`);
