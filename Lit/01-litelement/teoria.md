# LitElement

## Teoría

`LitElement` es la clase base de Lit para crear Web Components con renderizado declarativo y actualizaciones reactivas. Los componentes se registran como Custom Elements y generan su interfaz con plantillas `html`. Lit actualiza las partes necesarias de la plantilla en lugar de reconstruir todo el DOM en cada render.

## Reglas prácticas

- Instala Lit (`npm install lit`) y usa un entorno que resuelva el paquete.
- Extiende `LitElement`.
- Declara propiedades reactivas y define `render()`.
- Registra el componente con `customElements.define()`.
- Usa nombres de etiqueta con guion.

## Error frecuente

El ejemplo requiere un servidor de desarrollo o bundler que resuelva el import `lit`; no funciona abriendo el archivo como `file://`.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
