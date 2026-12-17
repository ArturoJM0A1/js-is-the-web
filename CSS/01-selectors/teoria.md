# Selectores

## Teoría

Los selectores determinan qué elementos HTML reciben un conjunto de reglas CSS. Pueden seleccionar por tipo, clase, ID, atributo, estado, relación jerárquica o combinaciones. Los selectores forman parte del cálculo de cascada y contribuyen a la especificidad de cada declaración.

## Reglas prácticas

- Tipo: `p`; clase: `.card`; ID: `#app`.
- Atributo: `[disabled]` o `[data-state="open"]`.
- Descendiente: `.menu a`; hijo directo: `.menu > a`.
- Agrupa selectores con comas y usa `:is()` o `:where()` cuando convenga.

## Error frecuente

No uses IDs para todo; las clases suelen facilitar reutilización y mantenimiento.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
