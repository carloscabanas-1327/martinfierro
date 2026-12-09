// Generate deterministic SEO assets from the actual built Astro pages.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');
const origin='https://martinfierro.org';
const adsenseScript='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2894588092621140" crossorigin="anonymous"></script>';
const excludes=new Set(['/404/']);
async function walk(dir){
 const entries=await readdir(dir,{withFileTypes:true});
 const out=[];
 for(const item of entries){
  const full=path.join(dir,item.name);
  if(item.isDirectory())out.push(...await walk(full));
  else if(item.isFile()&&item.name==='index.html')out.push(full);
 }
 return out;
}
const files=await walk(root);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const locations=[];
const pages=new Map(); // urlPath -> {lang, alternates:[{hreflang,href}]}
let errors=[];
for(const file of files){
 const rel=path.relative(root,path.dirname(file)).split(path.sep).join('/');
 const urlPath=rel?'/'+rel+'/':'/';
 if(excludes.has(urlPath))continue;
 const html=await readFile(file,'utf8');
 // Astro ya agregó sus estilos. El script de AdSense debe cerrar el head.
 if(!html.includes(adsenseScript)){
  await writeFile(file,html.replace('</head>',adsenseScript+'</head>'),'utf8');
 }
 if(/<meta\s+name=["']robots["'][^>]*noindex/i.test(html))continue;
 const canonical=(html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)/i)||[])[1];
 const expected=origin+urlPath;
 if(canonical!==expected)errors.push({urlPath,expected,canonical});
 const lang=(html.match(/<html\s+lang=["']([^"']+)/i)||[])[1];
 if(urlPath.startsWith('/en/')&&lang!=='en-US')errors.push({urlPath,issue:'English route missing en-US language',lang});
 if((urlPath==='/it/'||urlPath.startsWith('/it/'))&&lang!=='it-IT')errors.push({urlPath,issue:'Italian route missing it-IT language',lang});
 if((urlPath==='/pt/'||urlPath.startsWith('/pt/'))&&lang!=='pt-BR')errors.push({urlPath,issue:'Brazilian route missing pt-BR language',lang});
 if((urlPath==='/fr/'||urlPath.startsWith('/fr/'))&&lang!=='fr-FR')errors.push({urlPath,issue:'French route missing fr-FR language',lang});
 if((urlPath==='/de/'||urlPath.startsWith('/de/'))&&lang!=='de-DE')errors.push({urlPath,issue:'German route missing de-DE language',lang});
 if((urlPath==='/ru/'||urlPath.startsWith('/ru/'))&&lang!=='ru-RU')errors.push({urlPath,issue:'Russian route missing ru-RU language',lang});
 if((urlPath==='/zh/'||urlPath.startsWith('/zh/'))&&lang!=='zh-CN')errors.push({urlPath,issue:'Chinese route missing zh-CN language',lang});
 if((urlPath==='/ja/'||urlPath.startsWith('/ja/'))&&lang!=='ja-JP')errors.push({urlPath,issue:'Japanese route missing ja-JP language',lang});
 const alternates=[...html.matchAll(/<link\s+rel=["']alternate["']\s+hreflang=["']([^"']+)["']\s+href=["']([^"']+)["']/gi)].map(m=>({hreflang:m[1],href:m[2]}));
 const imagen=(html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)/i)||[])[1];
 const lastmod=(html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})/)||[])[1];
 if(!lastmod)errors.push({urlPath,issue:'missing dateModified (sitemap lastmod)'});
 pages.set(urlPath,{lang,alternates,lastmod,imagen:imagen&&imagen.startsWith('https://')?imagen.replaceAll('&amp;','&'):null});
 locations.push(expected);
}
// hreflang: cada destino debe existir, ser indexable, tener ese idioma y devolver el enlace.
let hreflangLinks=0;
for(const [urlPath,{alternates}] of pages){
 if(!alternates.length)continue;
 const self=alternates.find(a=>a.href===origin+urlPath);
 if(!self)errors.push({urlPath,issue:'hreflang set without self-reference'});
 for(const a of alternates){
  hreflangLinks++;
  if(!a.href.startsWith(origin+'/')){errors.push({urlPath,issue:'hreflang outside site',href:a.href});continue;}
  const target=a.href.slice(origin.length);
  const info=pages.get(target);
  if(!info){errors.push({urlPath,issue:'hreflang target missing or noindex',href:a.href});continue;}
  if(a.hreflang==='x-default')continue;
  if(info.lang!==a.hreflang)errors.push({urlPath,issue:'hreflang language mismatch',href:a.href,declared:a.hreflang,actual:info.lang});
  if(!info.alternates.some(b=>b.href===origin+urlPath))errors.push({urlPath,issue:'hreflang not reciprocal',href:a.href});
 }
}
if(errors.length){console.error('Invalid canonical, page language or hreflang',errors.slice(0,20));process.exit(1)}
// Sitemap ordenado: /sitemap.xml es un índice que apunta a un sitemap por idioma
// (/sitemap-es.xml, /sitemap-en.xml...). En cada uno, la portada del idioma va primero y
// el resto en orden de ruta con números naturales (canto-2 antes que canto-10).
// Cada URL lleva lastmod (dateModified del JSON-LD), sus hreflang y su imagen.
const idiomas=['es','en','it','pt','fr','de','ru','zh','ja'];
const idiomaDe=u=>{const p=u.slice(origin.length).split('/')[1];return idiomas.includes(p)&&p!=='es'?p:'es'};
const orden=(a,b)=>{const x=a.split('/'),y=b.split('/');for(let i=0;i<Math.min(x.length,y.length);i++){const c=x[i].localeCompare(y[i],'en',{numeric:true});if(c)return c}return x.length-y.length};
locations.sort(orden);
const entry=u=>{const info=pages.get(u.slice(origin.length))||{};const alts=info.alternates||[];const img=info.imagen?`<image:image><image:loc>${esc(info.imagen)}</image:loc></image:image>`:'';return `  <url><loc>${esc(u)}</loc><lastmod>${info.lastmod}</lastmod>${alts.map(a=>`<xhtml:link rel="alternate" hreflang="${esc(a.hreflang)}" href="${esc(a.href)}"/>`).join('')}${img}</url>`};
const cabecera='<?xml version="1.0" encoding="UTF-8"?>\n';
const indice=[];
for(const idioma of idiomas){
 const urls=locations.filter(u=>idiomaDe(u)===idioma);
 if(!urls.length)continue;
 const portada=idioma==='es'?origin+'/':origin+'/'+idioma+'/';
 urls.sort((a,b)=>(b===portada)-(a===portada)||orden(a,b));
 const nombre=`sitemap-${idioma}.xml`;
 await writeFile(path.join(root,nombre),cabecera+'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+urls.map(entry).join('\n')+'\n</urlset>\n','utf8');
 const ultima=urls.map(u=>pages.get(u.slice(origin.length)).lastmod).sort().at(-1);
 indice.push(`  <sitemap><loc>${origin}/${nombre}</loc><lastmod>${ultima}</lastmod></sitemap>`);
}
await writeFile(path.join(root,'sitemap.xml'),cabecera+'<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+indice.join('\n')+'\n</sitemapindex>\n','utf8');
await writeFile(path.join(root,'robots.txt'),`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,'utf8');
console.log(`SEO OK: ${locations.length} indexable URLs, canonical and language verified; ${hreflangLinks} hreflang links reciprocal; sitemap.xml (index of ${indice.length} language sitemaps) and robots.txt generated.`);
