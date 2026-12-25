# FlowSnap — 100% Offline Video Frame Extractor & Screenshot Deduplicator

FlowSnap is a zero-upload, single-page local web app (with PWA offline support) that batch-extracts screenshots and deduplicated keyframes from MP4, MOV, and WebM videos directly inside your browser.

- **繁體中文版**: `index.html`
- **English version**: `en.html`

## Features

- **100% Local & Offline**: All decoding, dHash / pixel-diff deduplication, image encoding, and ZIP STORE packaging run in browser memory. Zero backend, zero CDNs, zero analytics.
- **PWA Installable**: Includes `manifest.json` and `sw.js` so users can visit once online and continue using FlowSnap completely offline (or install it to desktop/home screen).
- **RAM-Safe Batch Queue**: Processes multiple videos or entire folders sequentially, immediately revoking Blob URLs and zeroing temporary canvases after each video.
- **3 Extraction Modes**: Smart Dedupe, Fixed FPS (interval extraction), and First & Last Frame.
- **3 Output Formats**: Lossless PNG, JPG, and WebP (single-frame download + per-video ZIP archive with offline `overview.html` timeline).
- **Edge Noise Cropping & Timer Debounce**: Optionally ignore top 6% status bar and bottom 3% home indicator during comparison, skip transition blur frames, and reduce countdown-timer duplicates.
- **Privacy Review UI**: Full-resolution lightbox preview with keyboard shortcuts (`←` / `→` / `Space` / `Del` / `Esc`) to permanently delete sensitive frames before exporting.

## Security Hardening

- **Strict Content-Security-Policy (CSP)**: `connect-src 'none'`, `form-action 'none'`, `object-src 'none'`, `base-uri 'none'`, `frame-src 'none'`, preventing outbound uploads directly at the browser engine level.
- **Referrer Policy**: `no-referrer`.
- **Cloudflare Pages / Netlify Headers**: `_headers` adds `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, and `frame-ancestors 'none'`.
- **Exported `overview.html` Isolation**: Generated offline timeline reports also include a strict CSP meta tag and HTML-escaped metadata.
- **Same-Origin Service Worker**: `sw.js` only caches same-origin `GET` requests for the static app shell.

## Deploying to GitHub Pages / Cloudflare Pages

1. Host this repository directly (no build step required).
2. After your live URL is assigned, replace `https://YOUR-DOMAIN.example/` in `sitemap.xml` and optionally convert relative `hreflang` links in `index.html` and `en.html` to absolute URLs + add `<link rel="canonical">`.

## Local Usage

Simply double-click `index.html` (or `en.html`) in Chrome or Safari. For Chrome/Edge File System Access API folder-write support and Service Worker offline installation, serve over `localhost` or HTTPS:

```bash
python3 -m http.server 8000
```
