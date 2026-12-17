# Modules (Import / Export)

## Teoría

Los módulos ES dividen una aplicación en archivos con responsabilidades específicas. `export` expone valores y `import` permite utilizarlos desde otros módulos. Cada módulo tiene su propio ámbito y se evalúa una sola vez por URL dentro del entorno de módulos. Los módulos pueden exportar varios nombres o un valor por defecto.

## Reglas prácticas

- Usa exportaciones nombradas para varios elementos relacionados.
- Usa `export default` cuando el módulo tenga una exportación principal.
- Las rutas relativas suelen incluir la extensión `.js` en navegador.
- El HTML debe cargar el punto de entrada con `<script type="module">`.

## Error frecuente

Abrir el HTML directamente con `file://` puede impedir las importaciones; ejecuta el proyecto mediante un servidor local.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
