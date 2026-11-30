// Sección «Novedades» (pedido de Carlos, 21/11/2026).
// Noticias: notas propias escritas a partir de fuentes de prensa o estudios; cada una cita el medio con su enlace.
// Hoy no hay ninguna publicada: se agregan en `noticias` (más nueva primero) con fecha, título, resumen propio y fuente.
export const noticias:{fecha:string;titulo:string;resumen:string;href:string;fuente:string;fuenteHref:string}[]=[];
// Lo nuevo en el sitio: fechas tomadas del historial del repositorio (día en que se publicó cada página).
export const sitio=[
 {fecha:'2026-11-15',titulo:'¿Qué es un gaucho? Significado e historia',href:'/que-es-un-gaucho/',texto:'Qué significa la palabra, dónde vivía el gaucho, cómo trabajaba, qué vestía y comía, y por qué Martín Fierro lo convirtió en símbolo.'},
 {fecha:'2026-11-14',titulo:'Martín Fierro: preguntas y respuestas',href:'/martin-fierro-preguntas-y-respuestas/',texto:'Las dudas más comunes de estudiantes, desde de qué trata el poema hasta cómo termina, con el canto donde se puede comprobar cada respuesta.'},
 {fecha:'2026-11-14',titulo:'Frases célebres de Martín Fierro',href:'/martin-fierro-frases/',texto:'Las estrofas más citadas del poema, con el canto de donde salen y qué quieren decir.'},
 {fecha:'2026-11-14',titulo:'Los consejos, para escuchar',href:'/consejos-martin-fierro/',texto:'Los consejos de Martín Fierro a sus hijos ahora se pueden escuchar en voz alta desde el navegador.'},
 {fecha:'2026-11-13',titulo:'Edición en japonés',href:'/ja/',texto:'Una guía de lectura del poema en japonés, con los versos originales en español.'},
 {fecha:'2026-11-11',titulo:'Martín Fierro: resumen',href:'/martin-fierro-resumen/',texto:'El argumento de La ida y La vuelta, canto por canto, para leer antes o después del poema.'},
];
