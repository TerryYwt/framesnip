# FrameSnip Technical Architecture

FrameSnip is intentionally built with **zero frameworks, zero external dependencies, and zero backend servers**. All code lives inside two self-contained HTML entry points (`index.html` and `zh/index.html`) paired with lightweight PWA static assets.

---

## 1. High-Level Pipeline

```mermaid
flowchart LR
    A["User Drops Videos / Folder"] --> B["Sequential Queue"]
    B --> C["HTML5 video element (Local Blob URL)"]
    C --> D["Offscreen Canvas Sampling (0.5-5.0 FPS)"]
    D --> E{"Extraction Mode"}
    E -->|Smart Dedupe| F["Optional Crop (Top 6% / Bottom 3%)"]
    F --> G["dHash + Mean Abs Pixel Diff"]
    G --> H{"New Scene & Settled?"}
    H -->|Yes| I["Encode PNG/JPG/WebP + JPEG Thumb"]
    H -->|No| D
    E -->|Fixed FPS / First & Last| I
    I --> J["Release video Blob URL & Canvases"]
    J --> K["Review UI / Lightbox / Delete"]
    K --> L["Pure JS ZIP STORE + overview.html"]
    L --> M["Folder Write (FSA API) or Download Tray"]
```

---

## 2. Core Modules

| Module | Responsibility |
| :--- | :--- |
| **Pure JS ZIP Builder** | Implements uncompressed ZIP (`STORE`, method `0`) with CRC-32 lookup table, UTF-8 flag (`0x0800`), DOS timestamps, Local File Headers, Central Directory, and End of Central Directory. Sanitizes entry names against path traversal (`\`, `/`, `:`, control chars, leading dots). |
| **Metadata Prober** | Sequentially probes `duration`, `videoWidth`, and `videoHeight` using a single reused `<video>` element and revokes each Blob URL immediately after reading. |
| **Deduplication Engine** | Computes a 64-bit horizontal gradient `dHash` (9×8 grayscale) and a 64×64 RGB buffer for Mean Absolute Difference. Optional transition-blur skipper defers capture while consecutive samples exceed motion thresholds (bounded by `maxTransitionWait`). |
| **Memory Manager** | Uses compact JPEG thumbnails (`max 420px`) in the DOM grid to minimize GPU texture usage. Immediately revokes Blob URLs on frame deletion, video removal, re-run, reset, and `beforeunload`. |
| **Export Engine** | Packages selected frames re-numbered sequentially (`01_00m00s.ext`) alongside a self-contained, CSP-protected `overview.html` timeline report. |
| **PWA Service Worker** | `sw.js` (`framesnip-offline-v3`) caches only same-origin static shell assets (network-first for HTML, cache-first for static assets) and ignores all non-`GET` or cross-origin requests. |

---

## 3. Security Boundaries

- **Page CSP (`<meta http-equiv="Content-Security-Policy">`)**:
  - `default-src 'none'`
  - `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com`
  - `style-src 'unsafe-inline'`
  - `img-src 'self' blob: data: https://*.google-analytics.com https://*.analytics.google.com`
  - `media-src blob:`
  - `connect-src https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com` (minimal-privilege allowlist for optional anonymous GA4 events only; no backend upload endpoints)
  - `worker-src 'self'`, `manifest-src 'self'`
  - `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `frame-src 'none'`
- **HTTP Headers (`_headers`)**: Adds `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Permissions-Policy`, and `frame-ancestors 'none'` for hosts such as Cloudflare Pages and Netlify.
- **Exported Report Isolation**: Every generated `overview.html` carries its own strict CSP meta tag and escapes filenames via `escapeHtml()`.

---

## 4. Repository Layout

```text
.
├── index.html                    # Traditional Chinese app (zh-Hant)
├── zh/index.html                 # Traditional Chinese app (/zh/)
├── manifest.json                 # PWA Web App Manifest
├── sw.js                         # Same-origin offline Service Worker
├── icon.svg                      # Vector app icon
├── _headers                      # Security headers (Cloudflare Pages / Netlify)
├── robots.txt                    # Search engine crawl directives
├── sitemap.xml                   # Bilingual sitemap template
├── docs/
│   ├── PRODUCT_SPEC.md           # Product requirements & scope
│   └── ARCHITECTURE.md           # System design & security architecture
├── .github/workflows/
│   ├── ci.yml                    # Automated quality, syntax, ZIP & security CI
│   └── pages.yml                 # Automated GitHub Pages deployment CD
├── CONTRIBUTING.md
├── SECURITY.md
├── CHANGELOG.md
└── LICENSE
```
