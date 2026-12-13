# I Rally & Concentración Histórica Classic Motor

Web oficial del **I Rally & Concentración Histórica Classic Motor**, organizado por el Classic Motor Club. Trabajo DIW-T1 de 2º DAW (Desarrollo de Interfaces Web).

- **Repositorio:** https://github.com/Haooyii/irally-classic-motor
- **Web desplegada:** https://irally-classic-motor.netlify.app

## Páginas

| Ruta | Contenido |
|---|---|
| `/inicio` | Banner del evento, vehículos destacados y mapa del punto de encuentro |
| `/vehiculos` | Catálogo filtrable en tiempo real (búsqueda, década y categoría) |
| `/vehiculos/:id` | Ficha técnica: año, categoría, motor, potencia e historial |
| `/itinerario` | Cronograma de la jornada y mapa de las etapas |
| `/inscripcion` | Formulario de piloto y vehículo con validación |
| `/guia-estilo` | Tokens de diseño en vivo: paleta, tipografía, botones en todos sus estados y componentes base |

## Tecnologías

- **Angular 22** con standalone components, `provideRouter` con lazy loading, `inject()` y el nuevo control flow (`@if`, `@for`).
- **Signals** (`signal`, `computed`) para el filtro del catálogo y el formulario.
- **Mock JSON** local en `src/app/data/`.
- **SCSS modular** con BEM: los tokens están en `src/styles/_variables.scss` y los parciales en `src/styles/`.
- **Mobile-first** con puntos de ruptura en 375, 768 y 1440 px.

## Cómo ejecutarlo

```bash
npm install
ng serve
```

Después, abre http://localhost:4200.

## Declaración de uso de IA

El detalle de cada ayuda está en [`AI-LOG.md`](AI-LOG.md).

| Herramienta | Para qué se usó | Qué hice / validé yo |
|---|---|---|
| Stitch | Generar un primer design system (*Heritage Rally Dark*), que después descarté | Lo comparé con otras propuestas y elegí otra dirección |
| Claude Code | Proponer direcciones visuales y hacer una maqueta HTML de referencia (dirección *Salpicadero*), que no se usa como código del proyecto | Elegí la dirección y pedí cambios de márgenes, título y etiqueta de categoría |
| Gemini | Generar el SVG del logo (volante) | Elegí la idea y comprobé el resultado |
| Claude Code | Orientación sobre estructura, rutas y BEM; configuración de Prettier | Creé el proyecto, las páginas base, las rutas y el HTML de la cabecera |
| Claude Code | Escribió la mayor parte del código: estilos SCSS, modelos, mock JSON, servicios, resolver, páginas, componentes y formulario. También buscó las fotos con licencia libre (Wikimedia Commons) | Revisé el código y lo estudié con una guía propia; pedí fotos reales; detecté fallos de diseño en el navegador (formulario, tabla de botones y desbordamiento) y comprobé los arreglos |

Las fotos de los vehículos son de Wikimedia Commons. El autor y la licencia de cada una aparecen en su ficha técnica.

## Cláusula

«El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
