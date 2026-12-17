# BehaviorSubject

## Teoría

`BehaviorSubject` es un Subject que requiere un valor inicial y conserva el valor más reciente. Cuando un nuevo consumidor se suscribe, recibe inmediatamente el último valor y después las emisiones futuras. Es útil para representar un estado actual compartido.

## Reglas prácticas

- Crea el BehaviorSubject con un valor inicial.
- Lee el valor actual con `getValue()` o la propiedad `value` cuando sea apropiado.
- Actualiza mediante `next()`.
- Considera exponer `asObservable()` para que los consumidores no puedan emitir.

## Error frecuente

Un BehaviorSubject puede retener un objeto mutable; prefiere actualizaciones inmutables para que el estado sea predecible.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
