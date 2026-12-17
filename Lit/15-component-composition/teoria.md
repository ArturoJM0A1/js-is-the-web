# Component Composition

## Teoría

En Lit la composición permite que un componente utilice otros componentes Lit o Web Components como parte de su plantilla. Los hijos pueden recibir valores mediante property binding, atributos, eventos y slots. La composición facilita reutilizar piezas de interfaz y separar responsabilidades.

## Reglas prácticas

- Define contratos claros entre componente padre e hijo.
- Pasa objetos y arrays mediante property binding.
- Propaga eventos personalizados para comunicar acciones del hijo.
- Usa slots cuando el consumidor necesite controlar parte del contenido.

## Error frecuente

No acoples el padre a la estructura interna del Shadow DOM de sus hijos; usa su API pública.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
