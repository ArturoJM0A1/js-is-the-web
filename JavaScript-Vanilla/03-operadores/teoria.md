# Operadores

## Teoría

Los operadores permiten construir expresiones aritméticas, comparar valores, combinar condiciones, asignar resultados y controlar valores opcionales. JavaScript distingue igualdad estricta (`===`) de igualdad con coerción (`==`). Los operadores lógicos pueden devolver uno de sus operandos, no necesariamente un booleano.

## Reglas prácticas

- Prefiere `===` y `!==` para evitar conversiones implícitas.
- `&&` exige que ambos operandos sean truthy; `||` busca el primer truthy.
- `??` usa el valor de la derecha solo cuando el de la izquierda es `null` o `undefined`.
- `?.` permite acceder de forma segura a propiedades opcionales.

## Error frecuente

`||` reemplaza también `0`, `false` y `""`; usa `??` cuando esos valores sean válidos.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
