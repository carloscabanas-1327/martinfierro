# Ficha editorial — José Hernández y la masonería

**MARTINFIERRO.ORG · Revista / Autor y época · 17 de diciembre de 2026**

Estado: BORRADOR REVISADO — auditoría documental complementaria incorporada; originales y revisión independiente aún pendientes. Manuscrito archivado en un PR en borrador; no incorporado a la web ni publicado.

## Propuesta SEO

- H1: José Hernández y la masonería: documentos, logias y huellas en el Martín Fierro.
- Title: ¿Fue José Hernández masón? Documentos y Martín Fierro.
- Meta description: Un diploma de 1864 y fuentes históricas permiten reconstruir la relación de José Hernández con la masonería y examinar sus posibles huellas en el Martín Fierro.
- Slug propuesto: /revista/jose-hernandez-masoneria/
- Intención: informativa, histórica y literaria.
- Keyword principal: jose hernandez mason (ortografía natural en el texto).
- Keywords secundarias: José Hernández y la masonería, Martín Fierro y la masonería, logia Asilo del Litoral, Constante Unión, simbolismo masónico.

## Keyword Planner: consulta previa a la redacción

Consulta realizada a Google Ads mediante el worker ANUNCIANTES: Argentina, español, 16 meses, modo ideas, 14 semillas y 15 filas. Solicitada y recibida antes de redactar (17/12/2026 hora argentina, 18/12/2026 UTC). 

| Consulta | Búsquedas promedio mensuales |
| --- | ---: |
| jose hernandez mason | 10 |
| jose hernandez masoneria | Sin dato |
| josé hernández masón | Sin dato |
| martin fierro masoneria | Sin dato |
| martín fierro masón | Sin dato |
| jose hernandez logia masonica | Sin dato |
| masoneria martin fierro | Sin dato |
| masonería argentina josé hernández | Sin dato |
| jose hernandez y la masoneria | Sin dato |
| simbolismo masonico martin fierro | Sin dato |
| martin fierro simbologia masonica | Sin dato |
| logia asilo del litoral | Sin dato |
| logia constante union corrientes | Sin dato |
| jose hernandez espiritismo | Sin dato |

La fila adicional sugerida «jose gregorio hernandez espiritismo» (0 búsquedas mensuales) pertenece a otra persona: descartada. No sumar variantes ni asimilar valores vacíos a cero. La competencia publicitaria LOW de la keyword medida no equivale a dificultad SEO.

Trazabilidad interna: el registro íntegro de Keyword Planner se conserva en el repositorio privado de consultas; solicitarlo al responsable editorial si se requiere auditar el resultado.

## Integración editorial propuesta

- Tipo de nota: cultural-documental. Rótulo: Autor y época.
- Enlaces internos: la biografía de José Hernández, el archivo documental, la biblioteca crítica, La vuelta (cantos 32 y 33). Los enlaces al lector ya están insertados en el manuscrito. Verificar las rutas reales de las demás secciones en la rama antes de integrar.
- Tarjetas internas: al cierre de las secciones sobre el diploma, la lectura literaria y la crítica, según Orden Maestra de Tarjetas; solo a contenidos existentes y pertinentes. No duplicar el texto de la tarjeta ni crear enlaces ficticios.
- Imagen principal: preferencia por fotografía documental auténtica del diploma de 1864, previa autorización de reutilización o comprobación de una licencia aplicable. Fuente: catálogo BNMM Vidas de Hernández, p. 40; original atribuido al Archivo Histórico de la Gran Logia. No recortar el documento de manera engañosa, no generar ni alterar un facsímil. Si no se obtiene autorización, usar una imagen editorial original alusiva, identificada explícitamente como recreación, sin fabricar documentos o rasgos personales. Preparar las versiones hero y tarjeta WebP conforme directivas del proyecto.
- Bilingüismo: español preparado; versión inglesa redactada el 18/12/2026 en `jose-hernandez-and-freemasonry.md` (borrador, misma estructura y salvedades; versos en español con traducción literal propia). Falta revisión de la versión inglesa por una segunda lectura y definir slug inglés (propuesta: /en/magazine/jose-hernandez-freemasonry/) al integrar; sin hreflang hacia contenido inexistente.
- Schema y canonical: configurar durante integración Astro con las convenciones reales del sitio y su fecha/autor editorial verificables. No inventar autor, fecha de publicación ni licencias.

## Control documental y traspaso

- Se cotejaron de nuevo el epígrafe y las dos mitades del diploma (BN pp. 40–41), Ludmer p. 96, Bonaudo, Alvarez Rus, Barcia y ambas estrofas. Véase [auditoría documental complementaria](auditoria-documental-2026-12-17.md), [informes recibidos](informes-de-verificacion-recibidos.md) y [solicitudes archivísticas](solicitudes-archivisticas.md).
- Confirmar exactitud de fechas de iniciación, grados, cargos y logias solo si se obtienen los registros originales. Conservar las discrepancias si no se resuelven.
- Lectura exhaustiva del corpus de prensa no realizada; no hacer afirmaciones negativas absolutas.
- No está comprobado el contenido del reel de Instagram que dio origen a la investigación; el manuscrito no depende de ese reel.
- Pendientes previos a publicación: revisión independiente, verificación final de hipervínculos y permisos de imagen, adaptación a Astro, revisión inglesa conforme normativa del proyecto y validación del PR. Ninguna autorización de publicación inferida.


## Complemento al corte

Se incorporó [matriz de evidencia](matriz-evidencia-ABC.md), [informes nuevos](informes-recibidos-tanda-06.md) y rastreo archivístico. El borrador sigue EN EDICIÓN; los cargos de Corrientes y fecha/logia de iniciación permanecen pendientes de actas. No se envió correspondencia.

- Nuevo respaldo: [Anuario bibliográfico de 1881](rastreo-internet-archive-tanda-06.md), entrada 546 del volumen 1881–1882 de Escobar; Almanaque 1875 ANH. No resolver artificialmente la cronología.

- 18/12/2026: ajustado el manuscrito en español (Almanaque 1875 con años de instalación y salvedad; Escobar 1881–1882 con grado, extensión y límite de lo que prueba; pendientes) y redactada la versión inglesa. Siguen sin comprobar la tabla del Almanaque en el PDF original (no abrió) ni el ejemplar 1880–1881.

- 18/12/2026 (páginas del sitio, PR #219): creadas `/revista/jose-hernandez-masoneria/` y `/en/magazine/jose-hernandez-freemasonry/` con `ArticuloRevista` (texto en `src/data/articulo-masoneria.ts`, generado desde los dos .md). Salen con `noindex`, aviso visible de borrador, sin imagen (falta autorización del diploma) y SIN registrar en sitemap, hreflang/equivalencias, fechas, tarjetas de la revista ni índice general. Al publicar con OK de Carlos: quitar `noindex` y `aviso`, registrar esos seis puntos, sumar imagen autorizada y quitar las dos excepciones de `scripts/auditar-enlaces.py` y `scripts/verificar-antes-de-pr.sh`.
- 18/12/2026: imagen provisoria = retrato histórico de Hernández (Wikimedia Commons, dominio público, el mismo de /jose-hernandez/; enlazado, no copiado). Diploma de 1864: falta autorización de la Gran Logia (Archivo Histórico) y condiciones de la Biblioteca Nacional (© 2026 el catálogo); pedido redactado, sin enviar. Carlos pidió que se le consulte cada quincena si se mandan los correos.
- 18/12/2026: Carlos autorizó publicar («Ok para publicar. Revisar inglés. Publicar en los otros idiomas»). Inglés revisado (se quitó el artículo «the» ante Martín Fierro, como el resto del sitio). Versiones breves en it, pt, fr, de, ru, zh y ja con las mismas salvedades; las páginas pasan a indexables y se registran en equivalencias/hreflang, sitemap, fechas, tarjetas de cada revista, índice general, it-edizione, en-reference e imagenes.csv. Imagen: retrato histórico (Commons); el diploma sigue pendiente de permiso de la Gran Logia. Las revisiones de las versiones breves por hablantes nativos siguen pendientes.

