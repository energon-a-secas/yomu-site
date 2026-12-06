// The Chrome extension (extension/) frames Yomu's embed, and Yomu answers
// only origins in js/embed.js ALLOWED_ORIGINS. An unpacked extension's
// origin comes from the "key" in its manifest, so a new key with no new
// origin would leave the side panel blank and say nothing wrong.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { ALLOWED_ORIGINS, MAX_TEXT } from '../js/embed.js';

const root = new URL('../extension/', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('manifest.json', root), 'utf8'));
const config = readFileSync(new URL('config.js', root), 'utf8');

/** Chrome's extension id: the first 128 bits of SHA-256 of the key, hex digits as a to p. */
function extensionId(keyBase64) {
  const hex = createHash('sha256').update(Buffer.from(keyBase64, 'base64')).digest('hex').slice(0, 32);
  return [...hex].map((c) => String.fromCharCode(97 + parseInt(c, 16))).join('');
}

test("the extension's origin is one Yomu's embed answers", () => {
  assert.ok(manifest.key, 'manifest.json has no key, so its id would change with every install');
  assert.ok(ALLOWED_ORIGINS.includes(`chrome-extension://${extensionId(manifest.key)}`));
});

test('the extension frames the production site, which it may reach', () => {
  assert.match(config, /export const YOMU = 'https:\/\/yomu\.neorgon\.com\/';/);
  assert.deepEqual(manifest.host_permissions, ['https://yomu.neorgon.com/*']);
});

test("the extension's text limit is the embed's", () => {
  assert.match(config, new RegExp(`export const MAX_TEXT = ${MAX_TEXT};`));
});

test('every locale has every message the extension uses', () => {
  const en = JSON.parse(readFileSync(new URL('_locales/en/messages.json', root), 'utf8'));
  const es = JSON.parse(readFileSync(new URL('_locales/es/messages.json', root), 'utf8'));
  assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort());
  const used = new Set();
  for (const f of ['manifest.json', 'background.js', 'panel.js']) {
    const src = readFileSync(new URL(f, root), 'utf8');
    for (const m of src.matchAll(/__MSG_(\w+)__|getMessage\('(\w+)'\)|say\('(\w+)'\)/g)) used.add(m[1] || m[2] || m[3]);
  }
  for (const key of used) assert.ok(en[key], `${key} is used but not in _locales/en`);
});
