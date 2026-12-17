# Arrays

## Teoría

Un array es una colección ordenada e indexada desde cero. Puede contener valores de distintos tipos y cambiar de tamaño. Sus elementos se consultan con corchetes y su longitud está disponible en `length`. Los métodos mutadores modifican el array original; otros devuelven un nuevo array.

## Reglas prácticas

- El primer índice es `0`; el último es `array.length - 1`.
- `push()` y `pop()` trabajan al final; `unshift()` y `shift()` al inicio.
- `map()`, `filter()` y `slice()` no modifican el array original.
- `sort()` y `splice()` sí lo modifican.

## Error frecuente

`sort()` ordena como texto por defecto. Para números usa `(a, b) => a - b`.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
