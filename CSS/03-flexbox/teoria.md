# Flexbox

## Teoría

Flexbox es un modelo de distribución unidimensional: organiza elementos en una fila o columna y permite controlar alineación, espacio y flexibilidad. El contenedor se convierte en flex container con `display: flex`; sus hijos directos pasan a ser flex items.

## Reglas prácticas

- `flex-direction` define el eje principal.
- `justify-content` alinea sobre el eje principal.
- `align-items` alinea sobre el eje transversal.
- `gap` define separación entre elementos.
- `flex-wrap` permite pasar elementos a otra línea.

## Error frecuente

La dirección de los ejes cambia con `flex-direction`; no asumas que `justify-content` siempre alinea horizontalmente.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
