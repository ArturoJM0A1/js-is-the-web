# Objetos

## Teoría

Los objetos almacenan información mediante pares clave-valor. Las propiedades pueden consultarse con notación de punto o corchetes, y los métodos son funciones guardadas como propiedades. Los objetos pueden anidarse y pasarse por referencia; asignar una variable a otra no crea una copia independiente.

## Reglas prácticas

- Usa punto para nombres de propiedad conocidos y corchetes para claves dinámicas.
- `Object.keys()`, `Object.values()` y `Object.entries()` permiten recorrer propiedades.
- `const` protege la referencia, no congela el objeto.
- `structuredClone()` permite copiar estructuras clonables en entornos compatibles.

## Error frecuente

La comparación `objA === objB` compara identidad, no que sus propiedades tengan el mismo contenido.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
