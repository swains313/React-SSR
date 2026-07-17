# React SSR POC (Express + TypeScript)

A minimal Server-Side Rendered React app in TypeScript. Each route is rendered to
real HTML on the server with its own `<title>` and `<meta>` tags, so search engines
see full content instead of an empty `<div id="root">`.

## Structure

```
server.tsx           # Express server: renderToString + inject per-route SEO tags
src/
  App.tsx            # Routes (Home, About)
  client.tsx         # Browser hydration (hydrateRoot)
  seo.ts             # Per-route <title> + description map
  pages/
    Home.tsx
    About.tsx
public/robots.txt
dist/client.js       # esbuild-bundled client (created by `npm run build`)
```

## Commands

```bash
npm install      # install deps (uses public registry via .npmrc)
npm run dev      # build client bundle + run server with auto-reload (tsx watch)
npm start        # build + run once
npm run build    # bundle the client only (esbuild)
npm run typecheck
```

Server runs on **http://localhost:4000** (override with `PORT`, e.g. `PORT=5000 npm run dev`).

## How it works

1. `server.tsx` handles every request, renders `<App>` inside a `StaticRouter` with
   `renderToString`, and looks up the page's SEO metadata from `src/seo.ts`.
2. It sends a complete HTML document: real content in `#root` + correct `<title>`/`<meta>`.
3. The browser loads `/static/client.js`, which calls `hydrateRoot` to attach React
   and make the page interactive (client-side navigation between routes).

## Verify SSR works

```bash
curl http://localhost:4000/          # <title>Home ...</title> + <h1>Welcome...</h1>
curl http://localhost:4000/about     # different <title> + <h1>About</h1>
```

The page content appears in the raw response **before any JavaScript runs** — that's SSR.

## Add a page

1. Create `src/pages/NewPage.tsx` (default export).
2. Add a `<Route>` in `src/App.tsx`.
3. Add its `path` → `{ title, description }` entry in `src/seo.ts`.

## Note on npm registry

This machine's global npm defaults to a private registry that isn't reachable, so a
local `.npmrc` pins the public registry (`https://registry.npmjs.org/`). Keep that
file, or `npm install` will fail with `ENOTFOUND`.
