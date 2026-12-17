# Display

## Teoría

`display` determina cómo participa una caja en el layout. `block` crea una caja de bloque; `inline` fluye dentro de una línea; `inline-block` combina flujo en línea con dimensiones de caja; `none` elimina la caja del layout; `flex` y `grid` activan modelos de distribución para los hijos.

## Reglas prácticas

- `display: block` ocupa el ancho disponible por defecto.
- `inline` no acepta dimensiones de caja como un bloque normal.
- `inline-block` permite ancho y alto conservando el flujo en línea.
- `display: none` elimina el elemento del layout y del árbol de accesibilidad visual habitual.
- `visibility: hidden` conserva el espacio.

## Error frecuente

No uses `display: none` cuando solo quieras ocultar visualmente pero mantener espacio reservado.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
