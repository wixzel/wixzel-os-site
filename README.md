# wixzel-os-site

The landing page for [Wixzel OS](https://github.com/wixzel/wixzel-os), served at **os.wixzel.com**.

- Next.js (App Router), exported as static files (`output: "export"`).
- Light theme only. Styled with the Wixzel OS design tokens from `wixzel-os/design/tokens.json` (see `app/globals.css`), with Manrope and JetBrains Mono.
- Hosted on Cloudflare Pages.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The site is written to `out/`.

## Cloudflare Pages settings

- Framework preset: Next.js (Static HTML Export)
- Build command: `npm run build`
- Build output directory: `out`
- Custom domain: `os.wixzel.com`
