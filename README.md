# Diego Herrera — Portafolio | Desarrollador Full Stack Junior 🚀

> Aplicación web interactiva y moderna desarrollada con **React 19**, **TypeScript** y **Vite**, rediseñada con el sistema **Cobalt Bento**: layout bento, paleta azul índigo + teal, tipografía **Outfit / DM Sans / Fira Code**, modo claro/oscuro, terminal interactiva ejecutable (`Ctrl + K`) y enlaces directos a proyectos destacados en producción. Base de diseño en `stitch_portfolio_enhancement_project/`.

---

## 🌐 Demo & Proyectos en Vivo

| Proyecto | Descripción | Demo en Vivo | Repositorio |
|---|---|:---:|:---:|
| **FileFlow** | Conversor web sobre Cloudflare Workers & Hono, con opción de escritorio | [▶️ Probar FileFlow](https://dherrera-software.github.io/FileFlow/) | [GitHub](https://github.com/dherrera-software/FileFlow) |
| **FileFlow Desktop** | Conversor local offline con Tauri 2 y motor Rust (50 formatos / 476 rutas) | [⬇️ Descargar instalador](https://dherrera-software.github.io/FileFlow/downloads/FileFlow-Setup.exe) | [GitHub](https://github.com/dherrera-software/FileFlow-Desktop) |
| **Pong – Retro Arcade** | Videojuego clásico con estética CRT, Phaser 4 e IA con 4 dificultades | [🕹️ Jugar Pong](https://dherrera-software.github.io/Pong/) | [GitHub](https://github.com/dherrera-software/Pong) |

---

## ⚡ Características de la Plataforma

* **🎨 Sistema Cobalt Bento:**
  Layout *bento* responsivo (hero, proyectos, sistemas privados, stack, experiencia, contacto), tarjetas blancas sobre canvas gris con bordes de `1px`, esquinas `16px`, cero sombras, acentos azul índigo + teal, tipografía *Outfit / DM Sans / Fira Code* y movimiento sutil `100–150ms`. Base en `stitch_portfolio_enhancement_project/concept_cobalt_bento` + `concept_cobalt_bento_mobile`.
* **💻 Terminal Interactiva de Comandos (`InteractiveTerminal`):**
  Consola accesible mediante el atajo global **`Ctrl + K`** o el botón **Ctrl+K** de la navegación; una sola entrada, sin botón flotante. Comandos en tiempo real:
  `help`, `projects`, `fileflow`, `desktop` (descarga el instalador de FileFlow Desktop), `pong`, `skills`, `experience`, `contact`, `cv`, `theme`, `clear`, `exit`.
* **🌓 Modo Oscuro / Claro con Persistencia:**
  Toggle visual en el header con icono Sol/Luna y sincronización en `localStorage`.
* **🔗 Tarjetas de Proyectos con Enlace Directo:**
  Las tarjetas de *FileFlow* y *Pong* redirigen a las aplicaciones desplegadas en vivo, mientras que *FileFlow Desktop* descarga su instalador Windows (13 conversiones en la web vs. 50 formatos / 476 rutas en el motor Rust). Todas incluyen captura, botón de código fuente y apertura en pestaña nueva.
* **📑 Navegación por Paneles (estilo Cobalt Bento):**
  La navbar superior conmuta el contenido entre **Proyectos**, **Sistemas privados**, **Stack**, **Experiencia**, **Formación** y **Contacto**; el hero permanece visible. Funciona en desktop y mobile, marca el panel activo y se integra con comandos de terminal (`projects`, `privados`, `experience`, `skills`, `contact`). Barra superior de progreso de lectura.
* **📄 Descarga Directa de Currículum:**
  Botón integrado para descargar `CV_Diego_Herrera.pdf` tanto en el Hero como en la sección de Contacto y desde la terminal.
* **🏛️ Arquitectura Modular (Clean Code):**
  Estructura tipada estrictamente en TypeScript (`src/types/portfolio.ts`), separación por custom hooks (`useTheme`, `useScrollProgress`) y hojas de estilo modulares en `src/styles/`. El rediseño mantiene los módulos separados por responsabilidad.

---

## 🛠️ Stack Técnico del Desarrollador

**Uso diario**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat&logo=nodedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-4479A1?style=flat&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)
![REST APIs](https://img.shields.io/badge/REST_APIs-0ea5e9?style=flat&logoColor=white)

**Con experiencia**

![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat&logo=githubactions&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=flat&logo=figma&logoColor=white)
![PrimeReact](https://img.shields.io/badge/PrimeReact-6366F1?style=flat&logo=primereact&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Hono](https://img.shields.io/badge/Hono-E36002?style=flat&logo=hono&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=flat&logo=cloudflare&logoColor=white)
![Tauri 2](https://img.shields.io/badge/Tauri_2-24C8DB?style=flat&logo=tauri&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-DEA584?style=flat&logo=rust&logoColor=white)
![Phaser](https://img.shields.io/badge/Phaser_4-8A2BE2?style=flat&logoColor=white)
![Scrum / Kanban](https://img.shields.io/badge/Agile-Scrum%20%2F%20Kanban-0ea5e9?style=flat)

**Conocimientos base**

![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=flat&logo=php&logoColor=white)
![C#](https://img.shields.io/badge/C%23-239120?style=flat&logo=csharp&logoColor=white)
![.NET](https://img.shields.io/badge/.NET_8-512BD4?style=flat&logoColor=white)
![Java](https://img.shields.io/badge/Java-ED8B00?style=flat&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat&logo=springboot&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=flat&logo=linux&logoColor=black)
![Render](https://img.shields.io/badge/Render-46E3B7?style=flat&logo=render&logoColor=black)

---

## 💼 Experiencia Laboral

* **Empresoft Peru S.A.C.** · *Practicante de Desarrollo Full Stack (2025 – Presente)*
  - Análisis de lógica de negocio de sistemas legacy y migración hacia arquitecturas web modernas con Next.js (+20% mantenibilidad de código).
  - Implementación de componentes de interfaz con Next.js y PrimeReact, siguiendo fielmente los prototipos de Figma.
  - Control de versiones y despliegue continuo con Git y GitHub Flow.
* **VAFTEC PERU S.A.C.** · *Practicante Frontend React.js (2024 – 2025)*
  - Desarrollo frontend de la plataforma web Bigsei con diseño responsivo para dispositivos móviles y de escritorio.
  - Librería de componentes modulares en React.js (-15% tiempo de desarrollo).
  - Optimización del rendimiento mediante gestión eficiente de estado y carga diferida de módulos.

---

## 🎓 Formación Académica

**SENATI** · *Técnico en Ingeniería de Software con Inteligencia Artificial (Feb. 2024 – Jul. 2027, esperado)*  
Carrera dual orientada a desarrollo escalable, arquitectura de sistemas, modelado de bases de datos relacionales y no relacionales, POO y algoritmia.

---

## 🚀 Instalación y Ejecución Local

Para ejecutar el portafolio en tu entorno local:

```bash
# 1. Clonar el repositorio
git clone https://github.com/dherrera-software/Portafolio.git
cd Portafolio

# 2. Instalar dependencias con pnpm
pnpm install

# 3. Iniciar el servidor de desarrollo
pnpm dev

# 4. Compilar para producción
pnpm build

# 5. Previsualizar el bundle de producción
pnpm preview
```

---

## ☁️ Despliegue en Cloudflare Pages

El portafolio es un sitio estático (React + Vite) y se publica en **Cloudflare Pages** conectando el repositorio de Git. Ya no se usa GitHub Actions.

### Desde el Dashboard (recomendado)

1. Entra a **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Autoriza tu cuenta de GitHub, selecciona el repositorio **Portafolio** y la rama `main`.
3. Configura el build:

   | Ajuste | Valor |
   |--------|-------|
   | Framework preset | Vite (o *None*) |
   | Root directory | `/` (raíz del repositorio) |
   | Build command | `pnpm install --frozen-lockfile && pnpm build` |
   | Build output directory | `dist` |
   | Node version | `22` (variable de entorno `NODE_VERSION=22`) |

4. En **Settings → Environment variables** no hay variables `VITE_...` obligatorias. Opcionalmente define `VITE_BASE_PATH` si publicas bajo una subruta (por defecto `/`).
5. Pulsa **Save and Deploy**. Cada push a `main` generará un nuevo despliegue automáticamente.

La URL será `https://<nombre-del-proyecto>.pages.dev` (por ejemplo `https://portafolio.pages.dev/`).

### Despliegue manual (opcional)

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm deploy:cf   # npx wrangler pages deploy dist
```

Si Wrangler solicita el nombre del proyecto, usa el mismo del Dashboard (o añade `--project-name <nombre>`).

### Después del despliegue

Actualiza la tabla **Demo & Proyectos en Vivo** de este README y los campos `liveUrl`/`downloadUrl` en `src/data/portfolioData.ts` con las URLs finales de Cloudflare Pages de FileFlow y Pong.

Consulta la [**Guía de Despliegue**](docs/deployment.md) para más detalle.

---

## 📬 Contacto

* 📧 **Email:** [dherrera200106@gmail.com](mailto:dherrera200106@gmail.com)
* 💼 **LinkedIn:** [linkedin.com/in/diego-herrera-282b3a432](https://linkedin.com/in/diego-herrera-282b3a432)
* 🐙 **GitHub:** [github.com/dherrera-software](https://github.com/dherrera-software)
* 📍 **Ubicación:** Lima, Perú
