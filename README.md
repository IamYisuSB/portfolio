# Portfolio — Jesús Guerrero

Sitio estático (HTML/CSS/JS puro, sin frameworks ni build step). Se puede abrir
directamente o desplegar en cualquier hosting estático (Netlify, Vercel, GitHub
Pages, Cloudflare Pages...).

## Cómo verlo en local

Necesitas servirlo con un servidor local (no vale abrir el `index.html` con
doble clic porque el navegador bloquea algunas peticiones con `file://`):

```bash
# con Python
python -m http.server 8000

# o con Node
npx serve .
```

Luego abre `http://localhost:8000`.

## Estructura

```
index.html          Estructura de la página (contenedores vacíos para el contenido dinámico)
css/styles.css       Todos los estilos (tema claro/oscuro, responsive)
js/data.js           TODO el contenido editable: habilidades, experiencia, formación, proyectos, galería
js/i18n.js           Traducciones ES/EN
js/theme.js          Lógica del tema claro/oscuro
js/main.js           Renderizado dinámico, menú, lightbox, animaciones
assets/img/          Imágenes (foto de perfil, galería, proyectos)
```

## Cómo añadir tu foto de perfil

Guarda tu foto como `assets/img/profile.jpg` (cuadrada funciona mejor). Si no
existe, se muestra automáticamente un avatar de iniciales de repuesto.

## Cómo añadir proyectos

Edita el array `PROJECTS` en `js/data.js`:

```js
const PROJECTS = [
  {
    title: 'Nombre del proyecto',
    description: { es: 'Descripción breve.', en: 'Short description.' },
    image: 'assets/img/projects/mi-proyecto.jpg', // opcional
    tags: ['WordPress', 'Elementor'],
    link: 'https://sitio-del-cliente.com', // opcional
    repo: 'https://github.com/usuario/repo', // opcional
  },
];
```

Mientras el array esté vacío se muestra un estado "Próximamente".

## Cómo añadir fotos a la galería

Coloca las imágenes en `assets/img/gallery/` y añade una entrada por cada una
en el array `GALLERY` de `js/data.js`:

```js
const GALLERY = [
  { src: 'assets/img/gallery/foto1.jpg', caption: { es: 'Descripción', en: 'Caption' } },
];
```

Al hacer clic se abren en un visor a pantalla completa (lightbox).

## Cómo añadir/editar habilidades

En `SKILLS` (`js/data.js`). Cada habilidad puede llevar:
- `icon`: slug de [simpleicons.org](https://simpleicons.org) (p. ej. `'wordpress'`, `'javascript'`) — se carga el logo real de la marca automáticamente.
- `fallback`: uno de `'puzzle'`, `'cpu'`, `'sparkles'`, `'database'` para cuando no existe un logo de marca (herramientas no-code, IA genérica, etc.).

## Descargar CV en PDF (opcional)

Si quieres añadir un botón de "Descargar CV", coloca el PDF en
`assets/cv/CV-Jesus-Guerrero.pdf` y añade un enlace en el hero de `index.html`,
por ejemplo:

```html
<a href="assets/cv/CV-Jesus-Guerrero.pdf" class="btn btn--outline" download>Descargar CV</a>
```

Recuerda usar una versión del CV con solo información del sector tecnológico.

## Desplegar

Cualquiera de estas opciones funciona sin configuración adicional, porque no
hay build step:

- **Netlify / Vercel**: arrastra la carpeta o conecta el repo, sin comando de build.
- **GitHub Pages**: sube el contenido a un repo y activa Pages sobre la rama principal.
- **Cloudflare Pages**: igual que Netlify, sin build command.
