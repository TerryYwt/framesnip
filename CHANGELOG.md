# Changelog

All notable changes to FlowSnap will be documented in this file.

## [1.0.0] - 2026-12-25

### Added
- **100% offline single-page web app** (`index.html` in Traditional Chinese and `en.html` in English) with zero external dependencies or uploads.
- **3 extraction modes**: Smart Dedupe (`dHash` + Mean Abs Pixel Diff), Fixed FPS (0.5–5.0 fps), and First & Last Frame.
- **3 output formats**: lossless PNG, JPG, and WebP with single-frame instant download.
- **Mobile & noise filtering**: optional top 6% / bottom 3% edge cropping during comparison, countdown-timer debounce, and transition-blur frame skipping.
- **RAM-safe sequential batch queue**: supports drag-and-drop files, folders (`webkitdirectory`), progress tracking, per-video re-run, and immediate Blob/canvas cleanup.
- **Privacy review UI**: full-resolution lightbox preview with keyboard shortcuts (`←` / `→` / `Space` / `Del` / `Esc`), keep/exclude toggles, and permanent delete.
- **Pure JS ZIP STORE export**: one standalone ZIP per video with sequentially re-numbered images and an offline CSP-protected `overview.html` timeline strip, plus File System Access API folder-write mode and persistent ZIP download tray.
- **PWA offline support**: `manifest.json`, `icon.svg`, and same-origin `sw.js` Service Worker.
- **Security hardening**: strict CSP (`connect-src 'none'`), `no-referrer`, ZIP entry filename sanitization, and `_headers` for Cloudflare Pages / Netlify.
- **Bilingual SEO**: `hreflang` cross-links, Open Graph/Twitter cards, `WebApplication` / `HowTo` / `FAQPage` JSON-LD, `robots.txt`, and `sitemap.xml`.
- **Product documentation & CI/CD**: `docs/PRODUCT_SPEC.md`, `docs/ARCHITECTURE.md`, `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `LICENSE`, GitHub Actions CI (`ci.yml`), and GitHub Pages deployment workflow (`pages.yml`).
