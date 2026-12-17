# Observables

## Teoría

Un Observable representa una secuencia de valores que puede emitirse a lo largo del tiempo. Se crea normalmente con `new Observable()` o mediante creadores como `of`, `from`, `interval` y `fromEvent`. El flujo no empieza a emitir hasta que alguien se suscribe; puede emitir cero o más valores y terminar con `complete` o `error`.

## Reglas prácticas

- Crea el flujo y define cómo emite valores.
- La suscripción activa la ejecución.
- Un Observable puede emitir múltiples valores.
- Al finalizar, libera recursos asociados a la suscripción.
- La mayoría de Observables son lazy, aunque pueden diseñarse flujos compartidos.

## Error frecuente

Crear un Observable no ejecuta necesariamente su productor; recuerda suscribirte o conectarlo a otro flujo.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
