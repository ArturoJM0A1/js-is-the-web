# Custom Events

## Teoría

Los Custom Events permiten que un componente comunique acciones o cambios mediante el sistema estándar de eventos del DOM. Se crean con `new CustomEvent(nombre, opciones)` y se envían con `dispatchEvent()`. `detail` transporta datos; `bubbles` y `composed` controlan el recorrido del evento.

## Reglas prácticas

- Usa un nombre de evento claro y específico.
- Coloca los datos públicos en `detail`.
- Establece `bubbles: true` si debe propagarse por ancestros.
- Establece `composed: true` si necesita cruzar el límite de Shadow DOM.
- Considera `cancelable: true` solo si el componente admite cancelar la acción.

## Error frecuente

Los eventos personalizados no burbujean ni cruzan Shadow DOM por defecto; configura las opciones según el contrato público.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
