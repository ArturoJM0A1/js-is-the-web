# styleMap

## Teoría

`styleMap` es una directiva de Lit para asignar estilos inline a partir de un objeto. Las claves representan propiedades CSS en camelCase o formato CSS compatible; los valores representan sus valores. Es útil cuando una propiedad dinámica controla pocos estilos calculados.

## Reglas prácticas

- Importa `styleMap` desde `lit/directives/style-map.js`.
- Pasa un objeto de estilos dentro de `style`.
- Para propiedades CSS personalizadas usa su nombre con guiones.
- Mantén las reglas estáticas en `static styles` y limita el estilo dinámico a valores variables.

## Error frecuente

No uses styleMap para sustituir una hoja de estilos completa; separa estructura estática y valores dinámicos.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
