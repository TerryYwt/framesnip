# Contributing to FrameSnip

Thank you for helping improve FrameSnip! This project intentionally stays **zero-dependency, zero-build, and 100% offline**.

## Core Principles

1. **Zero external dependencies or CDNs** — keep everything self-contained in `index.html`, `zh/index.html`, and the PWA static assets.
2. **Keep `index.html` and `zh/index.html` in feature parity** — when updating extraction, ZIP, or security logic, apply changes to both language pages.
3. **Never weaken CSP or privacy guarantees** — keep `connect-src 'none'`, avoid dangerous DOM sinks (`eval`, `new Function`, unescaped `innerHTML`), and ensure all Blob URLs are revoked properly.
4. **Preserve memory safety** — process videos sequentially and zero temporary canvases after each video.

## Local Development

```bash
python3 -m http.server 8000
```
Visit `http://localhost:8000/` (English) or `http://localhost:8000/zh/` (繁中).

## Pre-PR Verification Checklist

Before submitting a pull request:
- All checks in `.github/workflows/ci.yml` must pass:
  - Valid `manifest.json`, `sitemap.xml`, and JSON-LD blocks
  - Valid JS syntax in `index.html`, `zh/index.html`, and `sw.js`
  - Zero external URLs and zero dangerous JS sinks
  - ZIP STORE builder passes CRC-32 verification
- Test with at least one MP4 and (if possible) an iPhone `.mov` recording.
