# Box Model

## Teoría

El modelo de caja describe cómo se calcula el espacio que ocupa un elemento: contenido, padding, borde y margen. Con `content-box`, el ancho declarado corresponde al contenido y se suman padding y borde. Con `border-box`, el ancho declarado incluye contenido, padding y borde, lo que facilita controlar dimensiones.

## Reglas prácticas

- `width` y `height` definen el tamaño según `box-sizing`.
- Padding queda dentro del borde; margin queda fuera.
- Los márgenes verticales pueden colapsar en ciertos contextos.
- `box-sizing: border-box` suele ser una base práctica global.

## Error frecuente

No confundas padding con margin: el primero aumenta el espacio interior y el segundo separa la caja de otras cajas.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
