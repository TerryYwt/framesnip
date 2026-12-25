#!/usr/bin/env node
/**
 * FrameSnip zero-dependency static builder.
 * Uses only Node.js built-in modules (node:fs, node:path, node:url).
 *
 * To switch deployment domain (e.g. if repo is renamed to `framesnip`),
 * change SITE_URL below and re-run:
 *   node scripts/build.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SITE_URL = 'https://terryywt.github.io/flowsnap/';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const TEMPLATE = fs.readFileSync(path.join(SRC, 'template.html'), 'utf8');

const LOCALES = ['i18n.zh-Hant.json', 'i18n.en.json'];

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildPage(localeFile) {
  const data = JSON.parse(fs.readFileSync(path.join(SRC, localeFile), 'utf8'));
  const canonicalUrl = SITE_URL + data.pagePath;
  const zhUrl = SITE_URL;
  const enUrl = SITE_URL + 'en.html';
  const ogImageUrl = SITE_URL + 'og-preview.png';

  const jsonLdStr = JSON.stringify(data.jsonLd, null, 2).replaceAll('__SITE_URL__', canonicalUrl);

  const replacements = {
    '{{HTML_LANG}}': escapeAttr(data.htmlLang),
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
  fs.writeFileSync(outPath, out, 'utf8');
  console.log(`[build] Generated ${data.outputFile} (${Buffer.byteLength(out, 'utf8').toLocaleString()} bytes)`);
}

for (const file of LOCALES) {
  buildPage(file);
}
console.log(`[build] Done using SITE_URL=${SITE_URL}`);
