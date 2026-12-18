# Maylight CMS (Payload + MongoDB)

## Prerequisites

1. **MongoDB** running locally or a cloud URI (MongoDB Atlas is fine for the client).
   - Local: `mongod` or Docker: `docker run -d -p 27017:27017 --name maylight-mongo mongo:7`
   - Atlas: create a free cluster → Database Access + Network Access → connection string

2. Copy env:
   ```bash
   cp .env.example .env
   ```
   Set `MONGODB_URI` and a long `PAYLOAD_SECRET`.

## Install & run

```bash
npm install --legacy-peer-deps
npm run dev
```

- Site: http://localhost:3000  
- Admin: http://localhost:3000/admin  

On first visit to `/admin`, create the first admin user.

## Collections (v1)

| Collection | Purpose |
|------------|---------|
| **Users** | Admin login |
| **Media** | Image uploads (project gallery, etc.) |
| **Projects** | Project pages on the public site |

## Projects fields

Title, slug, category, client, country, location, address, start/completion dates, summary, description, services provided, cover image, gallery, published flag.

## Next steps

1. Seed a few projects in `/admin` (or we add a seed script).
2. Point `/projects` and `/projects/[slug]` at `getPublishedProjects` / `getProjectBySlug` (with static fallback).
3. Add Team, Leads (form submissions), optional Pages.

## Client comfort (MongoDB)

- Atlas free tier is enough to start.
- Share only the `/admin` URL + user account with the client.
- Media files store on disk under `media/` by default; later you can switch to S3/Cloudinary.

## Fix applied for admin 500 (create-first-user)

1. `(payload)/layout.tsx` now uses Payload `RootLayout` + `serverFunction` (required for `useConfig()`).
2. Public site lives under `(frontend)/` with its own Header/Footer so admin is not wrapped by the marketing layout.
3. Pin **exact** matching versions of `payload` and all `@payloadcms/*` packages (no `^`).
4. Use Next.js **15.4.11** (supported range for Payload 3).

After pulling these changes:

```bash
rm -rf node_modules .next package-lock.json
npm install --legacy-peer-deps
npm run dev
```

Then open http://localhost:3000/admin again.
