# Etiquetas `clip-` para el CREADOR GENERAL (orden de Carlos, 19/12/2026)

Siete metas en el `<head>` (no son para Google): clip-visuals, clip-avoid, clip-mood y clip-category en inglés; clip-hook, clip-points y clip-cta en el idioma de la página.

Los textos viven en `src/data/clip-etiquetas.json`, con la ruta de la página como clave (`/revista/facon/`). `src/layouts/Base.astro` las escribe solo si la ruta tiene entrada. Para una página nueva, sumá su entrada ahí. No llevan etiquetas: autor, contacto, privacidad, términos, índices, listados y categorías.

Reglas: sin comillas dobles ni HTML, separador `;`, 5 búsquedas de imagen de 3 a 6 palabras, 3 a 6 en avoid, gancho de menos de 12 palabras, exactamente 3 puntos de menos de 15 palabras que estén en la página, cta con el dominio sin enlaces, 2 a 4 palabras de mood, categoría de Pixabay en minúscula.
