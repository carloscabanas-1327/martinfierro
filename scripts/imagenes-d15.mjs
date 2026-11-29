// Directiva 15 (Parte A): genera las versiones publicadas de cada imagen a partir de originales/.
// Uso: node scripts/imagenes-d15.mjs  (no corre en el build; se corre al sumar o cambiar un original).
// Grandes (≥1000 px de ancho): -hero 16:9 (sin agrandar, máx. 1920), -1280, -640, -card, -thumb y -og-1200x630.jpg.
// Chicas (<1000 px): se publican tal cual en /img/<nombre>/<nombre>.webp (excepción: no hay original más grande).
import sharp from 'sharp';
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const ORIG='originales', DEST='public/img';
// Peso máximo en bytes (200 KB = 200 000 bytes).
const MAX={hero:200000,'1280':120000,'640':60000,card:50000,thumb:30000,og:300000,chica:200000};
async function ajustar(img,formato,max){
 for(let q=82;q>=40;q-=4){
  const b=await (formato==='jpg'?img.clone().jpeg({quality:q,mozjpeg:true}):img.clone().webp({quality:q,effort:6})).toBuffer();
  if(b.length<=max)return b;
 }
 throw new Error('no llega al peso máximo');
}
const archivos=(await readdir(ORIG)).filter(f=>/\.(webp|jpe?g|png)$/i.test(f)).sort();
for(const f of archivos){
 const nombre=f.replace(/\.[^.]+$/,'');
 const src=sharp(path.join(ORIG,f)).rotate();
 const {width:w,height:h}=await src.metadata();
 const dir=path.join(DEST,nombre); await mkdir(dir,{recursive:true});
 const out=[];
 if(w>=1000){
  const W=Math.min(w,1920), H=Math.round(W*9/16);
  const recorte=src.clone().resize(W,H,{fit:'cover',position:sharp.strategy.attention});
  const base=sharp(await recorte.clone().png().toBuffer());
  const vers=[['hero',W,H,'webp'],['1280',1280,720,'webp'],['640',640,360,'webp'],['card',640,360,'webp'],['thumb',480,270,'webp']];
  for(const [suf,vw,vh,fmt] of vers){
   if(vw>W)continue; // nunca se agranda
   const b=await ajustar(base.clone().resize(vw,vh),fmt,MAX[suf]);
   await writeFile(path.join(dir,`${nombre}-${suf}.${fmt}`),b); out.push(`${suf} ${vw}x${vh} ${b.length}`);
  }
  const OW=Math.min(w,1200), OH=Math.round(OW*630/1200); // nunca se agranda: si el original es más angosto, queda más chica
  const og=await ajustar(src.clone().resize(OW,OH,{fit:'cover',position:sharp.strategy.attention}),'jpg',MAX.og);
  await writeFile(path.join(dir,`${nombre}-og-1200x630.jpg`),og); out.push(`og ${og.length}`);
 }else{
  const b=await ajustar(src.clone(),'webp',MAX.chica);
  await writeFile(path.join(dir,`${nombre}.webp`),b); out.push(`chica ${w}x${h} ${b.length}`);
 }
 console.log(nombre,'·',out.join(' · '));
}
