# Security Policy

## Privacy & Local-Only Guarantee

FrameSnip is designed as a **zero-upload, local-first web application**:
- Videos, frames, thumbnails, and ZIP archives are processed exclusively in the user's browser memory.
- No backend server, analytics tracker, or external CDN is used.
- A strict Content-Security-Policy (`connect-src 'none'`, `form-action 'none'`, `object-src 'none'`, `base-uri 'none'`) enforces zero outbound network requests at the browser level.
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
