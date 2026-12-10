# Guía de Despliegue — Portafolio (GitHub Pages)

El portafolio es una SPA estática construida con **React 19 + TypeScript + Vite**. Se publica en **GitHub Pages** mediante el workflow [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml), que se ejecuta en cada push a `main` o de forma manual.

- **URL de producción:** `https://dherrera-software.github.io/Portafolio/`
- **Origen del sitio:** acciones de GitHub (artefacto `dist/`), sin rama `gh-pages`.
- **Base path:** GitHub Pages sirve un sitio de proyecto bajo `/<repositorio>`; el workflow obtiene ese valor con `actions/configure-pages` y lo pasa a Vite como `VITE_BASE_PATH`.

---

## 1. Configuración inicial (solo una vez)

1. En GitHub entra a **Settings → Pages** del repositorio.
2. En **Build and deployment → Source**, selecciona **GitHub Actions**.
3. Haz push a `main` o ejecuta el workflow desde **Actions → Deploy to GitHub Pages → Run workflow**.

> Si Pages no está habilitado, el paso `actions/configure-pages` falla con un error indicando que no se encontró el sitio de Pages. Habilítalo y vuelve a ejecutar el workflow.

---

## 2. Qué hace el workflow

| Paso | Detalle |
|------|---------|
| Checkout | Clona el repositorio (`actions/checkout@v7`) |
| pnpm | Instala pnpm 12 (`pnpm/action-setup@v6`) |
| Node | Node.js 22 con caché de pnpm (`actions/setup-node@v7`) |
| Build | `pnpm install --frozen-lockfile` y `pnpm build` con `VITE_BASE_PATH` = salida `base_path` de Pages |
| Upload | Sube `dist/` con `actions/upload-pages-artifact@v5` |
| Deploy | Publica el artefacto con OIDC mediante `actions/deploy-pages@v5` |

Permisos y concurrencia ya están declarados en el workflow:

```yaml
permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true
```

---

## 3. Variables de entorno

El portafolio **no requiere variables `VITE_...` obligatorias**: todo el contenido está en el bundle y no consume APIs.

| Nombre | Obligatoria | Descripción |
|--------|-------------|-------------|
| `VITE_BASE_PATH` | No | La inyecta el workflow desde `actions/configure-pages`. En local vale `/` por defecto. Solo es necesario definirla si se publica bajo otra subruta o dominio raíz. |

`vite.config.ts` usa `base: process.env.VITE_BASE_PATH || '/'`, por lo que los assets (`CV_Diego_Herrera.pdf`, imágenes) se resuelven desde `/Portafolio/` en GitHub Pages.

---

## 4. Verificar el build de Pages en local

```bash
# Bash / macOS / Linux
VITE_BASE_PATH=/Portafolio/ pnpm install --frozen-lockfile
VITE_BASE_PATH=/Portafolio/ pnpm build
pnpm preview
```

```powershell
# PowerShell (Windows)
$env:VITE_BASE_PATH='/Portafolio/'; pnpm install --frozen-lockfile
$env:VITE_BASE_PATH='/Portafolio/'; pnpm build
pnpm preview
```

`pnpm preview` sirve `dist/` en local; comprueba que el CV, las imágenes y la terminal (`Ctrl + K`) funcionan.

---

## 5. Despliegue manual (sin push)

Desde GitHub: **Actions → Deploy to GitHub Pages → Run workflow → Run workflow**.

El despliegue también se puede relanzar desde la pestaña **Actions** tras un fallo, una vez corregida la causa.

---

## 6. Resolución de problemas

| Síntoma | Causa y solución |
|---------|------------------|
| `Get Pages site failed` | Pages no está habilitado. Ve a **Settings → Pages → Source → GitHub Actions**. |
| 404 en imágenes, favicon o CV | El build se hizo sin `VITE_BASE_PATH=/Portafolio/`. Revisa el paso **Build** del workflow o reconstruye en local con la variable. |
| La web se ve sin estilos | Confirma que el paso **Upload artifact** usó `dist` y que `pnpm build` terminó correctamente. |
| Falla la instalación de pnpm | Verifica que `pnpm-lock.yaml` esté versionado y que la versión de pnpm del workflow (12) coincida con la local. |
| El workflow no aparece | Asegúrate de que el archivo esté en `.github/workflows/` y de que la rama por defecto sea `main`. |
| El deploy se queda en cola | La concurrencia `pages` cancela ejecuciones anteriores; espera a que termine la ejecución activa. |

---

## 7. Cloudflare Pages (alternativa)

El repositorio conserva el script `deploy:cf` para publicar manualmente en Cloudflare Pages:

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm deploy:cf   # npx wrangler pages deploy dist
```

Para Cloudflare Pages **no** definas `VITE_BASE_PATH`, ya que el sitio se sirve en la raíz del dominio (`/`). También puedes conectar el repositorio desde el dashboard con build command `pnpm install --frozen-lockfile && pnpm build` y output `dist`.

---

## 8. Pasos posteriores al despliegue

1. Copia la URL `https://dherrera-software.github.io/Portafolio/` en los enlaces de los proyectos y en tu perfil si corresponde.
2. Comprueba que la terminal interactiva (`Ctrl + K`), el toggle de tema y la descarga del CV funcionan en la URL publicada.
3. Si configuras un dominio personalizado en **Settings → Pages → Custom domain**, actualiza `og:url` y `og:image` en `index.html`.
