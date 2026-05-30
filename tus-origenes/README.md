# Tus Orígenes x el Mundo — Sitio Web Institucional

Sitio web SPA (Single Page Application) para el estudio jurídico especializado en genealogía, ciudadanías y visas.

## Estructura del proyecto

```
tus-origenes/
├── index.html          # HTML principal (SPA)
├── css/
│   └── style.css       # Estilos completos con variables CSS
├── js/
│   └── script.js       # Lógica SPA, partículas, tabs, formulario
├── img/                # Carpeta para imágenes (logo embebido como SVG inline)
└── README.md
```

## Stack

- **HTML5** semántico
- **CSS3** puro con variables custom (sin frameworks)
- **JavaScript Vanilla** (sin dependencias)
- **Google Fonts**: Cormorant Garamond + Lato (via CDN)

## Cómo usar

1. Clonar o descargar la carpeta `tus-origenes/`
2. Abrir `index.html` en cualquier navegador moderno
3. No requiere servidor ni build tools

## Secciones

| Sección | Hash | Descripción |
|---------|------|-------------|
| Inicio | `#inicio` | Hero con logo animado y orbes |
| Genealogía | `#genealogia` | 4 cards de servicios |
| Ciudadanías | `#ciudadanias` | 8 tabs: italiana, española, alemana, croata, polaca, francesa, portuguesa, argentina |
| Visas | `#visas` | 5 tabs: España, EE.UU., Canadá, Australia, Au Pair |
| Contacto | `#contacto` | Formulario con validación + datos de contacto |
| Testimonios | — | Siempre visible (fuera del flujo SPA) |

## Funcionalidades JS

| Función | Descripción |
|---------|-------------|
| `initParticles()` | Canvas con 40 partículas flotantes y conexiones |
| `showSection(id, pushState)` | Navegación SPA con animación |
| `getSectionFromHash()` | Lee la sección desde el hash de la URL |
| `initHeaderScroll()` | Clase `.scrolled` en el header al hacer scroll |
| `initBurger()` | Menú mobile con burger button |
| `closeMobileMenu()` | Cierra el menú mobile |
| `switchCiudadania(key)` | Cambia tabs y paneles de ciudadanías |
| `initCiudadanias()` | Registra event listeners de tabs |
| `switchVisa(key)` | Cambia tabs y paneles de visas |
| `initVisas()` | Registra event listeners de tabs de visas |
| `initContactForm()` | Validación de formulario + mensaje de éxito |
| `initScrollReveal()` | IntersectionObserver para animaciones al scroll |

## Paleta de colores

| Variable | Valor | Uso |
|----------|-------|-----|
| `--primary` | `#A2CD4B` | Verde lima principal |
| `--primary-dark` | `#709248` | Verde bosque |
| `--accent` | `#0B90A5` | Turquesa (hovers especiales) |
| `--bg` | `#EEF3E2` | Fondo general |
| `--bg-card` | `#F7FBF0` | Fondo cards |
| `--text-dark` | `#1A2810` | Texto principal |

## Contacto del negocio

- **WhatsApp**: +54 9 11 6020-0523
- **Fundadoras**: Maria Fernanda Blasi / Maria Jose Quintero
- **Trayectoria**: desde 23/09/2022

## Personalización rápida

Todas las variables de color y tipografía están en `:root { }` al inicio de `style.css`. Para cambiar el color primario, solo modificar `--primary`.
