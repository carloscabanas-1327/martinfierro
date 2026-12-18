// Artículos breves de la revista en los nueve idiomas: el facón y el ombú (Carlos, 2026-12-07).
// Texto base: el que mandó Carlos (zip «martin-fierro-paginas», 2026-12-05), con los versos del
// poema que nombran el facón (La ida VII y IX) y el ombú (La vuelta X), y preguntas frecuentes
// escritas desde el punto de vista del lector de cada idioma.
// Lo renderiza src/components/ArticuloRevista.astro; cada página es src/pages/<edición>/<revista>/<slug>/index.astro.
import type {ClaveEntidad} from './wikidata';
type Idioma='es'|'en'|'it'|'pt'|'fr'|'de'|'ru'|'zh'|'ja';
export type Articulo={
 idioma:Idioma; lang:string; ruta:string;
 title:string; description:string; eyebrow:string; h1:string; deck:string;
 revista:{label:string;href:string}; miga:string;
 imagen?:string; alt?:string;
 credito?:{texto:string;autor:string;archivo:string;licencia:string;licenciaUrl:string;cambios:string};
 // Opcionales (artículo documental de Hernández y la masonería): página sin indexar, párrafos con enlaces (HTML propio) y aviso de borrador.
 noindex?:boolean; html?:boolean; aviso?:string;
 // Respuesta breve y visible a la pregunta del título (con enlace a la fuente) bajo el subtítulo.
 respuesta?:{q:string;a:string;enlace:{t:string;href:string}};
 secciones:{t:string;p:string[];tabla?:{cabeceras:string[];filas:string[][]}}[];
 versos:{titulo:string;intro:string;despues:number;items:{parte:'ida'|'vuelta';canto:number;n:number;ref:string;comentario:string}[]};
 faq:{q:string;a:string}[];
 fuentes:{nombre:string;url:string}[];
 seguir:{t:string;href:string;lang?:string}[];
 sobre:ClaveEntidad[]; menciona:ClaveEntidad[];
};

const FACON_IMG='/img/facones-criollos-tres-tamanos/facones-criollos-tres-tamanos-hero.webp';
const OMBU_IMG='/img/ombu-barrancas-de-belgrano/ombu-barrancas-de-belgrano-hero.webp';
const FACON_FOTO={autor:'Dangelin5',archivo:'https://commons.wikimedia.org/wiki/File:Facones.JPG',licencia:'CC BY-SA 3.0',licenciaUrl:'https://creativecommons.org/licenses/by-sa/3.0/'};
const OMBU_FOTO={autor:'Benceno',archivo:'https://commons.wikimedia.org/wiki/File:Phytolacca_dioica_(omb%C3%BA)_2_Plaza_Barrancas,_Belgrano,_Buenos_Aires.jpg',licenciaUrl:'https://commons.wikimedia.org/wiki/Template:PD-self'};
const FACON_EXTERNAS=[
 {nombre:'Gustar · Knife making, art, and a gaucho tradition (Google Arts & Culture)',url:'https://artsandculture.google.com/story/knife-making-art-and-a-gaucho-tradition-gustar/SQUxgA6WJocv3g?hl=en'},
 {nombre:'Andrés Ramón Jacquelin · Artesanos, costumbres y mitos de una tradición que nació entre el fuego y el acero (La Nación, 2026)',url:'https://www.lanacion.com.ar/economia/campo/artesanos-costumbres-y-mitos-de-una-tradicion-que-nacio-entre-el-fuego-y-el-acero-nid05122026/'},
 {nombre:'La Nación · Facones, puñales y dagas (2001)',url:'https://www.lanacion.com.ar/economia/campo/facones-punales-y-dagas-nid196241/'},
];
const OMBU_EXTERNAS=[
 {nombre:'Jardín Botánico · Universidad de Málaga, Phytolacca dioica',url:'https://jardinbotanico.uma.es/jb-45-01/'},
 {nombre:'ArgentiNat · Phytolacca dioica',url:'https://www.argentinat.org/taxa/129582-Phytolacca-dioica'},
 {nombre:'Wikispecies · Phytolacca dioica',url:'https://species.wikimedia.org/wiki/Phytolacca_dioica'},
 {nombre:'Wikidata · Phytolacca dioica (Q937654)',url:'https://www.wikidata.org/wiki/Q937654'},
 {nombre:'Infocampo · Ombú: el «árbol» de la pampa que en realidad es una hierba gigante (2026)',url:'https://www.infocampo.com.ar/ombu-arbol-pampa-secretos/'},
];
// Versos citados (texto en español, tomado del corpus).
const V210={parte:'ida' as const,canto:7,n:210};
const V250={parte:'ida' as const,canto:9,n:250};
const V650={parte:'vuelta' as const,canto:10,n:650};
const SOBRE_FACON:ClaveEntidad[]=['facon'];
const MENC_FACON:ClaveEntidad[]=['el-gaucho-martin-fierro','jose-hernandez','gaucho','rio-de-la-plata'];
const SOBRE_OMBU:ClaveEntidad[]=['ombu'];
const MENC_OMBU:ClaveEntidad[]=['la-vuelta-de-martin-fierro','jose-hernandez','pampa','buenos-aires'];

export const facon:Record<Idioma,Articulo>={
 es:{idioma:'es',lang:'es-AR',ruta:'/revista/facon/',
  title:'El facón: el cuchillo del gaucho, su historia y Martín Fierro',
  description:'Herramienta de trabajo, objeto artesanal y presencia literaria: el cuchillo permite mirar la vida rural sin reducir al gaucho a una imagen de violencia.',
  eyebrow:'Revista cultural · Argentina',h1:'El cuchillo y el facón en la cultura gauchesca',
  deck:'Herramienta de trabajo, objeto artesanal y presencia literaria: el cuchillo permite mirar la vida rural sin reducir al gaucho a una imagen de violencia.',
  revista:{label:'Revista',href:'/revista/'},miga:'El facón',
  imagen:FACON_IMG,alt:'Tres facones criollos de distintos tamaños, con vainas y mangos de plata cincelada',
  credito:{texto:'tres facones criollos de distintos tamaños',...FACON_FOTO,cambios:'recorte horizontal del original'},
  secciones:[
   {t:'Una herramienta con muchas historias',p:['En la campaña rioplatense, los cuchillos sirvieron para preparar alimentos y realizar tareas vinculadas con el ganado y los materiales de trabajo. Sus formas y sus nombres variaron según la región, el momento y el uso. No hubo un único modelo de cuchillo para todos los habitantes del campo.']},
   {t:'¿Qué es un facón?',p:['Facón es una denominación asociada a cuchillos criollos de hoja larga, aunque las descripciones y clasificaciones no siempre coinciden. Conviene distinguir el objeto conservado en una colección de las generalizaciones sobre cómo lo llevaban o usaban los gauchos. Una hoja, un mango y una vaina pueden revelar elecciones prácticas y también el trabajo de sus artesanos.']},
   {t:'Trabajo, defensa y conflicto',p:['El cuchillo podía ser herramienta y también intervenir en enfrentamientos. Esas funciones no convierten la violencia en una característica esencial del gaucho: la vida rural estuvo atravesada por trabajo, desigualdades, vínculos familiares, obligaciones militares y decisiones individuales. Las personas y sus circunstancias fueron diversas.']},
   {t:'Leer Martín Fierro sin confundir literatura e historia',p:['En La ida, Hernández narra enfrentamientos en los que Fierro mata a un hombre afrodescendiente y luego a otro gaucho. Son escenas centrales para pensar violencia, responsabilidad y voz narrativa; no deben celebrarse como simples hazañas ni tomarse como prueba de la conducta de todos los gauchos. Conviene leer el texto completo y atender a cómo Fierro cuenta lo ocurrido.']},
   {t:'Un oficio que sigue cambiando',p:['La cuchillería actual incluye artesanos, coleccionistas y talleres con materiales y técnicas diversos. El facón que vemos hoy también forma parte de una tradición que selecciona y reinterpreta el pasado; no es necesariamente una reproducción exacta de un objeto del siglo XIX.']},
  ],
  versos:{titulo:'El facón en los versos de Hernández',despues:4,intro:'La palabra aparece varias veces en La ida, en los cantos VII, VIII y IX. Dos estrofas, tal como las publicamos en el texto completo:',items:[
   {...V210,ref:'El gaucho Martín Fierro, canto VII',comentario:'En la pelea con el moreno, Fierro describe su arma: un facón «con s», expresión que suele leerse como la guarnición en forma de ese que protege la mano, hecho «de lima de acero», es decir, con el acero de una lima. Es un detalle de oficio, dicho al pasar en medio de la escena más dura del poema.'},
   {...V250,ref:'El gaucho Martín Fierro, canto IX',comentario:'Ya perseguido por la partida, Fierro resume la vida del gaucho que anda fuera de la ley: sin más amparo que el cielo «ni otro amigo que el facón». Aquí el cuchillo es signo de soledad y desamparo antes que de bravura.'},
  ]},
  faq:[
   {q:'¿Qué diferencia hay entre un facón y un cuchillo criollo?',a:'Facón es el nombre que se da a los cuchillos criollos de hoja larga. Las clasificaciones de cuchilleros y coleccionistas no siempre coinciden en las medidas: todo facón es un cuchillo criollo, pero no todo cuchillo criollo es un facón.'},
   {q:'¿Qué quiere decir «un facón con s» en el Martín Fierro?',a:'Es un verso del canto VII de La ida. La «s» suele leerse como la guarnición en forma de ese que protege la mano; Fierro agrega que el facón era «de lima de acero», o sea, hecho con el acero de una lima.'},
   {q:'¿A quién mata Martín Fierro con el facón?',a:'En el canto VII mata al moreno, después de provocarlo en un baile insultando a su compañera; en el canto VIII mata a un gaucho que se hacía el guapo en un boliche. Son escenas para leer con mirada crítica, no hazañas para celebrar.'},
   {q:'¿El gaucho usaba el facón para pelear?',a:'Era ante todo una herramienta de trabajo: servía para comer, carnear y cortar cueros y tientos. También podía aparecer en peleas, pero reducir al gaucho a la violencia es una simplificación que la historia rural no sostiene.'},
  ],
  fuentes:[
   {nombre:'José Hernández · El gaucho Martín Fierro, canto VII',url:'/leer/ida/7/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, canto VIII',url:'/leer/ida/8/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, canto IX',url:'/leer/ida/9/'},
   ...FACON_EXTERNAS,
  ],
  seguir:[{t:'¿Qué es un gaucho?',href:'/que-es-un-gaucho/'},{t:'El ombú y su lugar en la cultura de la pampa',href:'/revista/ombu/'},{t:'Mate y cultura gauchesca',href:'/cultura-gauchesca/'},{t:'Revista cultural',href:'/revista/'}],
  sobre:SOBRE_FACON,menciona:MENC_FACON},

 en:{idioma:'en',lang:'en-US',ruta:'/en/magazine/facon/',
  title:'The Facón: the Gaucho Knife in History and in Martín Fierro',
  description:'A rural tool, an artisan object and a literary image: the gaucho knife and the facón, without reducing gaucho culture to violence.',
  eyebrow:'Cultural magazine · Argentina',h1:'The gaucho knife and facón: work, conflict and tradition',
  deck:'A rural tool, an artisan object and a literary image: the knife offers a way into gaucho culture without reducing it to violence.',
  revista:{label:'Cultural magazine',href:'/en/magazine/'},miga:'The facón',
  imagen:FACON_IMG,alt:'Three criollo knives of different sizes, with chased silver sheaths and handles',
  credito:{texto:'three criollo knives of different sizes',...FACON_FOTO,cambios:'horizontal crop of the original'},
  secciones:[
   {t:'A tool with many histories',p:['Knives served everyday work, including food preparation and tasks connected with livestock. Shapes and names varied across regions and periods; there was no single knife used by everyone in the countryside.']},
   {t:'What is a facón?',p:['Facón is a name associated with long-bladed criollo knives. Definitions and classifications vary. Handles, blades and sheaths also tell us about craftsmanship and the materials available to their makers.']},
   {t:'Reading violence critically',p:['A knife could be a tool or appear in a confrontation. In The Gaucho Martín Fierro, Fierro describes killing an Afro-Argentine man and later another gaucho. These scenes call for attention to violence and responsibility, not celebration as simple acts of heroism. Fierro’s account is literature, not a statistical portrait of rural people.']},
   {t:'A living craft',p:['Contemporary knife makers and collectors reinterpret traditions in changing materials and forms. A modern object should not automatically be treated as an exact copy of a nineteenth-century one.']},
  ],
  versos:{titulo:'The facón in Hernández’s verses',despues:3,intro:'The word appears several times in the first part of the poem, in cantos VII, VIII and IX. Two stanzas, in the original Spanish:',items:[
   {...V210,ref:'El gaucho Martín Fierro, canto VII',comentario:'During the fight with the Black man (el moreno), Fierro describes his weapon: a facón “con s”, usually read as a knife with an S-shaped guard, made “de lima de acero”, that is, from the steel of a file. It is a craftsman’s detail, dropped in the middle of the poem’s harshest scene.'},
   {...V250,ref:'El gaucho Martín Fierro, canto IX',comentario:'Hunted by the police patrol, Fierro sums up the life of the outlawed gaucho: no shelter but the sky “and no other friend than the facón”. Here the knife stands for loneliness and helplessness rather than bravery.'},
  ]},
  faq:[
   {q:'What is a facón?',a:'A facón is a long-bladed criollo knife from the countryside of the Río de la Plata region, in Argentina, Uruguay and southern Brazil. Artisans still make them today. Collectors and knife makers do not always agree on exact sizes.'},
   {q:'How do you pronounce facón, and where does the word come from?',a:'Say fah-KON, with the stress on the last syllable, as the written accent shows. The word comes from faca, “knife” (in Spanish, a large knife), with the augmentative ending -ón.'},
   {q:'Why does Martín Fierro fight with a knife?',a:'In the poem, Fierro is a man pushed outside the law after years of forced service on the frontier. His knife fights in cantos VII and VIII are told in his own voice; the poem invites reflection on violence and responsibility, not a portrait of every gaucho.'},
  ],
  fuentes:[
   {nombre:'José Hernández · El gaucho Martín Fierro, canto VII (Spanish)',url:'/leer/ida/7/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, canto VIII (Spanish)',url:'/leer/ida/8/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, canto IX (Spanish)',url:'/leer/ida/9/'},
   ...FACON_EXTERNAS,
  ],
  seguir:[{t:'What is a gaucho?',href:'/en/what-is-a-gaucho/'},{t:'The ombú and the landscape of the pampas',href:'/en/magazine/ombu/'},{t:'What is yerba mate?',href:'/en/magazine/yerba-mate/'},{t:'Cultural magazine',href:'/en/magazine/'}],
  sobre:SOBRE_FACON,menciona:MENC_FACON},

 it:{idioma:'it',lang:'it-IT',ruta:'/it/rivista/facon/',
  title:'Il facón: il coltello del gaucho nella storia e nel Martín Fierro',
  description:'Strumento di lavoro, oggetto artigianale e immagine letteraria: il coltello e il facón nella cultura gauchesca, oltre lo stereotipo della violenza.',
  eyebrow:'Rivista culturale · Argentina',h1:'Il coltello e il facón nella cultura gauchesca',
  deck:'Uno strumento di lavoro, un oggetto artigianale e un’immagine letteraria: il coltello racconta più di uno stereotipo.',
  revista:{label:'Rivista',href:'/it/rivista/'},miga:'Il facón',
  imagen:FACON_IMG,alt:'Tre facón criolli di varie dimensioni, con foderi e manici in argento cesellato',
  credito:{texto:'tre facón criolli di varie dimensioni',...FACON_FOTO,cambios:'ritaglio orizzontale dell’originale'},
  secciones:[
   {t:'Uno strumento, molte storie',p:['Nelle campagne rioplatensi i coltelli servivano a preparare il cibo e a svolgere lavori legati al bestiame. Forme e nomi cambiavano secondo il luogo e l’epoca: non esisteva un unico modello per tutti.']},
   {t:'Che cos’è un facón?',p:['Il termine indica coltelli criolli associati a una lama lunga, ma le classificazioni non sono sempre concordi. Lama, manico e fodero raccontano anche il lavoro degli artigiani e i materiali disponibili.']},
   {t:'La violenza nel poema',p:['Nella prima parte di Martín Fierro il protagonista racconta di aver ucciso un uomo afrodiscendente e poi un altro gaucho. Sono episodi da leggere criticamente, senza celebrarli come semplici imprese eroiche. La voce di Fierro non descrive automaticamente ogni abitante della campagna.']},
   {t:'Una tradizione viva',p:['Oggi artigiani e collezionisti reinterpretano questa eredità. Un coltello moderno non è necessariamente la copia esatta di un oggetto ottocentesco.']},
  ],
  versos:{titulo:'Il facón nei versi di Hernández',despues:3,intro:'La parola compare più volte nella prima parte del poema, nei canti VII, VIII e IX. Due strofe, nell’originale spagnolo:',items:[
   {...V210,ref:'El gaucho Martín Fierro, canto VII',comentario:'Nel duello con il moreno, Fierro descrive la sua arma: un facón «con s», di solito inteso come coltello con l’elsa a forma di esse, fatto «de lima de acero», cioè con l’acciaio di una lima. Un dettaglio da artigiano, detto di passaggio nella scena più dura del poema.'},
   {...V250,ref:'El gaucho Martín Fierro, canto IX',comentario:'Braccato dalla pattuglia, Fierro riassume la vita del gaucho fuorilegge: nessun riparo se non il cielo «né altro amico che il facón». Qui il coltello è segno di solitudine e abbandono, più che di coraggio.'},
  ]},
  faq:[
   {q:'Che cos’è un facón?',a:'È un coltello criollo a lama lunga, tipico delle campagne del Río de la Plata: Argentina, Uruguay e Brasile meridionale. Ancora oggi lo fabbricano artigiani specializzati; sulle misure esatte, però, coltellinai e collezionisti non sempre concordano.'},
   {q:'Come si pronuncia facón?',a:'Con l’accento sull’ultima sillaba, come indica la grafia: fa-CÓN. La parola deriva da faca, «coltello» (in spagnolo, un coltello grande), con il suffisso accrescitivo -ón, simile all’italiano -one.'},
   {q:'Dove compare il facón nel Martín Fierro?',a:'Nella prima parte, El gaucho Martín Fierro: soprattutto nei canti VII e VIII, con i due duelli, e nel canto IX, dove il coltello è l’unico amico del gaucho perseguitato.'},
  ],
  fuentes:[
   {nombre:'José Hernández · El gaucho Martín Fierro, canto VII (in spagnolo)',url:'/leer/ida/7/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, canto VIII (in spagnolo)',url:'/leer/ida/8/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, canto IX (in spagnolo)',url:'/leer/ida/9/'},
   ...FACON_EXTERNAS,
  ],
  seguir:[{t:'Il gaucho',href:'/it/il-gaucho/'},{t:'L’ombú e il paesaggio della pampa',href:'/it/rivista/ombu/'},{t:'La pulpería',href:'/it/rivista/pulperie/'},{t:'Rivista culturale',href:'/it/rivista/'}],
  sobre:SOBRE_FACON,menciona:MENC_FACON},

 pt:{idioma:'pt',lang:'pt-BR',ruta:'/pt/revista/facon/',
  title:'O facón: a faca do gaúcho na história e em Martín Fierro',
  description:'Ferramenta de trabalho, objeto artesanal e imagem literária: a faca e o facón na cultura gaúcha do Prata, sem reduzir o gaúcho à violência.',
  eyebrow:'Revista cultural · O mundo do gaúcho',h1:'A faca e o facón na cultura gaúcha',
  deck:'Ferramenta de trabalho, objeto artesanal e imagem literária: a faca revela mais do que um estereótipo.',
  revista:{label:'Revista',href:'/pt/revista/'},miga:'O facón',
  imagen:FACON_IMG,alt:'Três facones crioulos de tamanhos diferentes, com bainhas e cabos de prata cinzelada',
  credito:{texto:'três facones crioulos de tamanhos diferentes',...FACON_FOTO,cambios:'recorte horizontal do original'},
  secciones:[
   {t:'Uma ferramenta, muitas histórias',p:['No campo do Rio da Prata, facas eram usadas no preparo de alimentos e em tarefas ligadas ao gado. Formas e nomes variavam conforme a região e a época; não havia um modelo único.']},
   {t:'O que é um facón?',p:['O nome se associa a facas crioulas de lâmina longa, embora as classificações variem. Lâmina, cabo e bainha também revelam os materiais e os saberes dos artesãos.','Mantemos a palavra espanhola facón porque, no português do Brasil, facão costuma designar outra ferramenta: a lâmina larga de roçar mato.']},
   {t:'Violência e literatura',p:['Na primeira parte de Martín Fierro, o protagonista narra a morte de um homem afrodescendente e depois de outro gaúcho. Esses episódios pedem leitura crítica, não celebração como simples feitos heroicos. A voz do personagem não representa todos os trabalhadores rurais.']},
   {t:'Uma tradição viva',p:['Artesãos e colecionadores atuais reinterpretam essa herança. Um objeto moderno não é necessariamente uma cópia fiel de uma peça do século XIX.']},
  ],
  versos:{titulo:'O facón nos versos de Hernández',despues:3,intro:'A palavra aparece várias vezes na primeira parte do poema, nos cantos VII, VIII e IX. Duas estrofes, no original:',items:[
   {...V210,ref:'El gaucho Martín Fierro, canto VII',comentario:'Na briga com o moreno, Fierro descreve sua arma: um facón «con s», expressão que costuma ser lida como a guarda em forma de esse que protege a mão, feito «de lima de acero», isto é, com o aço de uma lima. É um detalhe de ofício, dito de passagem na cena mais dura do poema.'},
   {...V250,ref:'El gaucho Martín Fierro, canto IX',comentario:'Já perseguido pela polícia rural, Fierro resume a vida do gaúcho fora da lei: sem outro amparo que o céu «nem outro amigo que o facón». Aqui a faca é sinal de solidão e desamparo, mais do que de valentia.'},
  ]},
  faq:[
   {q:'O facón é a mesma coisa que a faca gaúcha?',a:'São parentes. O facón rio-platense e a faca de lida usada no Rio Grande do Sul pertencem à mesma cultura campeira do Pampa. Facón é a palavra espanhola para a faca crioula de lâmina longa.'},
   {q:'Por que não chamar o facón de facão?',a:'Porque, no Brasil, facão costuma ser a ferramenta de lâmina larga para roçar mato, que é outro objeto. Por isso usamos a palavra original, facón.'},
   {q:'Onde o facón aparece em Martín Fierro?',a:'Na primeira parte, El gaucho Martín Fierro: nos cantos VII e VIII, com as duas brigas, e no canto IX, em que a faca é o único amigo do gaúcho perseguido.'},
  ],
  fuentes:[
   {nombre:'José Hernández · El gaucho Martín Fierro, canto VII (em espanhol)',url:'/leer/ida/7/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, canto VIII (em espanhol)',url:'/leer/ida/8/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, canto IX (em espanhol)',url:'/leer/ida/9/'},
   ...FACON_EXTERNAS,
  ],
  seguir:[{t:'O umbu e a paisagem dos pampas',href:'/pt/revista/umbu/'},{t:'Chimarrão: a erva que une o Pampa',href:'/pt/revista/chimarrao/'},{t:'Personagens de Martín Fierro',href:'/pt/personagens/'},{t:'Revista cultural',href:'/pt/revista/'}],
  sobre:SOBRE_FACON,menciona:MENC_FACON},

 fr:{idioma:'fr',lang:'fr-FR',ruta:'/fr/revue/facon/',
  title:'Le facón : le couteau du gaucho dans l’histoire et dans Martín Fierro',
  description:'Outil rural, objet artisanal et image littéraire : le couteau et le facón dans la culture gauchesque, sans réduire le gaucho à la violence.',
  eyebrow:'Revue culturelle · Argentine',h1:'Le couteau et le facón dans la culture gauchesque',
  deck:'Outil rural, objet artisanal et image littéraire : le couteau raconte bien davantage qu’un stéréotype.',
  revista:{label:'Revue',href:'/fr/revue/'},miga:'Le facón',
  imagen:FACON_IMG,alt:'Trois facóns créoles de différentes tailles, aux fourreaux et manches d’argent ciselé',
  credito:{texto:'trois facóns créoles de différentes tailles',...FACON_FOTO,cambios:'recadrage horizontal de l’original'},
  secciones:[
   {t:'Un outil, plusieurs histoires',p:['Dans les campagnes du Río de la Plata, les couteaux servaient à préparer les aliments et à accomplir des tâches liées au bétail. Les formes et les noms variaient selon les régions et les époques.']},
   {t:'Qu’est-ce qu’un facón ?',p:['Le terme désigne des couteaux créoles associés à une longue lame, mais les classifications varient. La lame, le manche et le fourreau témoignent aussi du savoir-faire des artisans.']},
   {t:'Lire la violence',p:['Dans la première partie de Martín Fierro, le personnage raconte avoir tué un homme afrodescendant puis un autre gaucho. Ces scènes demandent une lecture critique, non une célébration héroïque. Sa voix littéraire ne représente pas tous les habitants des campagnes.']},
   {t:'Une tradition vivante',p:['Artisans et collectionneurs réinterprètent aujourd’hui cet héritage. Un objet moderne n’est pas nécessairement une reproduction exacte d’une pièce du XIXe siècle.']},
  ],
  versos:{titulo:'Le facón dans les vers de Hernández',despues:3,intro:'Le mot revient plusieurs fois dans la première partie du poème, aux chants VII, VIII et IX. Deux strophes, dans l’original espagnol :',items:[
   {...V210,ref:'El gaucho Martín Fierro, chant VII',comentario:'Pendant le duel avec le Noir (el moreno), Fierro décrit son arme : un facón « con s », que l’on comprend en général comme un couteau à garde en forme de S, fait « de lima de acero », c’est-à-dire avec l’acier d’une lime. Un détail d’artisan, glissé au cœur de la scène la plus dure du poème.'},
   {...V250,ref:'El gaucho Martín Fierro, chant IX',comentario:'Traqué par la police rurale, Fierro résume la vie du gaucho hors-la-loi : pas d’autre abri que le ciel « ni d’autre ami que le facón ». Le couteau dit ici la solitude et l’abandon plus que la bravoure.'},
  ]},
  faq:[
   {q:'Qu’est-ce qu’un facón ?',a:'C’est un couteau créole à longue lame, propre aux campagnes du Río de la Plata : Argentine, Uruguay et sud du Brésil. Des artisans en fabriquent encore aujourd’hui ; couteliers et collectionneurs ne s’accordent pas toujours sur les dimensions exactes.'},
   {q:'Comment prononce-t-on facón ?',a:'L’accent tonique tombe sur la dernière syllabe, comme l’indique l’accent écrit : fa-CONE. Le mot vient de faca, « couteau » (en espagnol, un grand couteau), avec le suffixe augmentatif -ón.'},
   {q:'Où le facón apparaît-il dans Martín Fierro ?',a:'Dans la première partie, El gaucho Martín Fierro : surtout aux chants VII et VIII, avec les deux duels, et au chant IX, où le couteau est le seul ami du gaucho poursuivi.'},
  ],
  fuentes:[
   {nombre:'José Hernández · El gaucho Martín Fierro, chant VII (en espagnol)',url:'/leer/ida/7/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, chant VIII (en espagnol)',url:'/leer/ida/8/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, chant IX (en espagnol)',url:'/leer/ida/9/'},
   ...FACON_EXTERNAS,
  ],
  seguir:[{t:'L’ombú et le paysage de la pampa',href:'/fr/revue/ombu/'},{t:'Le maté, boisson de la pampa',href:'/fr/revue/mate/'},{t:'Les personnages de Martín Fierro',href:'/fr/personnages/'},{t:'Revue culturelle',href:'/fr/revue/'}],
  sobre:SOBRE_FACON,menciona:MENC_FACON},

 de:{idioma:'de',lang:'de-DE',ruta:'/de/magazin/facon/',
  title:'Der Facón: das Messer des Gaucho in Geschichte und in Martín Fierro',
  description:'Werkzeug, Handwerksstück und literarisches Bild: Messer und Facón in der Gaucho-Kultur, ohne den Gaucho auf Gewalt zu reduzieren.',
  eyebrow:'Kulturmagazin · Argentinien',h1:'Messer und Facón in der Gaucho-Kultur',
  deck:'Werkzeug, Handwerksstück und literarisches Bild: Das Messer erzählt mehr als ein Klischee.',
  revista:{label:'Magazin',href:'/de/magazin/'},miga:'Der Facón',
  imagen:FACON_IMG,alt:'Drei kreolische Facón-Messer in verschiedenen Größen mit ziselierten Silberscheiden und -griffen',
  credito:{texto:'drei kreolische Facón-Messer in verschiedenen Größen',...FACON_FOTO,cambios:'Querformat-Ausschnitt des Originals'},
  secciones:[
   {t:'Ein Werkzeug mit vielen Geschichten',p:['Auf dem Land am Río de la Plata dienten Messer der Nahrungszubereitung und Arbeiten rund um das Vieh. Formen und Bezeichnungen unterschieden sich nach Region und Zeit.']},
   {t:'Was ist ein Facón?',p:['Facón bezeichnet kreolische Messer, die mit einer langen Klinge verbunden werden; die Einteilungen sind nicht einheitlich. Klinge, Griff und Scheide erzählen auch von Materialien und handwerklichem Können.']},
   {t:'Gewalt kritisch lesen',p:['Im ersten Teil von Martín Fierro erzählt der Protagonist, wie er einen Mann afrikanischer Herkunft und später einen anderen Gaucho tötet. Diese Szenen verlangen eine kritische Lektüre statt einfacher Heldenverehrung. Seine literarische Stimme steht nicht für alle Landbewohner.']},
   {t:'Lebendige Tradition',p:['Handwerker und Sammler deuten dieses Erbe heute neu. Ein modernes Messer ist nicht automatisch eine genaue Kopie eines Stücks aus dem 19. Jahrhundert.']},
  ],
  versos:{titulo:'Der Facón in Hernández’ Versen',despues:3,intro:'Das Wort kommt im ersten Teil des Gedichts mehrmals vor, in den Gesängen VII, VIII und IX. Zwei Strophen im spanischen Original:',items:[
   {...V210,ref:'El gaucho Martín Fierro, Gesang VII',comentario:'Im Kampf mit dem Schwarzen (el moreno) beschreibt Fierro seine Waffe: einen Facón »con s«, meist verstanden als Messer mit S-förmiger Parierstange, gemacht »de lima de acero«, also aus dem Stahl einer Feile. Ein handwerkliches Detail, beiläufig erwähnt in der härtesten Szene des Gedichts.'},
   {...V250,ref:'El gaucho Martín Fierro, Gesang IX',comentario:'Von der Landpolizei gejagt, fasst Fierro das Leben des geächteten Gaucho zusammen: kein Schutz außer dem Himmel »und kein anderer Freund als der Facón«. Das Messer steht hier eher für Einsamkeit und Verlassenheit als für Tapferkeit.'},
  ]},
  faq:[
   {q:'Was ist ein Facón?',a:'Ein kreolisches Messer mit langer Klinge aus dem ländlichen Raum am Río de la Plata, also in Argentinien, Uruguay und Südbrasilien. Kunsthandwerker stellen es bis heute her; über die genauen Maße sind sich Messermacher und Sammler nicht immer einig.'},
   {q:'Wie spricht man Facón aus?',a:'Mit Betonung auf der letzten Silbe, wie der Akzent zeigt: fa-KÓN. Das Wort kommt von faca, »Messer« (im Spanischen ein großes Messer), mit der vergrößernden Endung -ón.'},
   {q:'Wo kommt der Facón in Martín Fierro vor?',a:'Im ersten Teil, El gaucho Martín Fierro: vor allem in den Gesängen VII und VIII mit den beiden Zweikämpfen und in Gesang IX, wo das Messer der einzige Freund des verfolgten Gaucho ist.'},
  ],
  fuentes:[
   {nombre:'José Hernández · El gaucho Martín Fierro, Gesang VII (spanisch)',url:'/leer/ida/7/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, Gesang VIII (spanisch)',url:'/leer/ida/8/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, Gesang IX (spanisch)',url:'/leer/ida/9/'},
   ...FACON_EXTERNAS,
  ],
  seguir:[{t:'Der Ombú und die Landschaft der Pampa',href:'/de/magazin/ombu/'},{t:'Mate, das Getränk der Pampa',href:'/de/magazin/mate/'},{t:'Die Figuren von Martín Fierro',href:'/de/figuren/'},{t:'Kulturmagazin',href:'/de/magazin/'}],
  sobre:SOBRE_FACON,menciona:MENC_FACON},

 ru:{idioma:'ru',lang:'ru-RU',ruta:'/ru/zhurnal/fakon/',
  title:'Факон: нож гаучо в истории и в поэме «Мартин Фьерро»',
  description:'Рабочий инструмент, изделие мастера и литературный образ: нож и факон в культуре гаучо без сведения её к насилию.',
  eyebrow:'Культурный журнал · Аргентина',h1:'Нож и факон в культуре гаучо',
  deck:'Рабочий инструмент, изделие мастера и литературный образ: нож рассказывает больше, чем привычный стереотип.',
  revista:{label:'Журнал',href:'/ru/zhurnal/'},miga:'Факон',
  imagen:FACON_IMG,alt:'Три креольских ножа-факона разного размера с чеканными серебряными ножнами и рукоятями',
  credito:{texto:'три креольских ножа-факона разного размера',...FACON_FOTO,cambios:'кадрирование оригинала по горизонтали'},
  secciones:[
   {t:'Инструмент и повседневность',p:['В сельских районах Рио-де-ла-Платы ножи использовали при приготовлении пищи и работе со скотом. Их формы и названия менялись в зависимости от места и эпохи.']},
   {t:'Что такое факон?',p:['Словом facón называют креольские ножи, связанные с длинным клинком; классификации различаются. Клинок, рукоять и ножны свидетельствуют также о материалах и мастерстве изготовителей.']},
   {t:'Насилие в литературе',p:['В первой части «Мартина Фьерро» герой рассказывает, как убил человека африканского происхождения, а затем другого гаучо. Эти эпизоды требуют критического чтения, а не простого прославления. Голос персонажа не представляет всех сельских жителей.']},
   {t:'Живая традиция',p:['Современные мастера и коллекционеры переосмысляют это наследие. Современный нож не обязательно является точной копией предмета XIX века.']},
  ],
  versos:{titulo:'Факон в стихах Эрнандеса',despues:3,intro:'Слово несколько раз встречается в первой части поэмы, в песнях VII, VIII и IX. Две строфы в испанском оригинале:',items:[
   {...V210,ref:'El gaucho Martín Fierro, песнь VII',comentario:'В поединке с чернокожим (el moreno) Фьерро описывает своё оружие: факон «con s», что обычно понимают как нож с S-образной гардой, сделанный «de lima de acero», то есть из стали напильника. Это деталь ремесла, брошенная мимоходом в самой жёсткой сцене поэмы.'},
   {...V250,ref:'El gaucho Martín Fierro, песнь IX',comentario:'Преследуемый сельской полицией, Фьерро подводит итог жизни гаучо вне закона: никакой защиты, кроме неба, «и другого друга, кроме факона». Нож здесь знак одиночества и беззащитности, а не удали.'},
  ]},
  faq:[
   {q:'Что такое факон?',a:'Это креольский нож с длинным клинком из сельских районов Рио-де-ла-Платы: Аргентины, Уругвая и юга Бразилии. Мастера делают такие ножи и сегодня; о точных размерах ножовщики и коллекционеры не всегда согласны.'},
   {q:'Как произносится слово facón?',a:'С ударением на последнем слоге, как показывает знак ударения: фа-КОН. Слово происходит от faca, «нож» (в испанском — большой нож), с увеличительным суффиксом -ón.'},
   {q:'Где факон появляется в «Мартине Фьерро»?',a:'В первой части, El gaucho Martín Fierro: прежде всего в песнях VII и VIII, где описаны два поединка, и в песни IX, где нож оказывается единственным другом преследуемого гаучо.'},
  ],
  fuentes:[
   {nombre:'José Hernández · El gaucho Martín Fierro, песнь VII (по-испански)',url:'/leer/ida/7/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, песнь VIII (по-испански)',url:'/leer/ida/8/'},
   {nombre:'José Hernández · El gaucho Martín Fierro, песнь IX (по-испански)',url:'/leer/ida/9/'},
   ...FACON_EXTERNAS,
  ],
  seguir:[{t:'Омбу и ландшафт пампы',href:'/ru/zhurnal/ombu/'},{t:'Мате, напиток пампы',href:'/ru/zhurnal/mate/'},{t:'Персонажи «Мартина Фьерро»',href:'/ru/personazhi/'},{t:'Культурный журнал',href:'/ru/zhurnal/'}],
  sobre:SOBRE_FACON,menciona:MENC_FACON},

 zh:{idioma:'zh',lang:'zh-CN',ruta:'/zh/zazhi/facon/',
  title:'法孔刀：高乔人的刀在历史与《马丁·菲耶罗》中的形象',
  description:'从劳动工具、手工艺品到文学意象：高乔文化中的刀与法孔刀，不把高乔人简化为暴力的形象。',
  eyebrow:'文化杂志 · 阿根廷',h1:'高乔文化中的刀与法孔刀',
  deck:'从劳动工具、手工艺品到文学意象：一把刀呈现的不只是刻板印象。',
  revista:{label:'文化杂志',href:'/zh/zazhi/'},miga:'法孔刀',
  imagen:FACON_IMG,alt:'三把大小不同的克里奥尔法孔刀，刀鞘和刀柄为錾花银饰',
  credito:{texto:'三把大小不同的克里奥尔法孔刀',...FACON_FOTO,cambios:'原图横向裁切'},
  secciones:[
   {t:'一件工具，多种历史',p:['在拉普拉塔河流域的乡村，刀被用于准备食物以及与牲畜有关的工作。形制和名称随地区与时代而变化，并不存在适用于所有人的单一款式。']},
   {t:'什么是法孔刀？',p:['Facón一词常与长刃的克里奥尔刀具相联系，但具体分类并不完全一致。刀刃、刀柄和刀鞘也反映了工匠的技艺与可用材料。']},
   {t:'批判性地阅读暴力',p:['在《马丁·菲耶罗》第一部中，主人公讲述自己杀死一名非洲裔男子，后来又杀死另一名高乔人。这些情节需要批判性阅读，不应简单歌颂为英雄事迹。人物的文学声音不能代表所有乡村居民。']},
   {t:'延续中的传统',p:['当代工匠与收藏者不断重新诠释这一传统。现代刀具不一定是十九世纪物件的精确复制品。']},
  ],
  versos:{titulo:'埃尔南德斯诗句中的法孔刀',despues:3,intro:'这个词在长诗第一部的第七、第八和第九章中多次出现。以下两节为西班牙语原文：',items:[
   {...V210,ref:'El gaucho Martín Fierro，第七章',comentario:'在与黑人（el moreno）决斗时，菲耶罗描述了自己的武器：一把“con s”的法孔刀，通常理解为护手呈S形的刀，由“de lima de acero”，即锉刀的钢打制而成。这是一个工艺细节，在全诗最残酷的场面中顺带提及。'},
   {...V250,ref:'El gaucho Martín Fierro，第九章',comentario:'被乡村警察追捕的菲耶罗概括了亡命高乔人的生活：除了天空没有庇护，“除了法孔刀没有别的朋友”。在这里，刀象征的是孤独与无助，而不是勇猛。'},
  ]},
  faq:[
   {q:'法孔刀是什么样的刀？',a:'法孔刀（facón）是拉普拉塔河流域乡村的一种长刃克里奥尔刀，流行于阿根廷、乌拉圭和巴西南部。今天仍有工匠制作；至于确切尺寸，制刀人和收藏者的说法并不完全一致。'},
   {q:'“facón”这个词是什么意思？',a:'它来自faca一词（意为“刀”，在西班牙语中指大型刀），加上表示“大”的后缀-ón，重音在最后一个音节。本站中文译作“法孔刀”。'},
   {q:'法孔刀在《马丁·菲耶罗》的哪些地方出现？',a:'在第一部《高乔人马丁·菲耶罗》中：主要是描写两场决斗的第七章和第八章，以及第九章，那里刀成了被追捕的高乔人唯一的朋友。'},
  ],
  fuentes:[
   {nombre:'José Hernández · El gaucho Martín Fierro，第七章（西班牙语）',url:'/leer/ida/7/'},
   {nombre:'José Hernández · El gaucho Martín Fierro，第八章（西班牙语）',url:'/leer/ida/8/'},
   {nombre:'José Hernández · El gaucho Martín Fierro，第九章（西班牙语）',url:'/leer/ida/9/'},
   ...FACON_EXTERNAS,
  ],
  seguir:[{t:'翁布树与潘帕斯的风景',href:'/zh/zazhi/ombu/'},{t:'马黛茶，潘帕斯的饮品',href:'/zh/zazhi/mate/'},{t:'《马丁·菲耶罗》中的人物',href:'/zh/renwu/'},{t:'文化杂志',href:'/zh/zazhi/'}],
  sobre:SOBRE_FACON,menciona:MENC_FACON},

 ja:{idioma:'ja',lang:'ja-JP',ruta:'/ja/zasshi/facon/',
  title:'ファコン：ガウチョのナイフの歴史と『マルティン・フィエロ』',
  description:'仕事道具、職人の作品、文学上のイメージ。ガウチョ文化のナイフとファコンを、暴力の固定観念だけに還元せずに紹介します。',
  eyebrow:'文化マガジン · アルゼンチン',h1:'ガウチョ文化のナイフとファコン',
  deck:'仕事道具、職人の作品、文学上のイメージ。ナイフからは、固定観念だけでは見えない歴史が見えてきます。',
  revista:{label:'文化マガジン',href:'/ja/zasshi/'},miga:'ファコン',
  imagen:FACON_IMG,alt:'大きさの異なる3本のクリオージョのファコン。鞘と柄は彫金を施した銀製',
  credito:{texto:'大きさの異なる3本のクリオージョのファコン',...FACON_FOTO,cambios:'原画像を横長にトリミング'},
  secciones:[
   {t:'一つの道具、さまざまな歴史',p:['ラプラタ川流域の農村では、ナイフは食事の準備や家畜に関わる仕事に使われました。形や呼び名は地域と時代によって異なり、全員に共通する一種類があったわけではありません。']},
   {t:'ファコンとは',p:['ファコン（facón）は、長い刃を持つクリオージョのナイフと結び付けられる呼び名です。ただし分類には違いがあります。刃、柄、鞘は、材料や職人の技術も伝えています。']},
   {t:'暴力を批判的に読む',p:['『マルティン・フィエロ』第一部で、主人公はアフリカ系の男性を殺し、その後別のガウチョも殺したと語ります。これらは単純な英雄譚として称賛せず、暴力と責任を考えながら読むべき場面です。登場人物の声は農村の人々全体を代表しません。']},
   {t:'生き続ける伝統',p:['現代の職人や収集家は、この遺産をそれぞれに受け継いでいます。現在のナイフが必ずしも19世紀の品の正確な複製とは限りません。']},
  ],
  versos:{titulo:'エルナンデスの詩句に現れるファコン',despues:3,intro:'この言葉は詩の第一部、第7歌・第8歌・第9歌に何度も登場します。スペイン語原文から2つの連を紹介します。',items:[
   {...V210,ref:'El gaucho Martín Fierro 第7歌',comentario:'黒人の男（el moreno）との決闘で、フィエロは自分の武器を語ります。「con s」のファコンとは、ふつうS字形の鍔（つば）を持つナイフと解され、「de lima de acero」、つまりやすりの鋼で作られたものです。詩の中で最も過酷な場面に、さりげなく職人の細部が描かれています。'},
   {...V250,ref:'El gaucho Martín Fierro 第9歌',comentario:'農村警察に追われるフィエロは、法の外で生きるガウチョの暮らしをこうまとめます。空のほかに守りはなく、「ファコンのほかに友はない」。ここでのナイフは勇ましさよりも、孤独と寄る辺なさのしるしです。'},
  ]},
  faq:[
   {q:'ファコンとはどんなナイフですか？',a:'ラプラタ川流域、つまりアルゼンチン、ウルグアイ、ブラジル南部の農村で使われてきた、刃の長いクリオージョのナイフです。今も職人が作っていますが、正確な寸法については作り手や収集家の間でも意見が分かれます。'},
   {q:'「ファコン」という言葉の由来は？',a:'「ナイフ」（スペイン語では大型のナイフ）を意味する faca に、「大きい」を表す接尾辞 -ón が付いたものです。最後の音節にアクセントがあり、ファコンと読みます。'},
   {q:'『マルティン・フィエロ』のどこにファコンが出てきますか？',a:'第一部『ガウチョ、マルティン・フィエロ』の、二つの決闘を描く第7歌と第8歌、そして追われるガウチョにとってナイフが唯一の友となる第9歌です。'},
  ],
  fuentes:[
   {nombre:'José Hernández · El gaucho Martín Fierro 第7歌（スペイン語）',url:'/leer/ida/7/'},
   {nombre:'José Hernández · El gaucho Martín Fierro 第8歌（スペイン語）',url:'/leer/ida/8/'},
   {nombre:'José Hernández · El gaucho Martín Fierro 第9歌（スペイン語）',url:'/leer/ida/9/'},
   ...FACON_EXTERNAS,
  ],
  seguir:[{t:'オンブーとパンパの風景',href:'/ja/zasshi/ombu/'},{t:'マテ茶、パンパの飲み物',href:'/ja/zasshi/mate/'},{t:'『マルティン・フィエロ』の登場人物',href:'/ja/jinbutsu/'},{t:'文化マガジン',href:'/ja/zasshi/'}],
  sobre:SOBRE_FACON,menciona:MENC_FACON},
};

export const ombu:Record<Idioma,Articulo>={
 es:{idioma:'es',lang:'es-AR',ruta:'/revista/ombu/',
  title:'El ombú: el árbol de la pampa, su historia y Martín Fierro',
  description:'Un árbol de copa amplia, una referencia en el paisaje y una figura cultural: el ombú, la pampa y el verso de Martín Fierro que lo nombra.',
  eyebrow:'Revista cultural · Argentina',h1:'El ombú y su lugar en la cultura de la pampa',
  deck:'Un árbol de copa amplia, una referencia en el paisaje y una figura cultural: el ombú invita a explorar la relación entre la pampa y sus habitantes.',
  revista:{label:'Revista',href:'/revista/'},miga:'El ombú',
  imagen:OMBU_IMG,alt:'Ombú de copa amplia y tronco grueso en la plaza de las Barrancas de Belgrano, Buenos Aires',
  credito:{texto:'ombú en las Barrancas de Belgrano, Buenos Aires',...OMBU_FOTO,licencia:'dominio público',cambios:'recorte horizontal del original'},
  secciones:[
   {t:'Una planta singular',p:['El ombú, Phytolacca dioica, pertenece a la familia Phytolaccaceae. El Jardín Botánico de la Universidad de Málaga lo describe como un árbol de tronco muy ensanchado en la base y copa amplia. Sus flores masculinas y femeninas aparecen en plantas separadas, una característica que explica el nombre dioica.']},
   {t:'¿Árbol o hierba gigante?',p:['A menudo se lo llama hierba gigante por la textura blanda y las particularidades de su tronco. Pero también se lo describe como árbol por su porte. La diferencia entre forma visible y estructura anatómica ayuda a explicar por qué circulan ambas expresiones. No hace falta resolverla con un eslogan: es más útil explicar qué característica describe cada nombre.']},
   {t:'Sombra y paisaje',p:['La copa del ombú ofrece sombra y puede funcionar como referencia visible en espacios abiertos. ArgentiNat lo presenta como una especie conocida en la región pampeana por esas cualidades. Sin embargo, el paisaje rural no fue uniforme: árboles, pastizales, poblaciones y formas de uso variaron de un lugar a otro y con el tiempo.']},
   {t:'Una imagen cultural, no un decorado universal',p:['En relatos e imágenes de la pampa, un ombú aislado puede sugerir descanso, distancia o soledad. Esas asociaciones pertenecen a tradiciones de representación: no prueban que todos los gauchos vivieran bajo un ombú ni que todos los paisajes pampeanos fueran iguales. La fotografía de esta página muestra un ejemplar urbano en Buenos Aires, no una escena histórica de la campaña.']},
  ],
  versos:{titulo:'El ombú en Martín Fierro',despues:4,intro:'El ombú aparece en La vuelta de Martín Fierro. En el canto X, Fierro cuenta la huida de las tolderías junto a la cautiva que acaba de liberar: días de hambre, miedo y marcha a escondidas, hasta que divisan una sierra y pisan otra vez tierra conocida.',items:[
   {...V650,ref:'La vuelta de Martín Fierro, canto X',comentario:'El ombú no se describe: alcanza con nombrarlo. «La tierra en donde crece el ombú» es la tierra de los suyos, del otro lado de la frontera, y el árbol funciona como señal de regreso. Es una imagen poética, no un dato de botánica, y ayuda a entender por qué el ombú se volvió emblema de la pampa.'},
  ]},
  faq:[
   {q:'¿El ombú es un árbol o una hierba?',a:'Botánicamente es Phytolacca dioica. Por su tamaño y su copa se lo describe como árbol, pero su tronco es blando y esponjoso, distinto de la madera dura de otros árboles, y por eso muchos lo llaman hierba gigante. Cada nombre destaca una característica distinta.'},
   {q:'¿En qué parte del Martín Fierro aparece el ombú?',a:'En La vuelta de Martín Fierro, canto X, estrofa 650: después de escapar de las tolderías con la cautiva, Fierro dice «y al fin pisamos la tierra / en donde crece el ombú».'},
   {q:'¿Por qué el ombú es un símbolo de la pampa?',a:'Porque su copa amplia da sombra y se ve de lejos en un paisaje abierto y llano, y la literatura y la pintura lo convirtieron en imagen de descanso, distancia y soledad. Es un símbolo cultural: los paisajes pampeanos fueron muy variados.'},
   {q:'¿Dónde se puede ver un ombú en Buenos Aires?',a:'Hay ombúes en plazas y parques de la ciudad. El de la fotografía de esta página está en la plaza de las Barrancas de Belgrano.'},
  ],
  fuentes:[
   {nombre:'José Hernández · La vuelta de Martín Fierro, canto X',url:'/leer/vuelta/10/'},
   ...OMBU_EXTERNAS,
   {nombre:'José Hernández · Martín Fierro, texto completo',url:'/leer/'},
  ],
  seguir:[{t:'El cuchillo y el facón en la cultura gauchesca',href:'/revista/facon/'},{t:'¿Qué es un gaucho?',href:'/que-es-un-gaucho/'},{t:'Resumen de Martín Fierro',href:'/martin-fierro-resumen/'},{t:'Revista cultural',href:'/revista/'}],
  sobre:SOBRE_OMBU,menciona:MENC_OMBU},

 en:{idioma:'en',lang:'en-US',ruta:'/en/magazine/ombu/',
  title:'The Ombú: Tree of the Pampas, in Nature and in Martín Fierro',
  description:'A broad canopy, a landmark and a cultural image: the ombú of the pampas, its botany and the verse of Martín Fierro that names it.',
  eyebrow:'Cultural magazine · Argentina',h1:'The ombú and the landscape of the pampas',
  deck:'A broad canopy, a landmark and a cultural image: the ombú opens a window onto the landscapes of the Río de la Plata.',
  revista:{label:'Cultural magazine',href:'/en/magazine/'},miga:'The ombú',
  imagen:OMBU_IMG,alt:'Broad-crowned ombú with a thick trunk in the Barrancas de Belgrano square, Buenos Aires',
  credito:{texto:'ombú in Barrancas de Belgrano, Buenos Aires',...OMBU_FOTO,licencia:'public domain',cambios:'horizontal crop of the original'},
  secciones:[
   {t:'A distinctive plant',p:['The ombú, Phytolacca dioica, belongs to the Phytolaccaceae family. The University of Málaga botanical garden describes a tree with a broad crown and a markedly enlarged trunk base. Male and female flowers occur on separate plants.']},
   {t:'Tree or giant herb?',p:['Its soft tissues and unusual trunk have encouraged the phrase “giant herb”; its tree-like form also supports the description “tree”. Rather than repeat a slogan, explain which feature each description refers to.']},
   {t:'Shade, landscape and memory',p:['The crown provides shade and can serve as a landmark. Images of a solitary ombú may suggest rest or distance, but not every rural landscape was the same. The photograph here shows an urban specimen in Buenos Aires, not a historical pampas scene.']},
  ],
  versos:{titulo:'The ombú in Martín Fierro',despues:3,intro:'The ombú appears in The Return of Martín Fierro (La vuelta, 1879). In canto X, Fierro tells how he fled the Indigenous encampments with a captive woman he had just freed: days of hunger, fear and hiding, until they sighted a range of hills and set foot on familiar land again.',items:[
   {...V650,ref:'La vuelta de Martín Fierro, canto X',comentario:'The tree is not described; naming it is enough. “The land where the ombú grows” is home, on the other side of the frontier, and the ombú works as a sign of return. It is a poetic image rather than a botanical fact, and it helps explain why the ombú became an emblem of the pampas.'},
  ]},
  faq:[
   {q:'Is the ombú a tree?',a:'It looks like one: Phytolacca dioica grows a huge crown and a massive trunk. But the trunk is soft and spongy, unlike true hardwood, which is why it is often called a giant herb. Each name describes a different feature.'},
   {q:'Does the ombú appear in Martín Fierro?',a:'Yes. In The Return of Martín Fierro, canto X, stanza 650, Fierro escapes with a freed captive and says that at last they reached “the land where the ombú grows” (la tierra en donde crece el ombú).'},
   {q:'Why is the ombú a symbol of the pampas?',a:'In a flat, open grassland its broad crown gives shade and can be seen from far away, so it served as a landmark. Writers and painters turned it into an image of rest, distance and solitude, although pampas landscapes were never all the same.'},
  ],
  fuentes:[
   {nombre:'José Hernández · La vuelta de Martín Fierro, canto X (Spanish)',url:'/leer/vuelta/10/'},
   ...OMBU_EXTERNAS,
   {nombre:'José Hernández · Martín Fierro, full Spanish text',url:'/leer/'},
  ],
  seguir:[{t:'The gaucho knife and facón',href:'/en/magazine/facon/'},{t:'What is a gaucho?',href:'/en/what-is-a-gaucho/'},{t:'Martín Fierro summary',href:'/en/martin-fierro-summary/'},{t:'Cultural magazine',href:'/en/magazine/'}],
  sobre:SOBRE_OMBU,menciona:MENC_OMBU},

 it:{idioma:'it',lang:'it-IT',ruta:'/it/rivista/ombu/',
  title:'L’ombú: l’albero della pampa, la botanica e il Martín Fierro',
  description:'Una chioma ampia, un punto di riferimento e un’immagine culturale: l’ombú della pampa, la sua botanica e il verso del Martín Fierro che lo nomina.',
  eyebrow:'Rivista culturale · Argentina',h1:'L’ombú e il paesaggio della pampa',
  deck:'Una chioma ampia, un punto di riferimento e un’immagine culturale: l’ombú invita a conoscere il mondo rurale rioplatense.',
  revista:{label:'Rivista',href:'/it/rivista/'},miga:'L’ombú',
  imagen:OMBU_IMG,alt:'Ombú dalla chioma ampia e dal tronco massiccio nella piazza delle Barrancas de Belgrano, Buenos Aires',
  credito:{texto:'ombú a Barrancas de Belgrano, Buenos Aires',...OMBU_FOTO,licencia:'pubblico dominio',cambios:'ritaglio orizzontale dell’originale'},
  secciones:[
   {t:'Una pianta particolare',p:['L’ombú, Phytolacca dioica, appartiene alla famiglia delle Phytolaccaceae. L’orto botanico dell’Università di Málaga lo descrive come un albero dalla grande chioma e dal tronco ingrossato alla base. I fiori maschili e femminili crescono su piante separate.']},
   {t:'Albero o erba gigante?',p:['La consistenza morbida dei tessuti e la struttura del tronco spiegano l’espressione «erba gigante»; il portamento giustifica anche la parola «albero». È meglio precisare il carattere descritto che imporre una formula assoluta.']},
   {t:'Ombra e memoria',p:['La chioma offre ombra e può orientare lo sguardo negli spazi aperti. Nell’immaginario un ombú isolato suggerisce riposo o distanza, ma i paesaggi rurali erano diversi. La fotografia mostra un esemplare urbano di Buenos Aires, non una scena storica della pampa.']},
  ],
  versos:{titulo:'L’ombú nel Martín Fierro',despues:3,intro:'L’ombú compare nella seconda parte del poema, La vuelta de Martín Fierro (1879). Nel canto X Fierro racconta la fuga dagli accampamenti indigeni insieme alla prigioniera che ha appena liberato: giorni di fame, di paura e di marcia nascosta, finché scorgono una sierra e tornano a calpestare una terra conosciuta.',items:[
   {...V650,ref:'La vuelta de Martín Fierro, canto X',comentario:'L’albero non viene descritto: basta nominarlo. «La terra dove cresce l’ombú» è la terra dei suoi, al di qua della frontiera, e l’albero diventa il segno del ritorno. È un’immagine poetica, non un dato botanico, e aiuta a capire perché l’ombú sia diventato l’emblema della pampa.'},
  ]},
  faq:[
   {q:'L’ombú è un albero o un’erba?',a:'Ha l’aspetto di un albero, con chioma enorme e tronco massiccio, ma il tronco è morbido e spugnoso, diverso dal legno duro degli alberi comuni: per questo lo si chiama anche erba gigante. Ogni nome mette in luce un carattere diverso.'},
   {q:'Dove compare l’ombú nel Martín Fierro?',a:'Nella Vuelta, canto X, strofa 650: dopo la fuga con la prigioniera, Fierro dice che finalmente raggiunsero «la tierra en donde crece el ombú», la terra dove cresce l’ombú.'},
   {q:'Si può vedere un ombú in Europa?',a:'Sì: la Phytolacca dioica si coltiva come pianta ornamentale nei giardini dal clima mite del Mediterraneo, per esempio nell’orto botanico di Málaga, in Spagna. Chi la incontra in un parco riconosce subito il tronco largo alla base.'},
  ],
  fuentes:[
   {nombre:'José Hernández · La vuelta de Martín Fierro, canto X (in spagnolo)',url:'/leer/vuelta/10/'},
   ...OMBU_EXTERNAS,
  ],
  seguir:[{t:'Il coltello e il facón nella cultura gauchesca',href:'/it/rivista/facon/'},{t:'Il gaucho',href:'/it/il-gaucho/'},{t:'Le due parti del poema',href:'/it/le-due-parti/'},{t:'Rivista culturale',href:'/it/rivista/'}],
  sobre:SOBRE_OMBU,menciona:MENC_OMBU},

 pt:{idioma:'pt',lang:'pt-BR',ruta:'/pt/revista/umbu/',
  title:'O umbu do Pampa: a árvore gaúcha na natureza e em Martín Fierro',
  description:'Uma copa ampla, uma referência na paisagem e uma imagem cultural: o umbu do Pampa (Phytolacca dioica) e o verso de Martín Fierro que o nomeia.',
  eyebrow:'Revista cultural · O mundo do gaúcho',h1:'O umbu e a paisagem dos pampas',
  deck:'Uma copa ampla, uma referência na paisagem e uma imagem cultural: o umbu ajuda a conhecer o mundo rural rio-platense.',
  revista:{label:'Revista',href:'/pt/revista/'},miga:'O umbu',
  imagen:OMBU_IMG,alt:'Umbu de copa ampla e tronco grosso na praça das Barrancas de Belgrano, Buenos Aires',
  credito:{texto:'umbu em Barrancas de Belgrano, Buenos Aires',...OMBU_FOTO,licencia:'domínio público',cambios:'recorte horizontal do original'},
  secciones:[
   {t:'Uma planta singular',p:['O umbu, Phytolacca dioica, pertence à família Phytolaccaceae. O jardim botânico da Universidade de Málaga o descreve como uma árvore de copa ampla e base do tronco alargada. Flores masculinas e femininas aparecem em plantas separadas.','Não confundir com o umbu do Nordeste, a Spondias tuberosa, cujo fruto vai no suco e na umbuzada: é outra planta, de outra família. No Rio Grande do Sul, como na Argentina e no Uruguai, umbu (ombú, em espanhol) é a árvore do Pampa.']},
   {t:'Árvore ou erva gigante?',p:['A textura macia e a estrutura peculiar do tronco explicam a expressão “erva gigante”; seu porte também justifica chamá-lo de árvore. É melhor explicar a característica observada do que apresentar uma fórmula absoluta.']},
   {t:'Sombra e memória',p:['A copa oferece sombra e pode servir de referência em áreas abertas. Na cultura, um umbu isolado pode sugerir descanso ou distância, mas os ambientes rurais eram variados. A fotografia mostra um exemplar urbano em Buenos Aires, não uma cena histórica do pampa.']},
  ],
  versos:{titulo:'O umbu em Martín Fierro',despues:3,intro:'O umbu aparece na segunda parte do poema, La vuelta de Martín Fierro (1879). No canto X, Fierro conta a fuga dos toldos indígenas com a cativa que acabou de libertar: dias de fome, medo e marcha escondida, até avistarem uma serra e pisarem de novo uma terra conhecida.',items:[
   {...V650,ref:'La vuelta de Martín Fierro, canto X',comentario:'A árvore não é descrita: basta nomeá-la. «A terra onde cresce o umbu» é a terra dos seus, do outro lado da fronteira, e o umbu funciona como sinal de volta para casa. É uma imagem poética, não um dado de botânica, e ajuda a entender por que o umbu virou emblema do Pampa.'},
  ]},
  faq:[
   {q:'O umbu do Pampa é o mesmo umbu do Nordeste?',a:'Não. O umbu do Pampa gaúcho é a Phytolacca dioica, chamada ombú em espanhol. O umbu do Nordeste, do suco e da umbuzada, é a Spondias tuberosa, outra planta.'},
   {q:'O umbu é árvore ou erva?',a:'Tem porte de árvore, com copa enorme e tronco largo, mas o tronco é macio e esponjoso, diferente da madeira dura das árvores comuns; por isso muitos o chamam de erva gigante.'},
   {q:'O umbu aparece em Martín Fierro?',a:'Sim. Em La vuelta de Martín Fierro, canto X, estrofe 650, depois de fugir com a cativa, Fierro diz que enfim pisaram «la tierra en donde crece el ombú», a terra onde cresce o umbu.'},
  ],
  fuentes:[
   {nombre:'José Hernández · La vuelta de Martín Fierro, canto X (em espanhol)',url:'/leer/vuelta/10/'},
   ...OMBU_EXTERNAS,
  ],
  seguir:[{t:'A faca e o facón na cultura gaúcha',href:'/pt/revista/facon/'},{t:'Chimarrão: a erva que une o Pampa',href:'/pt/revista/chimarrao/'},{t:'Ler o poema',href:'/pt/ler-o-poema/'},{t:'Revista cultural',href:'/pt/revista/'}],
  sobre:SOBRE_OMBU,menciona:MENC_OMBU},

 fr:{idioma:'fr',lang:'fr-FR',ruta:'/fr/revue/ombu/',
  title:'L’ombú : l’arbre de la pampa, sa botanique et Martín Fierro',
  description:'Une vaste couronne, un repère dans le paysage et une image culturelle : l’ombú de la pampa, sa botanique et le vers de Martín Fierro qui le nomme.',
  eyebrow:'Revue culturelle · Argentine',h1:'L’ombú et le paysage de la pampa',
  deck:'Une vaste couronne, un repère dans le paysage et une image culturelle du monde rural.',
  revista:{label:'Revue',href:'/fr/revue/'},miga:'L’ombú',
  imagen:OMBU_IMG,alt:'Ombú à large couronne et au tronc épais sur la place des Barrancas de Belgrano, à Buenos Aires',
  credito:{texto:'ombú à Barrancas de Belgrano, Buenos Aires',...OMBU_FOTO,licencia:'domaine public',cambios:'recadrage horizontal de l’original'},
  secciones:[
   {t:'Une plante singulière',p:['L’ombú, Phytolacca dioica, appartient aux Phytolaccaceae. Le jardin botanique de l’université de Málaga le décrit comme un arbre à large couronne et à base de tronc renflée. Les fleurs mâles et femelles poussent sur des individus distincts.']},
   {t:'Arbre ou herbe géante ?',p:['La texture tendre des tissus et la structure particulière du tronc expliquent l’expression « herbe géante » ; sa silhouette justifie aussi le mot « arbre ». Mieux vaut préciser la caractéristique décrite que choisir un slogan.']},
   {t:'Ombre et mémoire',p:['Sa couronne procure de l’ombre et peut servir de repère. Dans les représentations, un ombú isolé évoque parfois le repos ou la distance ; les paysages ruraux étaient pourtant divers. La photo montre un spécimen urbain à Buenos Aires, et non une scène historique de la pampa.']},
  ],
  versos:{titulo:'L’ombú dans Martín Fierro',despues:3,intro:'L’ombú apparaît dans la seconde partie du poème, La vuelta de Martín Fierro (1879). Au chant X, Fierro raconte sa fuite des campements indigènes avec la captive qu’il vient de libérer : des jours de faim, de peur et de marche cachée, jusqu’à ce qu’ils aperçoivent une sierra et foulent de nouveau une terre connue.',items:[
   {...V650,ref:'La vuelta de Martín Fierro, chant X',comentario:'L’arbre n’est pas décrit : il suffit de le nommer. « La terre où pousse l’ombú » est celle des siens, de l’autre côté de la frontière, et l’arbre devient le signe du retour. C’est une image poétique, non une donnée botanique, et elle aide à comprendre pourquoi l’ombú est devenu l’emblème de la pampa.'},
  ]},
  faq:[
   {q:'L’ombú est-il un arbre ?',a:'Il en a l’allure, avec une couronne immense et un tronc massif, mais son tronc est tendre et spongieux, très différent du bois dur des arbres ordinaires : d’où son surnom d’herbe géante.'},
   {q:'Où l’ombú apparaît-il dans Martín Fierro ?',a:'Dans La vuelta, chant X, strophe 650 : après sa fuite avec la captive, Fierro dit qu’ils foulèrent enfin « la tierra en donde crece el ombú », la terre où pousse l’ombú.'},
   {q:'Peut-on voir des ombús en Europe ?',a:'Oui : Phytolacca dioica est cultivé comme arbre d’ornement dans les jardins au climat doux du pourtour méditerranéen, par exemple en Espagne. On le reconnaît à la base très large de son tronc.'},
  ],
  fuentes:[
   {nombre:'José Hernández · La vuelta de Martín Fierro, chant X (en espagnol)',url:'/leer/vuelta/10/'},
   ...OMBU_EXTERNAS,
  ],
  seguir:[{t:'Le couteau et le facón dans la culture gauchesque',href:'/fr/revue/facon/'},{t:'Le maté, boisson de la pampa',href:'/fr/revue/mate/'},{t:'Lire le poème',href:'/fr/lire-le-poeme/'},{t:'Revue culturelle',href:'/fr/revue/'}],
  sobre:SOBRE_OMBU,menciona:MENC_OMBU},

 de:{idioma:'de',lang:'de-DE',ruta:'/de/magazin/ombu/',
  title:'Der Ombú: der Baum der Pampa in Natur und in Martín Fierro',
  description:'Eine breite Krone, ein Orientierungspunkt und ein kulturelles Bild: der Ombú der Pampa, seine Botanik und der Vers aus Martín Fierro, der ihn nennt.',
  eyebrow:'Kulturmagazin · Argentinien',h1:'Der Ombú und die Landschaft der Pampa',
  deck:'Eine breite Krone, ein Orientierungspunkt und ein kulturelles Bild der ländlichen Welt.',
  revista:{label:'Magazin',href:'/de/magazin/'},miga:'Der Ombú',
  imagen:OMBU_IMG,alt:'Ombú mit breiter Krone und dickem Stamm auf dem Platz der Barrancas de Belgrano in Buenos Aires',
  credito:{texto:'Ombú in den Barrancas de Belgrano, Buenos Aires',...OMBU_FOTO,licencia:'gemeinfrei',cambios:'Querformat-Ausschnitt des Originals'},
  secciones:[
   {t:'Eine besondere Pflanze',p:['Der Ombú, Phytolacca dioica, gehört zu den Phytolaccaceae. Der Botanische Garten der Universität Málaga beschreibt ihn als Baum mit breiter Krone und verdickter Stammbasis. Männliche und weibliche Blüten wachsen auf getrennten Pflanzen.']},
   {t:'Baum oder Riesenkraut?',p:['Weiche Gewebe und die besondere Stammstruktur erklären die Bezeichnung „Riesenkraut“; die Wuchsform rechtfertigt auch „Baum“. Statt eines Schlagworts sollte man erklären, welches Merkmal gemeint ist.']},
   {t:'Schatten und Erinnerung',p:['Die Krone spendet Schatten und kann im offenen Gelände als Orientierung dienen. Ein einzelner Ombú steht in Bildern mitunter für Ruhe oder Weite; die ländlichen Landschaften waren jedoch vielfältig. Das Foto zeigt ein Exemplar in Buenos Aires, keine historische Pampaszene.']},
  ],
  versos:{titulo:'Der Ombú in Martín Fierro',despues:3,intro:'Der Ombú erscheint im zweiten Teil des Gedichts, La vuelta de Martín Fierro (1879). In Gesang X erzählt Fierro von der Flucht aus den indigenen Lagern mit der Gefangenen, die er gerade befreit hat: Tage voller Hunger, Angst und heimlicher Märsche, bis sie eine Hügelkette erblicken und wieder vertrautes Land betreten.',items:[
   {...V650,ref:'La vuelta de Martín Fierro, Gesang X',comentario:'Der Baum wird nicht beschrieben, es genügt, ihn zu nennen. »Das Land, in dem der Ombú wächst« ist die Heimat auf der anderen Seite der Grenze, und der Baum wird zum Zeichen der Rückkehr. Es ist ein poetisches Bild, keine botanische Angabe, und es erklärt, warum der Ombú zum Sinnbild der Pampa wurde.'},
  ]},
  faq:[
   {q:'Ist der Ombú ein Baum?',a:'Er sieht so aus, mit riesiger Krone und mächtigem Stamm. Doch der Stamm ist weich und schwammig, ganz anders als das harte Holz gewöhnlicher Bäume; deshalb wird er oft Riesenkraut genannt. Auf Deutsch heißt die Art auch Zweihäusige Kermesbeere.'},
   {q:'Wo kommt der Ombú in Martín Fierro vor?',a:'In La vuelta, Gesang X, Strophe 650: Nach der Flucht mit der Gefangenen sagt Fierro, dass sie endlich »la tierra en donde crece el ombú« betraten, das Land, in dem der Ombú wächst.'},
   {q:'Kann man Ombús in Europa sehen?',a:'Ja: Phytolacca dioica wird in Gärten mit mildem Mittelmeerklima als Zierbaum gepflanzt, etwa in Spanien. Man erkennt ihn an der sehr breiten Stammbasis.'},
  ],
  fuentes:[
   {nombre:'José Hernández · La vuelta de Martín Fierro, Gesang X (spanisch)',url:'/leer/vuelta/10/'},
   ...OMBU_EXTERNAS,
  ],
  seguir:[{t:'Messer und Facón in der Gaucho-Kultur',href:'/de/magazin/facon/'},{t:'Mate, das Getränk der Pampa',href:'/de/magazin/mate/'},{t:'Das Gedicht lesen',href:'/de/das-gedicht-lesen/'},{t:'Kulturmagazin',href:'/de/magazin/'}],
  sobre:SOBRE_OMBU,menciona:MENC_OMBU},

 ru:{idioma:'ru',lang:'ru-RU',ruta:'/ru/zhurnal/ombu/',
  title:'Омбу: дерево пампы в природе и в поэме «Мартин Фьерро»',
  description:'Широкая крона, ориентир и культурный образ: омбу из пампы, его ботаника и строфа «Мартина Фьерро», где он упомянут.',
  eyebrow:'Культурный журнал · Аргентина',h1:'Омбу и ландшафт пампы',
  deck:'Широкая крона, ориентир и культурный образ сельского мира Рио-де-ла-Платы.',
  revista:{label:'Журнал',href:'/ru/zhurnal/'},miga:'Омбу',
  imagen:OMBU_IMG,alt:'Омбу с широкой кроной и толстым стволом на площади Барранкас-де-Бельграно в Буэнос-Айресе',
  credito:{texto:'омбу в Барранкас-де-Бельграно, Буэнос-Айрес',...OMBU_FOTO,licencia:'общественное достояние',cambios:'кадрирование оригинала по горизонтали'},
  secciones:[
   {t:'Необычное растение',p:['Омбу, Phytolacca dioica, относится к семейству Phytolaccaceae. Ботанический сад Университета Малаги описывает его как дерево с широкой кроной и утолщённым основанием ствола. Мужские и женские цветки находятся на разных растениях.']},
   {t:'Дерево или гигантская трава?',p:['Мягкость тканей и особое строение ствола объясняют выражение «гигантская трава»; по внешней форме растение также называют деревом. Лучше пояснить признаки, чем выбирать категоричный лозунг.']},
   {t:'Тень и память',p:['Крона даёт тень и может служить ориентиром на открытой местности. В культурных образах одинокий омбу иногда связывают с отдыхом или простором, но сельские ландшафты были разнообразны. На фотографии городской экземпляр в Буэнос-Айресе, а не исторический вид пампы.']},
  ],
  versos:{titulo:'Омбу в «Мартине Фьерро»',despues:3,intro:'Омбу появляется во второй части поэмы, La vuelta de Martín Fierro (1879). В песни X Фьерро рассказывает о побеге из индейских стойбищ вместе с пленницей, которую он только что освободил: дни голода, страха и тайных переходов, пока они не увидели горную гряду и снова не ступили на знакомую землю.',items:[
   {...V650,ref:'La vuelta de Martín Fierro, песнь X',comentario:'Дерево не описано: достаточно его назвать. «Земля, где растёт омбу», — это родная земля по другую сторону границы, и дерево становится знаком возвращения. Это поэтический образ, а не ботанический факт, и он помогает понять, почему омбу стал символом пампы.'},
  ]},
  faq:[
   {q:'Омбу — это дерево?',a:'Выглядит как дерево: огромная крона и мощный ствол. Но ствол мягкий и губчатый, совсем не похожий на твёрдую древесину обычных деревьев, поэтому омбу часто называют гигантской травой. По-русски вид называют лаконосом двудомным.'},
   {q:'Где омбу упоминается в «Мартине Фьерро»?',a:'Во второй части, La vuelta, песнь X, строфа 650: после побега с пленницей Фьерро говорит, что они наконец ступили на «la tierra en donde crece el ombú», землю, где растёт омбу.'},
   {q:'Почему омбу считают символом пампы?',a:'На ровной открытой равнине его широкая крона даёт тень и видна издалека, поэтому дерево служило ориентиром. Писатели и художники сделали его образом отдыха, простора и одиночества, хотя ландшафты пампы никогда не были одинаковыми.'},
  ],
  fuentes:[
   {nombre:'José Hernández · La vuelta de Martín Fierro, песнь X (по-испански)',url:'/leer/vuelta/10/'},
   ...OMBU_EXTERNAS,
  ],
  seguir:[{t:'Нож и факон в культуре гаучо',href:'/ru/zhurnal/fakon/'},{t:'Мате, напиток пампы',href:'/ru/zhurnal/mate/'},{t:'Читать поэму',href:'/ru/chitat-poemu/'},{t:'Культурный журнал',href:'/ru/zhurnal/'}],
  sobre:SOBRE_OMBU,menciona:MENC_OMBU},

 zh:{idioma:'zh',lang:'zh-CN',ruta:'/zh/zazhi/ombu/',
  title:'翁布树：潘帕斯之树的自然与《马丁·菲耶罗》',
  description:'宽阔的树冠、地标与文化意象：潘帕斯的翁布树、它的植物学特征，以及《马丁·菲耶罗》中提到它的诗句。',
  eyebrow:'文化杂志 · 阿根廷',h1:'翁布树与潘帕斯的风景',
  deck:'宽阔的树冠、地标与文化意象：翁布树帮助我们理解拉普拉塔河流域的乡村世界。',
  revista:{label:'文化杂志',href:'/zh/zazhi/'},miga:'翁布树',
  imagen:OMBU_IMG,alt:'布宜诺斯艾利斯贝尔格拉诺崖地广场上一棵树冠宽阔、树干粗壮的翁布树',
  credito:{texto:'布宜诺斯艾利斯贝尔格拉诺崖地的翁布树',...OMBU_FOTO,licencia:'公有领域',cambios:'原图横向裁切'},
  secciones:[
   {t:'一种独特的植物',p:['翁布树（Phytolacca dioica）属于商陆科。马拉加大学植物园将其描述为树冠宽大、树干基部膨大的树木；雄花和雌花生长在不同植株上。']},
   {t:'树还是巨型草本？',p:['柔软的组织和特殊的树干结构解释了“巨型草本”的说法；其树状外形也使“树”这一称呼成立。与其作绝对判断，不如说明各自描述的是哪种特征。']},
   {t:'树荫与记忆',p:['树冠提供阴凉，也可成为开阔地带的地标。在文化图像中，孤独的翁布树有时暗示休憩或辽阔，但乡村景观并不单一。照片中的植株位于布宜诺斯艾利斯城区，并非潘帕斯的历史场景。']},
  ],
  versos:{titulo:'《马丁·菲耶罗》中的翁布树',despues:3,intro:'翁布树出现在长诗第二部《马丁·菲耶罗归来》（1879）中。在第十章，菲耶罗讲述他带着刚刚解救的女俘逃离原住民营地的经历：忍饥挨饿、提心吊胆、昼伏夜行，直到望见一道山岭，重新踏上熟悉的土地。',items:[
   {...V650,ref:'La vuelta de Martín Fierro，第十章',comentario:'诗中没有描写这棵树，只要说出它的名字就够了。“生长着翁布树的土地”就是边界另一侧的故土，翁布树成为归来的标志。这是诗的意象而非植物学记录，也说明了翁布树为何成为潘帕斯的象征。'},
  ]},
  faq:[
   {q:'翁布树是树还是草？',a:'它看起来是树，树冠巨大、树干粗壮；但树干柔软多孔，与普通树木的硬质木材很不一样，所以常被称为“巨型草本”。'},
   {q:'翁布树在《马丁·菲耶罗》的哪里出现？',a:'在第二部《马丁·菲耶罗归来》第十章第650节：带着女俘逃脱后，菲耶罗说他们终于踏上了“la tierra en donde crece el ombú”，即生长着翁布树的土地。'},
   {q:'为什么翁布树是潘帕斯的象征？',a:'在平坦开阔的草原上，它宽大的树冠提供阴凉，远远就能看见，因此常被当作地标。作家和画家把它变成休憩、辽阔和孤独的意象，不过潘帕斯的景观从来不是千篇一律的。'},
  ],
  fuentes:[
   {nombre:'José Hernández · La vuelta de Martín Fierro，第十章（西班牙语）',url:'/leer/vuelta/10/'},
   ...OMBU_EXTERNAS,
  ],
  seguir:[{t:'高乔文化中的刀与法孔刀',href:'/zh/zazhi/facon/'},{t:'马黛茶，潘帕斯的饮品',href:'/zh/zazhi/mate/'},{t:'阅读史诗',href:'/zh/yuedu/'},{t:'文化杂志',href:'/zh/zazhi/'}],
  sobre:SOBRE_OMBU,menciona:MENC_OMBU},

 ja:{idioma:'ja',lang:'ja-JP',ruta:'/ja/zasshi/ombu/',
  title:'オンブー：パンパの木の自然と『マルティン・フィエロ』',
  description:'大きな樹冠、目印、そして文化的なイメージ。パンパのオンブー、その植物としての特徴、そして『マルティン・フィエロ』でこの木が登場する詩句を紹介します。',
  eyebrow:'文化マガジン · アルゼンチン',h1:'オンブーとパンパの風景',
  deck:'大きな樹冠、目印、そして文化的なイメージ。オンブーから農村の世界を見つめます。',
  revista:{label:'文化マガジン',href:'/ja/zasshi/'},miga:'オンブー',
  imagen:OMBU_IMG,alt:'ブエノスアイレスのバランカス・デ・ベルグラーノ広場にある、樹冠が広く幹の太いオンブー',
  credito:{texto:'ブエノスアイレス、バランカス・デ・ベルグラーノのオンブー',...OMBU_FOTO,licencia:'パブリックドメイン',cambios:'原画像を横長にトリミング'},
  secciones:[
   {t:'特徴ある植物',p:['オンブー（Phytolacca dioica）はヤマゴボウ科の植物です。マラガ大学植物園は、広い樹冠と根元が大きく膨らんだ幹を持つ樹木と説明しています。雄花と雌花は別々の株につきます。']},
   {t:'木、それとも巨大な草？',p:['柔らかい組織と独特の幹の構造から「巨大な草」と呼ばれることがあります。一方、樹木のような姿から「木」とも呼ばれます。断定するより、それぞれがどの特徴を指すか説明することが大切です。']},
   {t:'木陰と記憶',p:['樹冠は木陰をつくり、開けた場所では目印にもなります。孤立したオンブーは休息や広がりを連想させることがありますが、農村の景観は一様ではありません。写真はブエノスアイレス市内の個体で、歴史上のパンパの光景ではありません。']},
  ],
  versos:{titulo:'『マルティン・フィエロ』のオンブー',despues:3,intro:'オンブーは詩の第二部『マルティン・フィエロの帰還』（1879年）に登場します。第10歌でフィエロは、救い出したばかりの捕虜の女性とともに先住民の野営地から逃げた旅を語ります。飢えと恐怖の中、身を隠しながら進み、やがて山並みを望んで、ふたたび見知った土地を踏みしめるのです。',items:[
   {...V650,ref:'La vuelta de Martín Fierro 第10歌',comentario:'木そのものは描かれず、名前を挙げるだけで十分です。「オンブーの育つ土地」とは、境界の向こう側にある自分たちの土地のことで、オンブーは帰郷のしるしになっています。植物学の記録ではなく詩的なイメージであり、オンブーがパンパの象徴となった理由を理解する手がかりになります。'},
  ]},
  faq:[
   {q:'オンブーは木ですか、草ですか？',a:'見た目は大きな樹冠と太い幹を持つ木です。しかし幹は柔らかく海綿状で、ふつうの樹木の硬い材とはまったく違うため、「巨大な草」とも呼ばれます。'},
   {q:'『マルティン・フィエロ』のどこにオンブーが出てきますか？',a:'第二部『帰還』の第10歌、第650連です。捕虜の女性と逃げ延びたフィエロは、ついに「la tierra en donde crece el ombú」、つまりオンブーの育つ土地を踏んだと語ります。'},
   {q:'なぜオンブーはパンパの象徴なのですか？',a:'平らで開けた草原では、その広い樹冠が木陰をつくり、遠くからも見えるため目印になりました。作家や画家はこの木を休息、広がり、孤独のイメージに変えましたが、パンパの景観はけっして一様ではありません。'},
  ],
  fuentes:[
   {nombre:'José Hernández · La vuelta de Martín Fierro 第10歌（スペイン語）',url:'/leer/vuelta/10/'},
   ...OMBU_EXTERNAS,
  ],
  seguir:[{t:'ガウチョ文化のナイフとファコン',href:'/ja/zasshi/facon/'},{t:'マテ茶、パンパの飲み物',href:'/ja/zasshi/mate/'},{t:'詩を読む',href:'/ja/yomu/'},{t:'文化マガジン',href:'/ja/zasshi/'}],
  sobre:SOBRE_OMBU,menciona:MENC_OMBU},
};
