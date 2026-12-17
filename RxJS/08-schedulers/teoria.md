# Schedulers

## Teoría

Los schedulers de RxJS controlan cuándo y en qué contexto se ejecutan las acciones y notificaciones de un flujo. Permiten coordinar ejecución síncrona, temporizada o relacionada con el ciclo de eventos. Entre los más conocidos están `queueScheduler`, `asapScheduler`, `asyncScheduler` y `animationFrameScheduler`.

## Reglas prácticas

- Usa schedulers solo cuando necesites controlar el contexto de ejecución.
- `asyncScheduler` es útil para trabajo temporizado.
- `animationFrameScheduler` coordina trabajo con el siguiente frame de animación.
- `observeOn()` cambia el scheduler de las notificaciones; `subscribeOn()` controla dónde se inicia la suscripción.

## Error frecuente

Un scheduler no convierte automáticamente trabajo pesado en procesamiento paralelo ni crea otro hilo.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
