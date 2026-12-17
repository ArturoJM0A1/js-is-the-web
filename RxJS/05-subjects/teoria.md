# Subjects

## Teoría

Un Subject es al mismo tiempo un Observable y un Observer: puede recibir valores mediante `next()` y emitirlos a sus suscriptores. A diferencia de un Observable frío típico, un Subject comparte las notificaciones entre los suscriptores activos. Puede completarse o terminar con error.

## Reglas prácticas

- Suscríbete para recibir notificaciones compartidas.
- Emite mediante `next(valor)`.
- Llama a `complete()` cuando el flujo ya no deba emitir.
- Expón `asObservable()` si quieres ocultar la capacidad pública de emitir.

## Error frecuente

No expongas un Subject mutable a cualquier consumidor si solo debería poder leer el flujo.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
