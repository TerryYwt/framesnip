# Changelog

All notable changes to FrameSnip will be documented in this file.

## [1.1.0] - 2026-12-25

### Changed
- **Rebranded to FrameSnip** across UI, metadata, PWA manifest, Service Worker cache (`framesnip-offline-v1`), and documentation.
- **Zero-dependency bilingual build pipeline**: added `scripts/build.mjs` (pure Node built-ins), `src/template.html`, `src/i18n.zh-Hant.json`, and `src/i18n.en.json` with a single `SITE_URL` constant generating `index.html` and `en.html`.
- **Upgraded SEO & social metadata**: tightened bilingual `<title>` and `<meta name="description">`, added absolute HTTPS `canonical`, `og:url`, `hreflang` (`zh-Hant`, `en`, `x-default`), `og:image` / `twitter:image`, updated `sitemap.xml`, and added `Sitemap:` to `robots.txt`.
- **Updated `manifest.json`**: added English shortcut (`./en.html`) while keeping `start_url: "./index.html"`.
- **Upgraded CI**: `.github/workflows/ci.yml` now verifies reproducible `node scripts/build.mjs` output and validates `og-preview.png`, `canonical`, `og:image`, and branding.

### Added
- **`og-preview.png` (1200×630)**: locally rendered social share card with zero external assets.
- **No-upload Before/After comparison card**: lightweight static inline SVG right below the upload grid illustrating Fixed FPS duplicates vs Smart Dedupe clean frames.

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
