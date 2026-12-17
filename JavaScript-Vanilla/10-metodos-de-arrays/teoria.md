# Métodos de Arrays

## Teoría

Los métodos de arrays permiten transformar, filtrar, buscar, agregar y recorrer colecciones. `map()` transforma cada elemento, `filter()` conserva los que cumplen una condición, `find()` devuelve el primero que coincide y `reduce()` acumula un resultado. Algunos métodos modifican el array y otros producen nuevos valores.

## Reglas prácticas

- `map()` devuelve un array del mismo tamaño.
- `filter()` puede devolver cero o más elementos.
- `find()` devuelve un elemento o `undefined`.
- `some()` y `every()` devuelven booleanos.
- `reduce()` necesita un acumulador y es más claro cuando se proporciona un valor inicial.

## Error frecuente

No uses `map()` solo para ejecutar efectos secundarios; para eso utiliza `forEach()` o un bucle.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
