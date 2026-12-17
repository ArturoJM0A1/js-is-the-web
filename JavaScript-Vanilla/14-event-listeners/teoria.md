# Event Listeners

## Teoría

Los eventos notifican acciones o cambios que ocurren en el navegador, como clics, escritura, envío de formularios o carga de recursos. `addEventListener()` registra una función que se ejecuta cuando sucede el evento. El objeto evento contiene información como el elemento origen, las teclas pulsadas y los datos del formulario.

## Reglas prácticas

- Registra eventos con `addEventListener(tipo, callback)`.
- Usa `event.target` para el origen y `event.currentTarget` para el elemento que registra el listener.
- `preventDefault()` cancela el comportamiento predeterminado cuando aplica.
- Puedes retirar un listener con `removeEventListener()` usando la misma referencia de función.

## Error frecuente

No pases `miFuncion()` al registrar el listener porque eso ejecuta la función de inmediato; pasa `miFuncion`.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
