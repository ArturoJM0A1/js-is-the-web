# classMap

## Teoría

`classMap` es una directiva de Lit que aplica clases CSS según un objeto cuyas claves son nombres de clase y cuyos valores indican si deben estar activas. Es útil para reflejar estados como seleccionado, deshabilitado, destacado o con error sin construir cadenas manualmente.

## Reglas prácticas

- Importa `classMap` desde `lit/directives/class-map.js`.
- Usa la directiva en el atributo `class`.
- Las claves del objeto son los nombres de clase.
- Los valores deben ser truthy o falsy según el estado deseado.

## Error frecuente

La directiva debe usarse en el binding de `class`; no reemplaza selectores CSS ni define los estilos.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
