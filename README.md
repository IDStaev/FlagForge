# FlagForge

A self-hosted Capture The Flag platform. Teams start their own copy of a vulnerable app, find the flag, and score points.

## Requirements

- pnpm 12
- Docker with Compose
- gitleaks

## Run it

```bash
pnpm install
cp .env.example .env
pnpm db:up
pnpm db:migrate
pnpm dev
```

Open http://localhost:5173. A green dot means the API and the database are running.
