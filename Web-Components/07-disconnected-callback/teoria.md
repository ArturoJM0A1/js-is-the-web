# disconnectedCallback()

## Teoría

`disconnectedCallback()` se ejecuta cuando un Custom Element se desconecta del documento. Permite limpiar intervalos, observadores y listeners registrados en objetos externos. El método ayuda a evitar fugas de memoria y trabajo innecesario cuando el componente deja de estar visible o conectado.

## Reglas prácticas

- Limpia timers con `clearInterval()` o `clearTimeout()`.
- Desconecta `MutationObserver`, `ResizeObserver` e `IntersectionObserver` cuando corresponda.
- Retira listeners externos si no se registraron con una señal abortable.
- Diseña la reconexión para que el componente pueda volver a funcionar.

## Error frecuente

No elimines recursos permanentes que el componente necesita conservar sin volver a crearlos en `connectedCallback()`.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
