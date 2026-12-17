# Arrow Functions

## Teoría

Las arrow functions son una sintaxis compacta para crear funciones. Pueden omitir llaves y `return` cuando el cuerpo contiene una sola expresión. A diferencia de las funciones tradicionales, no crean su propio `this`, `arguments` ni pueden usarse como constructores. Son especialmente útiles en callbacks y transformaciones de arrays.

## Reglas prácticas

- Con un parámetro se pueden omitir los paréntesis; con cero o varios, no.
- Para devolver un objeto literal directamente, envuélvelo entre paréntesis.
- El `this` se toma del contexto léxico externo.
- No sustituyas automáticamente todos los métodos por arrow functions.

## Error frecuente

Una arrow function como método de objeto no recibe el `this` del objeto. Usa sintaxis de método cuando necesites ese comportamiento.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
