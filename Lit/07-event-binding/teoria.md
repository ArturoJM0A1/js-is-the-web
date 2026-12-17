# Event Binding (@event)

## Teoría

El binding de eventos de Lit conecta un evento DOM con un manejador mediante la sintaxis `@nombreEvento`. La expresión puede ser una función o un objeto listener compatible. En los manejadores de métodos de la clase, Lit gestiona el contexto de `this` al enlazar el listener.

## Reglas prácticas

- Usa `@click`, `@input`, `@change` y otros nombres de eventos DOM.
- Puedes pasar el objeto evento al método.
- Prefiere métodos de clase o callbacks estables cuando corresponda.
- Retira lógica compleja del marcado y colócala en métodos.

## Error frecuente

En un binding de evento se utiliza `@click`, no `onclick` ni `.onclick`.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
