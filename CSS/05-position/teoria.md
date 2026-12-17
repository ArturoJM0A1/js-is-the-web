# Position

## Teoría

La propiedad `position` define cómo participa un elemento en el flujo y cómo se posiciona respecto a un marco de referencia. `static` es el valor normal; `relative` conserva su espacio y permite desplazar visualmente; `absolute` sale del flujo y se posiciona respecto al ancestro posicionado más cercano; `fixed` se ancla al viewport; `sticky` combina comportamiento relativo y fijación durante el desplazamiento.

## Reglas prácticas

- Usa `top`, `right`, `bottom` y `left` para ajustar elementos posicionados.
- Un ancestro con `position` distinto de `static` suele ser el marco de referencia de un absoluto.
- `z-index` controla el orden de apilamiento dentro de su contexto.
- `sticky` necesita un umbral, por ejemplo `top: 0`.

## Error frecuente

`position: absolute` no reserva espacio en el flujo; otros elementos se comportan como si no ocupara ese lugar.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
