# Bella Hair Studio

Sitio web completo para una peluquería boutique ficticia, construido con **React + Vite + React Router**.

## Stack

- React 18
- Vite
- React Router (navegación real entre páginas, sin MUI — todo el diseño es CSS a medida para máximo control visual)
- CSS puro con variables (tokens de marca en `src/index.css`)

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

Abrí `http://localhost:5173`.

## Cómo generar el build de producción

```bash
npm run build
```

Esto genera la carpeta `dist/` lista para subir a hosting estático.

## Publicar en Hostinger

1. Corré `npm run build`.
2. Entrá al **hPanel de Hostinger** → **Administrador de archivos** (o usá FTP/SFTP).
3. Subí **todo el contenido** de la carpeta `dist/` (no la carpeta en sí) dentro de `public_html`.
4. Como el sitio usa React Router con URLs "limpias" (`/servicios`, `/reservas`, etc.), agregá un archivo `.htaccess` en `public_html` con:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

Esto evita que recargar `/servicios` o `/reservas` directamente devuelva un error 404.

## Estructura

```text
src/
├── assets/
├── components/     Navbar, Footer, Button, ServiceCard, TestimonialCard,
│                    GalleryGrid, BookingForm, BeforeAfterSlider, MobileActionBar
├── data/
│   └── content.js  Todo el contenido ficticio (servicios, precios, equipo, contacto)
├── hooks/
│   ├── useReveal.js         animaciones fade-in al hacer scroll
│   └── useDocumentTitle.js  title + meta description por página
├── pages/          Home, Services, About, Gallery, Booking, Contact
├── styles/
│   └── shared.css  estilos compartidos entre páginas (headers, CTA final)
├── App.jsx         rutas
├── main.jsx
└── index.css       tokens de diseño (colores, tipografías)
```

## Antes de publicar — checklist de contenido ficticio a reemplazar

Todo vive en `src/data/content.js`:

- [ ] **Imágenes**: actualmente usan URLs de Unsplash como placeholder. Reemplazar por fotografía real del salón (`IMG`).
- [ ] **Precios y duraciones**: son orientativos (`FEATURED_SERVICES`, `SERVICE_CATEGORIES`).
- [ ] **Datos de contacto**: dirección, teléfono, WhatsApp, email e Instagram son ficticios (`CONTACT`). El número de WhatsApp (`whatsappNumber`) debe ir sin `+` ni espacios, ej: `59899123456`.
- [ ] **Equipo**: nombres, roles y fotos de `TEAM`.
- [ ] **Testimonios**: `TESTIMONIALS` son de ejemplo.
- [ ] **Mapa** en `/contacto`: hoy es un placeholder estilizado; se puede reemplazar por un iframe de Google Maps si se prefiere un mapa real.
- [ ] El formulario de reservas (`BookingForm.jsx`) hoy simula el envío en el cliente (muestra el estado de éxito directamente). Para producción, conectar el `handleSubmit` a un backend, servicio de email (ej. Formspree) o integración de calendario real.

## Diseño

- **Colores**: fondo `#F7F3EE`, negro carbón `#2B2927`, taupe `#8B7463`, nude/cobre `#C5A48A`, blanco `#FFFFFF`.
- **Tipografías**: Cormorant Garamond (títulos, vía Google Fonts) + DM Sans (texto y UI).
- **Elemento signature**: slider interactivo de antes/después (arrastrable con mouse/touch y accesible por teclado) en la sección de resultados de Home.
