# customElements.define()

## Teoría

`customElements.define(nombre, constructor, opciones)` registra una clase en el registro de Custom Elements del documento. Después del registro, el navegador puede crear, actualizar y reconocer etiquetas con ese nombre. La API también permite definir elementos personalizados basados en un elemento HTML existente mediante la opción `extends` (elementos personalizados incorporados, con compatibilidad que debe comprobarse).

## Reglas prácticas

- Usa un nombre único que incluya guion.
- Registra la clase una sola vez.
- `customElements.get()` permite comprobar si existe un registro.
- `customElements.whenDefined()` devuelve una Promise que se resuelve al registrar el nombre.

## Error frecuente

El registro es por ventana/documento; un nombre ya definido no se puede redefinir.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
