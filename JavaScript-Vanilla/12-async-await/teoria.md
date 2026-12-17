# Async / Await

## Teoría

`async` y `await` permiten escribir código basado en promesas con una estructura secuencial. Una función `async` siempre devuelve una Promise. `await` pausa la ejecución de esa función hasta que la promesa se resuelve o rechaza, sin bloquear el hilo principal. Los errores se manejan con `try/catch`.

## Reglas prácticas

- Usa `try/catch` alrededor de operaciones que puedan fallar.
- `await` solo puede usarse dentro de funciones `async` o en módulos con top-level await.
- Para operaciones independientes, considera ejecutarlas en paralelo con `Promise.all()`.
- Devuelve resultados de la función para que quien la invoque pueda esperarlos.

## Error frecuente

Esperar cada petición en secuencia cuando no depende de la anterior puede hacer el proceso innecesariamente lento.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
