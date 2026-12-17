# Custom Elements

## Teoría

Custom Elements es una API nativa para definir etiquetas HTML propias, como `<user-card>`. Una clase extiende normalmente `HTMLElement` y se registra mediante `customElements.define()`. El nombre debe contener un guion y no puede registrarse dos veces con el mismo nombre.

## Reglas prácticas

- El nombre personalizado debe incluir `-`.
- Define la clase antes de registrar el elemento.
- Los elementos autónomos extienden `HTMLElement`.
- Comprueba `customElements.get(nombre)` antes de registrar en entornos donde el código pueda cargarse más de una vez.

## Error frecuente

No uses un nombre de etiqueta ya reservado por HTML ni intentes registrar dos clases con el mismo nombre.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
