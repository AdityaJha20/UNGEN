# UNGEN OS

The Stitch screen "UNGEN OS — Interactive 3D Stickers Desktop" as a working React app.

```powershell
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check and production build into dist/
npm test          # interaction and layout tests; run a build first, needs Google Chrome
```

`/?app=work` opens the desktop with that app already open.

## Deploying

UNGEN OS is a static site: no backend, database or environment variables.

| Setting | Value |
| --- | --- |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | 20.19 or later (or 22.12 or later) |

It is a single page served from the root of a domain, so no routing or fallback rules are needed.

## Where to change things

| What | File |
| --- | --- |
| App names, window titles and sizes, dock, sidebar and menu entries | `src/config/apps.ts` |
| Desktop folders (art, position, target app, tagline) and wallpaper | `src/config/folders.ts` |
| Folder dragging, saved positions and small-screen defaults | `src/state/folders.ts` |
| Icon artwork | `src/config/icons.tsx` |
| Contents of each app window | `src/screens/` |
| Window behaviour (open, focus, minimise, maximise) | `src/state/windows.ts` |
| Styles: the Stitch stylesheet, then the responsive additions | `src/index.css` |
| Design tokens from Stitch | `tailwind.config.js` |

`screens/ungen-os-3d-desktop/UNGENOS3DDesktop.html` is the original Stitch export, kept for reference.

## Dependencies

React renders the UI, Vite builds it, and TypeScript checks it. Tailwind stays on version 3 because the Stitch
export is written for it. Playwright runs the tests. Window dragging, state, dialogs and animation use React and
the browser, with no extra libraries.
