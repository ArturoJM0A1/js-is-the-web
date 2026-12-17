# Media Queries

## Teoría

Las media queries aplican reglas CSS cuando se cumplen condiciones del dispositivo o del entorno, como el ancho del viewport, orientación, resolución o preferencias del usuario. Se utilizan para crear diseños adaptables y respetar preferencias de accesibilidad como movimiento reducido o esquema de color.

## Reglas prácticas

- Usa `@media (min-width: ...)` para enfoques mobile-first.
- Define puntos de quiebre según el contenido, no solo modelos de dispositivos.
- Considera `prefers-reduced-motion`.
- Considera `prefers-color-scheme` cuando el diseño admita temas.

## Error frecuente

Un breakpoint elegido sin probar el contenido puede provocar saltos de layout o desbordamientos.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
