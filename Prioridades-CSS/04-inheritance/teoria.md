# Inheritance

## Teoría

La herencia permite que ciertas propiedades CSS pasen desde un elemento ancestro a sus descendientes. Propiedades relacionadas con texto, como `color`, `font-family` y `line-height`, suelen heredarse; propiedades de caja, como `margin`, `padding` y `border`, normalmente no. Los valores globales `inherit`, `initial`, `unset` y `revert` controlan la resolución de valores.

## Reglas prácticas

- Comprueba si una propiedad se hereda antes de duplicarla en cada selector.
- `inherit` fuerza el valor heredado del padre.
- `initial` usa el valor inicial de la especificación.
- `unset` actúa como `inherit` en propiedades heredadas y como `initial` en las demás.
- Custom properties normalmente se heredan.

## Error frecuente

No esperes que el margen o el borde del padre se copien a sus hijos: esas propiedades no se heredan normalmente.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
