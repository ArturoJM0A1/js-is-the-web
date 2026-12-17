# Variables CSS (Custom Properties)

## Teoría

Las custom properties permiten almacenar valores reutilizables en CSS. Se declaran con un nombre que empieza por `--` y se consumen mediante `var()`. Participan en la cascada y pueden heredarse; también pueden definirse en un ámbito local para variar el tema de una sección.

## Reglas prácticas

- Declara tokens globales en `:root`.
- Usa `var(--token, valor-alternativo)` para definir un fallback.
- Las variables heredan como propiedades normales.
- JavaScript puede leerlas o actualizarlas mediante `style.setProperty()`.

## Error frecuente

Una variable CSS no es una macro textual: su valor se resuelve en el contexto donde se utiliza y puede heredarse.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
