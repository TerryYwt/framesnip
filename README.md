# FrameSnip — 100% Offline Video Frame Extractor & Screenshot Deduplicator

[![CI](https://github.com/craftforgood/framesnip/actions/workflows/ci.yml/badge.svg)](https://github.com/craftforgood/framesnip/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/craftforgood/framesnip/actions/workflows/pages.yml/badge.svg)](https://github.com/craftforgood/framesnip/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-1B4B4E.svg)](./LICENSE)

FrameSnip is a **zero-upload, single-page local web app (PWA)** that batch-extracts screenshots and deduplicated keyframes from MP4, MOV, and WebM videos directly inside your browser.

- **English Version (Default)**: https://craftforgood.github.io/framesnip/
- **繁體中文版（線上影片截圖／影片轉圖片）**: https://craftforgood.github.io/framesnip/zh/

---

## Key Features

| Feature | Description |
| :--- | :--- |
| **100% Local Video Processing** | Videos and images are processed 100% locally in your browser and never uploaded to any server. Optional anonymous GA4 usage events (no filenames, no video content, disabled by default when `GA_MEASUREMENT_ID` is empty) help improve the product. |
| **PWA Installable** | Includes `manifest.json` and same-origin `sw.js` so users can visit once online and use FrameSnip completely offline thereafter. |
| **3 Extraction Modes** | **Smart Dedupe** (keyframe change detection), **Fixed FPS** (interval sequence extraction), and **First & Last Frame**. |
| **3 Output Formats** | Full-resolution lossless **PNG**, compact **JPG**, and **WebP** with zero watermarks. |
| **RAM-Safe Batch Queue** | Processes multiple videos or entire folders sequentially, immediately revoking Blob URLs and zeroing temporary canvases after each video. |
| **Mobile-Ready Filtering** | Optional top 6% / bottom 3% edge cropping (status bar & home indicator), transition-blur skipping, and countdown-timer debounce. |
| **Review & Export** | Full-resolution lightbox preview (`←` / `→` / `Space` / `Del` / `Esc`), single-frame instant download, per-video ZIP archive with offline `overview.html`, and Chrome/Edge direct folder write via File System Access API. |

---

## Quick Start

### Option 1: Direct Local File (Zero Setup)
Double-click `index.html` (English) or `zh/index.html` (Traditional Chinese) in Chrome or Safari.

### Option 2: Local HTTP Server (Unlocks PWA & Folder-Write Bulk Download)
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000/` (English) or `http://localhost:8000/zh/` (Traditional Chinese).

> **iPhone HEVC (`.mov`) Tip**: Safari provides the best native hardware decoding for HEVC/H.265 `.mov` recordings. Chrome/Edge provide the File System Access API for writing all exported ZIPs to a single chosen folder.

---

## Documentation

- [Product Specification (PRD)](./docs/PRODUCT_SPEC.md)
- [Technical Architecture & Algorithms](./docs/ARCHITECTURE.md)
- [Privacy Policy (Bilingual)](./privacy.html)
- [Security Policy & Guarantees](./SECURITY.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)

---

## CI/CD & Deployment

- **CI (`.github/workflows/ci.yml`)**: Automatically validates JSON/XML, JSON-LD structured data, JavaScript syntax (`index.html`, `zh/index.html`, `sw.js`), strict CSP & offline guarantees, secret/sink security checks, dead-link guard (`en.html`), and ZIP STORE archive integrity on every push and pull request.
- **CD (`.github/workflows/pages.yml`)**: Automatically deploys the static site to **GitHub Pages** on push to `main`.
  - To enable: in GitHub repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
- **Cloudflare Pages / Netlify**: Simply connect the repo with no build command and output directory `/`; [`_headers`](./_headers) automatically applies `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Permissions-Policy`, and full HTTP CSP (`frame-ancestors 'none'`).

Live GitHub Pages URL: `https://craftforgood.github.io/framesnip/` (Traditional Chinese: `https://craftforgood.github.io/framesnip/zh/`). To switch domains or enable anonymous GA4 events later, edit `SITE_URL` / `GA_MEASUREMENT_ID` in [`scripts/build.mjs`](./scripts/build.mjs) and run `node scripts/build.mjs`.

## License

Released under the [MIT License](./LICENSE).
