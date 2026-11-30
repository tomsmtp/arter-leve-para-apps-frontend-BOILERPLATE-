# Preact Frontend Boilerplate

Starter leve para apps frontend **sem o peso do React**.

## Stack

- [Preact](https://preactjs.com/) + Vite
- [DaisyUI](https://daisyui.com/) + Tailwind CSS 4
- [Preact Signals](https://preactjs.com/guide/v10/signals/)
- [preact-router](https://github.com/preactjs/preact-router)
- [Bugsink](https://www.bugsink.com/) via `@sentry/browser`
- Client HTTP em `src/api`
- Three.js

## Começar

```bash
cp .env.example .env
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Variáveis de ambiente

Copie `.env.example` → `.env`:

| Variável | Descrição |
|----------|-----------|
| `VITE_SENTRY_DSN` | DSN do projeto Bugsink |
| `VITE_API_URL` | Base URL da API (sem `/` no final) |

O arquivo `.env` **não** vai para o repositório.

## Estrutura

```
src/
  api/           # client HTTP (fetch)
  components/    # UI reutilizável
  pages/         # páginas + rotas
  signals/       # estado reativo
  styles/        # Tailwind + tema DaisyUI
  utils/         # helpers (Bugsink, etc.)
  App.jsx
  main.jsx
```

## Tema

Tema customizado `ocean` (verde oceano) em `src/styles/index.css`.  
Troque com `data-theme` no `index.html` ou edite o `@plugin "daisyui/theme"`.

## Scripts

| Comando | Uso |
|---------|-----|
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | build em `dist/` |
| `npm run preview` | preview do build |
