# Promises

## Teoría

Una Promise representa el resultado futuro de una operación asíncrona. Puede estar pendiente, cumplida o rechazada. Se consume mediante `.then()`, `.catch()` y `.finally()`. Una cadena de promesas transmite el valor devuelto por cada callback; lanzar un error provoca el rechazo de la cadena.

## Reglas prácticas

- Devuelve promesas desde los callbacks para encadenar operaciones.
- Usa `.catch()` para manejar errores.
- `.finally()` se ejecuta tanto al cumplir como al rechazar.
- `Promise.all()` falla si una de las promesas falla; `Promise.allSettled()` espera todos los resultados.

## Error frecuente

Olvidar `return` dentro de un `.then()` puede romper el encadenamiento esperado.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
