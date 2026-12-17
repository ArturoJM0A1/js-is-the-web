# Custom Element Lifecycle

## Teoría

El ciclo de vida de un Custom Element está formado por callbacks que el navegador invoca ante cambios concretos. Entre los más importantes están `connectedCallback()`, `disconnectedCallback()`, `attributeChangedCallback()`, `adoptedCallback()` y, en algunos navegadores modernos, `connectedMoveCallback()` para movimientos preservados. No se llama manualmente al ciclo: lo administra el navegador.

## Reglas prácticas

- Mantén la inicialización repetible cuando un nodo pueda desconectarse y reconectarse.
- Limpia recursos y listeners al desconectarse.
- Declara atributos observados mediante `observedAttributes`.
- No asumas que `connectedCallback()` se ejecutará una sola vez.

## Error frecuente

Un componente puede entrar y salir del DOM varias veces. Evita duplicar listeners o intervalos en cada conexión.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
