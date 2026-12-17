# Pseudo-elementos

## Teoría

Los pseudo-elementos seleccionan y estilizan una parte de un elemento o crean una caja generada que no necesita existir en el HTML. Los más usados son `::before`, `::after`, `::first-letter`, `::first-line`, `::selection` y `::marker`. `::before` y `::after` requieren normalmente la propiedad `content`.

## Reglas prácticas

- Usa doble dos puntos (`::`) en la sintaxis moderna.
- `::before` y `::after` generan contenido dentro de la caja del elemento.
- El contenido generado es principalmente presentacional.
- `::marker` permite estilizar el marcador de listas.

## Error frecuente

No coloques información imprescindible solo en `content`; puede no estar disponible de forma consistente para tecnologías de asistencia.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
