# FLuxia S.A.S.

Sitio web corporativo estático de FLuxia S.A.S., construido con React, Vite y Tailwind CSS. La experiencia está disponible en español y mantiene los canales oficiales de contacto: WhatsApp `+57 301 594 2866` y [Facebook](https://www.facebook.com/share/1DFqmb1adr/).

## Desarrollo local

Requiere Node.js 22 o superior y pnpm 10. Instala las dependencias y ejecuta el servidor de desarrollo:

```bash
pnpm install
pnpm dev
```

Para validar la aplicación y generar el build de producción:

```bash
pnpm check
VITE_BASE_PATH=/fluxia-sas-web/ pnpm build
```

El sitio compilado queda en `dist/public`.

## GitHub Pages

El repositorio incluye `.github/workflows/deploy-pages.yml`. Cada cambio enviado a la rama `main` instala las dependencias, configura automáticamente la base con el nombre real del repositorio, compila `dist/public` y lo publica mediante GitHub Pages.

Después de crear o importar el repositorio, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente de despliegue. El workflow realizará el primer despliegue automáticamente. La dirección final tendrá este formato:

```text
https://4guirreceo-source.github.io/fluxia-sas-web/
```

Los recursos visuales están dentro de `client/public/assets`, por lo que el sitio no depende de rutas privadas ni de almacenamiento externo. El proyecto utiliza enlaces directos a WhatsApp y Facebook; no incluye formularios ni backend.
