# BA Arquitectos & Desarrolladores — Web Premium Simple

Landing premium institucional desarrollada con Next.js, TypeScript, Tailwind CSS y Framer Motion.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abrir:

```text
http://localhost:3000
```

## Build de producción

```bash
npm run build
```

## Deploy en Netlify

Configuración recomendada:

```text
Build command: npm run build
Publish directory: .next
```

El archivo `netlify.toml` ya incluye esa configuración.

## Estructura principal

```text
src/app/page.tsx              Página principal
src/components/               Componentes reutilizables
src/data/contact.ts           Datos de contacto, redes y enlaces
src/data/projects.ts          Proyectos, imágenes y galerías
public/images/ba/             Imágenes finales usadas por la web
```

## Notas

- No subir `node_modules`, `.next`, `_assets`, `.git`, `.vercel` o `.netlify` al ZIP final.
- Las imágenes finales usadas por la demo están en `public/images/ba/`.
- Para una publicación final de cliente, confirmar autorización de uso de fotos y logos.
