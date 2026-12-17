# Tipos de datos

## Teoría

Los valores de JavaScript pertenecen a tipos primitivos o son objetos. Los primitivos incluyen `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol` y `null`. Arrays, funciones, fechas y objetos ordinarios son valores de tipo objeto (las funciones tienen además comportamiento invocable). JavaScript es dinámico: una variable puede recibir valores de distintos tipos.

## Reglas prácticas

- Usa `typeof` para inspeccionar la mayoría de los primitivos.
- `typeof null` devuelve `"object"` por una peculiaridad histórica.
- Usa `Array.isArray()` para identificar arrays.
- `Number.isNaN()` comprueba el valor `NaN` sin coerciones.

## Error frecuente

No uses `typeof` como única validación de `null` o arrays. Comprueba esos casos de forma explícita.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
