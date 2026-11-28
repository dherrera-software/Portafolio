# Guía de Despliegue — Portafolio (Cloudflare Pages)

El portafolio es una SPA estática construida con **React 19 + TypeScript + Vite**. Se publica en **Cloudflare Pages** conectando el repositorio de Git; no hay GitHub Actions ni backend.

---

## 1. Configurar Cloudflare Pages

1. Entra en [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Autoriza tu cuenta de GitHub y selecciona el repositorio **Portafolio** y la rama `main`.
3. Configura el build:

   | Ajuste | Valor |
   |--------|-------|
   | Framework preset | Vite (o *None*) |
   | Root directory | `/` (raíz del repositorio) |
   | Build command | `pnpm install --frozen-lockfile && pnpm build` |
   | Build output directory | `dist` |
   | Node version | `22` (variable `NODE_VERSION=22`) |

4. Pulsa **Save and Deploy**. Cloudflare compilará e publicará automáticamente en cada push a `main`.

La URL de producción será `https://<nombre-del-proyecto>.pages.dev` (en esta guía se usa como ejemplo `https://portafolio.pages.dev/`).

---

## 2. Variables de entorno

El portfolio **no requiere variables `VITE_...` obligatorias**: todo el contenido está en el bundle y no consume APIs.

| Nombre | Obligatoria | Descripción |
|--------|-------------|-------------|
| `NODE_VERSION` | No (recomendada `22`) | Alinear la versión de Node con el build local |
| `VITE_BASE_PATH` | No |Por defecto `/`. Solo si se publica bajo una subruta, p. ej. `/Portafolio/` |

`vite.config.ts` usa `base: process.env.VITE_BASE_PATH || '/'`, por lo que los assets (`CV_Diego_Herrera.pdf`, imágenes) se resuelven desde la raíz del dominio en Cloudflare Pages.

---

## 3. Despliegue manual con Wrangler (opcional)

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm deploy:cf   # npx wrangler pages deploy dist
```

Si Wrangler pregunta por el nombre del proyecto, indica el mismo usado en el Dashboard (o pasa `--project-name <nombre>`).

---

## 4. Pasos posteriores al despliegue

1. Copia la URL `pages.dev` (o configura un **Custom domain** en *Settings → Custom domains*).
2. Actualiza los enlaces de la tabla *Demo & Proyectos en Vivo* en `README.md` y los campos `liveUrl` / `downloadUrl` de `src/data/portfolioData.ts` con las URLs reales de FileFlow y Pong en Cloudflare.
3. Comprueba que el terminal interactivo (`Ctrl + K`) y la descarga del CV funcionan en la URL publicada.

---

## 5. Resolución de problemas

| Síntoma | Causa y solución |
|---------|------------------|
| 404 en imágenes o CV | Revisa `VITE_BASE_PATH`; en Pages debe estar vacío (base `/`). |
| Build falla por pnpm | Confirma que `pnpm-lock.yaml` está en el repo; puedes fijar `PNPM_VERSION=10.31.0`. |
| La web se ve sin estilos | Comprueba que el output directory sea `dist` y que `pnpm build` termine correctamente en local. |
| Cambias una variable y no se aplica | Las variables `VITE_...` se inyectan al compilar: vuelve a desplegar después de cambiarlas. |
