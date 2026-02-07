# ZAGA – Holding / Próximamente

Sitio temporal (holding / maintenance) para ZAGA.

## Objetivo

Publicar una pantalla profesional de “Work in progress” mientras el producto real está en desarrollo.

## Alcance

- **Página única** (`/`) con contenido estático.
- **Deploy target**: Vercel.
- **SEO básico** (title, description y OpenGraph).

## No incluye (por diseño)

- **Formularios** (captación de leads)
- **CTAs** (WhatsApp u otros)
- **Links externos**
- **Consumo de APIs** / backend / API routes
- **Lógica de negocio**

## Requisitos

- Node.js (LTS recomendado)
- npm

## Correr en local

```bash
npm install
npm run dev
```

Abrí `http://localhost:3000`.

## Build de producción

```bash
npm run build
npm run start
```

## Deploy en Vercel

- Importá el repositorio en Vercel como proyecto **Next.js**
- Sin variables de entorno requeridas
- Asigná el dominio `zaga.com.ar` desde **Settings → Domains**
