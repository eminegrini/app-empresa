# Deploy en Vercel

## Variables de entorno

Configurar en Vercel:

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

Cuando conectes un CMS o API externa, agregar:

```bash
NEXT_PUBLIC_API_URL=https://api.tu-dominio.com
```

## Configuración del proyecto

- Framework Preset: `Next.js`
- Install Command: `npm install`
- Build Command: `npm run build`
- Development Command: `npm run dev`

## Deploy por CLI

```bash
npm install
npm run build
npx vercel
```

Para producción:

```bash
npx vercel --prod
```

## Deploy conectado a Git

1. Subir el proyecto a GitHub, GitLab o Bitbucket.
2. Importar el repositorio desde Vercel.
3. Configurar `NEXT_PUBLIC_SITE_URL`.
4. Deploy.

Después de asignar dominio final, actualizar `NEXT_PUBLIC_SITE_URL` para que metadata, canonical, sitemap y robots apunten al dominio correcto.
