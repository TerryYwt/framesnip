#!/usr/bin/env node
/**
 * FrameSnip zero-dependency static builder.
 * Uses only Node.js built-in modules (node:fs, node:path, node:url).
 *
 * URL structure (clean URLs, no `index.html` in links):
 * - English (default): https://craftforgood.github.io/framesnip/    (index.html)
 * - Traditional Chinese: https://craftforgood.github.io/framesnip/zh/ (zh/index.html)
 * - Privacy Policy: https://craftforgood.github.io/framesnip/privacy.html
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SITE_URL = 'https://craftforgood.github.io/framesnip/';
export const GA_MEASUREMENT_ID = 'G-J4D050KWKV';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const TEMPLATE = fs.readFileSync(path.join(SRC, 'template.html'), 'utf8');
const PRIVACY_TEMPLATE = fs.readFileSync(path.join(SRC, 'privacy.template.html'), 'utf8');

const LOCALES = ['i18n.en.json', 'i18n.zh-Hant.json'];

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildGaSnippet(measurementId) {
  const id = String(measurementId || '').trim();
  if (!id) {
    return '<!-- GA4 disabled (set GA_MEASUREMENT_ID in scripts/build.mjs to enable anonymous usage events) -->';
  }
  if (!/^G-[A-Z0-9]+$/i.test(id)) {
    throw new Error(`Invalid GA_MEASUREMENT_ID format: ${id}`);
  }
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${escapeAttr(id)}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${escapeAttr(id)}', { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
</script>`;
}

function buildPage(localeFile) {
  const data = JSON.parse(fs.readFileSync(path.join(SRC, localeFile), 'utf8'));
  const canonicalUrl = SITE_URL + data.pagePath;
  const enUrl = SITE_URL;
  const zhUrl = SITE_URL + 'zh/';
  const ogImageUrl = SITE_URL + 'og-preview.png';
  const assetPrefix = data.assetPrefix || './';

  const jsonLdStr = JSON.stringify(data.jsonLd, null, 2).replaceAll('__SITE_URL__', canonicalUrl);

  const replacements = {
    '{{HTML_LANG}}': escapeAttr(data.htmlLang),
    '{{ASSET_PREFIX}}': escapeAttr(assetPrefix),
    '{{META_TITLE}}': escapeAttr(data.metaTitle),
    '{{META_DESCRIPTION}}': escapeAttr(data.metaDescription),
    '{{META_KEYWORDS}}': escapeAttr(data.metaKeywords),
    '{{CANONICAL_URL}}': escapeAttr(canonicalUrl),
    '{{ZH_URL}}': escapeAttr(zhUrl),
    '{{EN_URL}}': escapeAttr(enUrl),
    '{{OG_LOCALE}}': escapeAttr(data.ogLocale),
    '{{OG_LOCALE_ALT1}}': escapeAttr(data.ogLocaleAlt1),
    '{{OG_LOCALE_ALT2}}': escapeAttr(data.ogLocaleAlt2),
    '{{OG_IMAGE_URL}}': escapeAttr(ogImageUrl),
    '{{GA_SCRIPT}}': buildGaSnippet(GA_MEASUREMENT_ID),
    '{{JSON_LD}}': jsonLdStr,
    '{{BODY_TOP}}': data.bodyTop,
    '{{SEO_SECTION}}': data.seoSection,
    '{{LIGHTBOX}}': data.lightbox,
    '{{APP_JS}}': data.appJs,
  };

  let out = TEMPLATE;
  for (const [token, val] of Object.entries(replacements)) {
    out = out.replaceAll(token, () => val);
  }

  const outPath = path.join(ROOT, data.outputFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, out, 'utf8');
  console.log(`[build] Generated ${data.outputFile} (${Buffer.byteLength(out, 'utf8').toLocaleString()} bytes)`);
}

function buildPrivacyPage() {
  const canonicalUrl = SITE_URL + 'privacy.html';
  const out = PRIVACY_TEMPLATE
    .replaceAll('{{CANONICAL_URL}}', () => escapeAttr(canonicalUrl))
    .replaceAll('{{OG_IMAGE_URL}}', () => escapeAttr(SITE_URL + 'og-preview.png'));
  fs.writeFileSync(path.join(ROOT, 'privacy.html'), out, 'utf8');
  console.log(`[build] Generated privacy.html (${Buffer.byteLength(out, 'utf8').toLocaleString()} bytes)`);
}

function buildSitemap() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${escapeAttr(SITE_URL)}</loc>
  </url>
  <url>
    <loc>${escapeAttr(SITE_URL + 'zh/')}</loc>
  </url>
  <url>
    <loc>${escapeAttr(SITE_URL + 'privacy.html')}</loc>
  </url>
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
  console.log('[build] Generated sitemap.xml');
}

function buildRobots() {
  const txt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}sitemap.xml
`;
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), txt, 'utf8');
  console.log('[build] Generated robots.txt');
}

for (const file of LOCALES) {
  buildPage(file);
}
buildPrivacyPage();
buildSitemap();
buildRobots();
console.log(`[build] Done using SITE_URL=${SITE_URL} GA_ENABLED=${Boolean(String(GA_MEASUREMENT_ID).trim())}`);
