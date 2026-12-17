# Tagged Template Literals (html)

## Teoría

El tag `html` de Lit es una función etiquetadora de template literals. Recibe fragmentos estáticos y expresiones dinámicas, y produce una plantilla que Lit puede actualizar eficientemente. Las interpolaciones pueden contener texto, números, plantillas, arrays de nodos y directivas de Lit.

## Reglas prácticas

- Importa `html` desde `lit`.
- Usa backticks para delimitar la plantilla.
- Interpola expresiones con `${...}`.
- El escape y tratamiento de valores se realiza mediante el sistema de plantillas de Lit; evita convertir datos no confiables en HTML sin sanitización.

## Error frecuente

No confundas `html` de Lit con una cadena HTML común; produce una plantilla que interpreta Lit.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
