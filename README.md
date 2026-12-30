# JOMRivas | Portafolio profesional 🌐

[![Website Status](https://img.shields.io/website?url=https%3A%2F%2Fjomrivas.com&up_message=Online&down_message=Offline&style=for-the-badge)](https://jomrivas.com)

Código fuente de mi sitio personal y portafolio: **[jomrivas.com](https://jomrivas.com)**.

**Mauricio Rivas** — QA Automation Engineer · UX/UI Designer & Product Builder. El sitio reúne mi trayectoria en **QA y automatización funcional**, **IA aplicada a la calidad** y **diseño web e identidad de marca**.

---

### 🧭 Contenido del sitio

Página única con estas secciones:

| Sección | Qué muestra |
|---|---|
| **Inicio** | Presentación y accesos rápidos a proyectos y contacto |
| **Sobre mí** | Perfil profesional y enfoque de trabajo |
| **Habilidades** | Herramientas agrupadas por área, con nivel de dominio |
| **Experiencia** | Experiencia laboral en QA y automatización |
| **Proyectos** | Portafolio con filtros por categoría y estado |
| **Voluntariado** | Trayectoria en el Movimiento Scout |
| **Contacto** | Correo, LinkedIn, GitHub y WhatsApp |

**Proyectos destacados**

- **Proyecto Atlas** — agente de IA para generar casos de prueba a partir de historias de usuario.
- **Ecosistema de Automatización OmniPay** — framework E2E de regresión para punto de venta.
- **OmniQ (QA Copilot)** — copiloto de QA con modelos de lenguaje y quality gate con aprobación humana.
- **Galdámez & Aparicio** — landing page, rediseño 2026.
- **Plataforma de inscripciones GS1** — inscripción anual digital.
- **Identidad de marca Clan Maya G1** — logotipo, identidad visual, manual de marca y sitio oficial.
- **Calendario de asistencia Clan Maya G1** — aplicación web de asistencia sabatina.

Los filtros de proyectos son: *QA & Automatización · IA aplicada · Diseño & Web · Comunidad* y *Activo · En desarrollo · Concluido*.

> Los proyectos de cliente se describen solo a nivel de capacidad y resultado, sin datos internos.

---

### 🎨 Diseño

- **Estética técnica y sobria:** fondo navy, acentos azul y cian, tipografía geométrica.
- **Tokens en `:root`:** colores, radios, sombras y fuentes se declaran una sola vez en `css/style.css`.

| Token | Valor | Uso |
|---|---|---|
| `--navy` | `#0D1B2A` | Fondo principal |
| `--blue` | `#1A6CF6` | Superficies y botones |
| `--blue-text` | `#4D8DFF` | Texto azul (contraste AA) |
| `--cyan` | `#00D4E8` | Acentos y foco |
| `--white` | `#F8FAFF` | Texto principal |

- **Tipografías (Google Fonts):** Space Grotesk (títulos), Inter (texto) y JetBrains Mono (detalles técnicos).

---

### ♿ Accesibilidad

- Contraste **WCAG 2.1 AA** en todo el texto.
- Enlace **“Saltar al contenido”** y foco visible (`:focus-visible`) en todos los elementos interactivos.
- Navegación por teclado: los enlaces internos mueven el foco a su sección. El menú móvil tiene `aria-expanded`, se cierra con `Esc` y bloquea el contenido de fondo mientras está abierto.
- Respeta **`prefers-reduced-motion`**: sin animaciones ni desplazamiento suave.
- Texto alternativo en imágenes y aviso para lectores de pantalla en los enlaces que abren otra pestaña.

---

### 🛠️ Stack

- **HTML5, CSS3 y JavaScript vanilla.** Sin frameworks, sin build step y sin dependencias.
- **Google Fonts** es el único recurso externo.
- **Apache (`.htaccess`):** HTTPS forzado, dominio canónico sin `www`, cabeceras de seguridad, compresión GZIP, caché del navegador y página 404 propia.

---

### 🚀 Estructura del proyecto

```text
jomrivas.github.io/
├── index.html              # Página principal
├── 404.html                # Página de error
├── .htaccess               # Configuración de Apache
├── css/
│   └── style.css           # Estilos y tokens de diseño
├── js/
│   └── main.js             # Interacciones: menú, filtros, cursor, animaciones
├── img/
│   ├── logo_m_2026.png     # Logotipo
│   ├── perfil_2026.jpg     # Foto de perfil
│   ├── favicon-32.png      # Favicon
│   ├── apple-touch-icon.png
│   └── omniq/              # Imágenes enlazadas desde el proyecto OmniQ
└── README.md
```

---

### 💻 Desarrollo local

```powershell
python -m http.server 5500
# Abrir http://localhost:5500
```

**Versionado de caché:** el servidor guarda CSS y JS en caché durante un año. Cada vez que cambies `css/style.css` o `js/main.js`, actualiza el parámetro `?v=` en `index.html` (por ejemplo, `style.css?v=2026-12-29b`).

---

### 📬 Contacto

[jomrivas.com](https://jomrivas.com/#contacto)
