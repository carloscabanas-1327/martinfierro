// Directiva 15 (Parte B, puntos 12 y 13): después de astro build, cada <img> de /img/ recibe
// width y height reales, srcset/sizes con las versiones 640, 1280 y hero, y decoding/loading.
// La imagen con fetchpriority="high" (la principal) no recibe loading="lazy".
import { readdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
let sharp=null;try{sharp=(await import('sharp')).default;}catch{console.warn('Imágenes /img/: sin sharp, no se ajustan las etiquetas.');process.exit(0);}
const root=path.resolve('dist');
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())out.push(...await walk(f));else if(e.name.endsWith('.html'))out.push(f);}return out;}
const existe=async f=>{try{await access(f);return true;}catch{return false;}};
const medidas=new Map();
async function medida(src){
 if(!medidas.has(src)){let m=null;const f=path.join(root,src);if(await existe(f)){const d=await sharp(f).metadata();m={w:d.width,h:d.height};}medidas.set(src,m);}
 return medidas.get(src);
}
let paginas=0,imagenes=0;
for(const file of await walk(root)){
 let html=await readFile(file,'utf8');
 const tags=[...new Set(html.match(/<img\b[^>]*\ssrc="\/img\/[^"]+"[^>]*>/g)||[])];
 if(!tags.length)continue;
 for(const tag of tags){
  const src=tag.match(/\ssrc="([^"?#]+)/)[1];
  const m=await medida(src); if(!m)continue;
  let t=tag.replace(/\s(width|height)="[^"]*"/g,'');
  t=t.replace(/^<img\b/,`<img width="${m.w}" height="${m.h}"`);
  const hero=src.match(/^\/img\/([^/]+)\/\1-hero\.webp$/);
  if(hero&&!/\ssrcset=/.test(t)){
   const n=hero[1],partes=[];
   for(const [suf,w] of [['640',640],['1280',1280]])if(w<m.w&&await existe(path.join(root,'img',n,`${n}-${suf}.webp`)))partes.push(`/img/${n}/${n}-${suf}.webp ${w}w`);
   partes.push(`${src} ${m.w}w`);
   t=t.replace(/^<img\b/,`<img srcset="${partes.join(', ')}"`);
   if(!/\ssizes=/.test(t))t=t.replace(/^<img\b/,`<img sizes="(max-width: 700px) 100vw, ${Math.min(m.w,1200)}px"`);
  }
  if(!/\sdecoding=/.test(t))t=t.replace(/^<img\b/,'<img decoding="async"');
  if(!/\sloading=/.test(t)&&!/\sfetchpriority="high"/.test(t))t=t.replace(/^<img\b/,'<img loading="lazy"');
  if(t!==tag){html=html.split(tag).join(t);imagenes++;}
 }
 await writeFile(file,html);paginas++;
}
console.log(`Imágenes /img/: ${imagenes} etiquetas ajustadas en ${paginas} páginas (medidas reales, srcset, decoding, loading).`);
