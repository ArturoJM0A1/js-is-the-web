# Pseudo-clases

## Teoría

Las pseudo-clases seleccionan elementos según su estado, posición o relación con otros elementos, sin requerir una clase escrita en el HTML. Ejemplos comunes son `:hover`, `:focus`, `:active`, `:checked`, `:disabled`, `:first-child`, `:nth-child()` y `:not()`.

## Reglas prácticas

- Usa `:hover` para estados de puntero, no como único acceso a información.
- Usa `:focus-visible` para mostrar foco de teclado.
- `:nth-child()` cuenta posiciones entre hermanos.
- `:checked` selecciona controles marcados.
- `:not()` excluye elementos que coincidan con un selector.

## Error frecuente

No elimines el indicador de foco sin proporcionar una alternativa clara para usuarios de teclado.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
