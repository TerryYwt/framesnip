# Security Policy

## Privacy & Local-Only Guarantee

FrameSnip is designed as a **zero-upload, local-first web application**:
- Videos, frames, thumbnails, and ZIP archives are processed exclusively in the user's browser memory and are never uploaded to any server.
- No backend server or external CDN is used for video processing.
- Optional anonymous feature usage statistics (GA4, disabled when `GA_MEASUREMENT_ID` is empty in `scripts/build.mjs`) record only non-PII counters (`video_queued`, `extract_started`, `extract_completed`, `export_single`, `export_zip`, `export_folder`) — never filenames, paths, video content, or screenshots.
- A strict minimal-privilege Content-Security-Policy allows only GA4 endpoints (`www.googletagmanager.com`, `*.google-analytics.com`, `*.analytics.google.com`) while keeping `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `frame-src 'none'`, and `frame-ancestors 'none'`.
- `sw.js` caches strictly same-origin static shell files and never intercepts or caches GA4 requests.
- Exported `overview.html` timeline files include their own strict CSP meta tag and escape all dynamic metadata.
- ZIP entry names are sanitized to prevent path traversal sequences.

## Supported Versions

| Version | Supported |
| :--- | :---: |
| `1.x` (`main`) | Yes |

## Reporting a Vulnerability

If you discover a security or privacy vulnerability in FrameSnip (e.g., an XSS bypass, CSP gap, unsafe ZIP path handling, or unexpected network request), please open a private security advisory via GitHub Security Advisories on this repository rather than posting exploit details in a public issue.

Please include:
1. A concise description of the issue and potential impact.
2. Steps to reproduce (browser version, file type/name if relevant).
3. Any suggested mitigation.
