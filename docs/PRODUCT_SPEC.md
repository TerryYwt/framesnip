# FrameSnip Product Specification (PRD)

**Version:** 1.1.0  
**Status:** Released  
**Languages:** English (`index.html`, default `/`) & Traditional Chinese (`zh/index.html`, `/zh/`)

---

## 1. Problem Statement

Extracting clean screenshots or keyframes from videos and screen recordings today forces users into awkward tradeoffs:
- **Cloud web tools** require uploading large/private videos to remote servers, enforce 100–500 MB caps, or add watermarks.
- **Fixed-interval tools** dump hundreds of duplicate static frames that require tedious manual cleanup.
- **CLI/developer tools** (FFmpeg, Python + OpenCV) require installation and scripting knowledge.

FrameSnip delivers a fast, zero-upload, zero-install, privacy-first browser app that batch-processes videos into clean, deduplicated images right on the user's device.

## 2. Target Users & Core Use Cases

1. **General Users (`影片截圖` / `iPhone 影片截圖` / `MP4 to PNG`)**
   - Quickly pull crisp full-resolution PNG/JPG/WebP snapshots or first/last frames from personal clips and iPhone `.mov` recordings without watermarks.
2. **Educators, Students & Content Creators**
   - Automatically capture distinct slides, steps, or scene cuts from long lecture recordings, demos, and tutorials with exact timestamps.
3. **Privacy-Sensitive & Enterprise Teams**
   - Analyze internal meetings, confidential recordings, or personal videos completely offline with guaranteed zero server uploads.

## 3. Functional Requirements

### 3.1 Batch Upload & Queue Management
- Drag-and-drop multiple files or entire folders, plus file-picker and folder-picker (`webkitdirectory`).
- Supported extensions: `.mp4`, `.mov`, `.webm`.
- Sequential metadata probing displaying filename, file size, duration, resolution, and processing status (`Waiting` / `Processing %` / `Done (X frames)` / `Failed`).
- Remove individual items, re-run individual items, stop batch mid-run, or clear entire queue and memory.

### 3.2 Extraction Modes & Format Options
- **Smart Dedupe (Default)**: Dual-threshold change detection using 64-bit horizontal gradient `dHash` (default `≥ 12`) and 64×64 Mean Absolute RGB Pixel Diff (default `≥ 14%`).
- **Fixed FPS**: Extracts every sampled frame at configured FPS (`0.5–5.0 fps`) without deduplication.
- **First & Last Frame**: Quickly extracts opening and final crisp frames.
- **Output Formats**: `PNG` (lossless, default), `JPG` (0.92 quality), `WebP` (0.90 quality; auto-falls back to actual browser-encoded MIME extension).
- **Mobile & Noise Controls (Smart Dedupe mode)**:
  - Optional top `6%` & bottom `3%` edge crop during comparison (full uncropped frame exported).
  - Optional countdown-timer debounce (adds `+6` to dHash and `+6%` to pixel diff).
  - Optional transition-blur skipping (delays capture during rapid motion until frame settles).

### 3.3 Review, Filtering & Export
- Per-video collapsible result sections with jump-nav pills and kept/total counters.
- Card actions: full-res zoom (lightbox), single-frame instant download, include/exclude toggle, and permanent delete (immediate Blob release).
- Lightbox keyboard shortcuts: `←` / `→` navigate, `Space` toggle keep/exclude, `Del` / `Backspace` delete permanently, `Esc` close.
- Per-video sensitivity tuning & re-run without restarting the whole batch.
- **ZIP Export**:
  - One standalone ZIP per video (`{basename}_KeyScreens.zip`).
  - Re-numbered image files (`01_00m00s.png`, `02_00m04s.png`, …).
  - Bundled offline `overview.html` (horizontal timeline strip / grid toggle + lightbox).
  - **Bulk Download**: File System Access API folder write on supported Chrome/Edge (HTTPS/localhost), automatic sequential 650ms download fallback elsewhere, plus persistent clickable ZIP tray.

## 4. Non-Functional Requirements

- **Privacy & Offline**: Videos and images are processed 100% locally in the browser and never uploaded to any server. Optional anonymous GA4 usage events (no filenames, no paths, no video content; disabled when `GA_MEASUREMENT_ID` is empty) are governed by a minimal-privilege CSP and documented in `privacy.html`.
- **Memory Safety**: Strict sequential queue; each video's Blob URL and canvases are released immediately upon completion/failure. Thumbnail grid uses compact JPEG previews (`max 420px`) while full-resolution blobs stay reserved for lightbox and export.
- **Installability**: PWA manifest + same-origin Service Worker (`sw.js`) for full offline repeat visits.
- **SEO**: Separate localized pages (`index.html`, `zh/index.html`) with `hreflang` cross-links, Open Graph/Twitter cards, `WebApplication` + `HowTo` + `FAQPage` JSON-LD, `robots.txt`, and `sitemap.xml`.

## 5. Browser Compatibility Matrix

| Browser | H.264 MP4 | WebM | iPhone HEVC `.mov` | Direct Folder Write | PWA Offline |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Chrome / Edge (Desktop) | Yes | Yes | Partial (OS-dependent) | Yes (HTTPS/localhost) | Yes |
| Safari (macOS / iOS) | Yes | Yes (modern) | Best (Native HW) | Fallback queue | Yes |
| Firefox | Yes | Yes | Limited | Fallback queue | Yes |
