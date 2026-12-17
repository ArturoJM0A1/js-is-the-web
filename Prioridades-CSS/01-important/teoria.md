# !important

## Teoría

`!important` marca una declaración como importante y altera el orden normal de prioridad de la cascada. No es un selector ni una propiedad: es una anotación aplicada al valor de una declaración. Entre declaraciones importantes todavía intervienen origen, capa, especificidad y orden de aparición.

## Reglas prácticas

- Evita usarlo como solución habitual a conflictos de estilos.
- Las declaraciones importantes de usuario pueden prevalecer sobre las importantes del autor.
- El orden de capas para declaraciones importantes se invierte respecto al orden normal.
- Una declaración importante no hace que la regla sea imposible de sobrescribir en todos los contextos.

## Error frecuente

Añadir `!important` indiscriminadamente crea una cascada difícil de mantener y suele producir más `!important`.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
