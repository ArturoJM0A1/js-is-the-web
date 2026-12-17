# Subscriptions

## Teoría

Una Subscription representa la ejecución de un Observable y permite cancelarla mediante `unsubscribe()`. También puede agrupar varias suscripciones para cancelarlas juntas. La cancelación ejecuta la lógica de limpieza que el Observable haya registrado.

## Reglas prácticas

- Guarda la suscripción cuando necesites cancelarla explícitamente.
- Llama a `unsubscribe()` al dejar de necesitar el flujo.
- Agrupa recursos relacionados con `Subscription.add()`.
- En interfaces, vincula la vida de la suscripción al ciclo de vida del componente.

## Error frecuente

Las suscripciones a flujos finitos suelen finalizar solas; las suscripciones a flujos infinitos necesitan una estrategia de cancelación.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
