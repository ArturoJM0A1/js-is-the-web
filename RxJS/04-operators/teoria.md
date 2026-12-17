# Operators

## Teoría

Los operadores son funciones que transforman, filtran, combinan o controlan flujos de Observables. Operadores como `map`, `filter`, `tap`, `take`, `switchMap`, `mergeMap`, `concatMap` y `catchError` se aplican a un Observable para producir otro Observable.

## Reglas prácticas

- Elige `map` para transformar y `filter` para seleccionar emisiones.
- Usa `tap` para efectos secundarios de diagnóstico, no para transformar datos.
- Usa `switchMap` para cancelar la operación anterior cuando llega una nueva entrada.
- Usa `concatMap` para conservar orden; `mergeMap` para concurrencia.
- Controla errores cerca del flujo que pueda recuperarse.

## Error frecuente

`map` y `switchMap` no son intercambiables: el segundo aplana un Observable interno y administra sus suscripciones.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
