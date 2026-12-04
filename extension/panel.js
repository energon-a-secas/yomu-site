// The side panel: Yomu's embed (docs/EMBED.md) in a frame, and the
// yomu-embed/1 host side, which is small: hello on load, then a yomu:load
// for every text the service worker hands over.

import { YOMU, MAX_TEXT } from './config.js';

const frame = document.getElementById('yomu');
const notice = document.getElementById('notice');
const origin = new URL(YOMU).origin;
const lang = chrome.i18n.getUILanguage().toLowerCase().startsWith('es') ? 'es' : 'en';
const READY_WITHIN_MS = 15000;

let ready = false;
let sentId = null;

document.documentElement.lang = lang;
document.title = chrome.i18n.getMessage('panelTitle') || 'Yomu';

function say(key) {
  const text = key ? chrome.i18n.getMessage(key) : '';
  notice.textContent = text;
  notice.hidden = !text;
}

function post(msg) {
  frame.contentWindow.postMessage({ v: 1, ...msg }, origin);
}

/** At most MAX_TEXT characters, cut between code points, never inside one. */
export function clip(text) {
  const chars = Array.from(text);
  return chars.length > MAX_TEXT ? { text: chars.slice(0, MAX_TEXT).join(''), cut: true } : { text, cut: false };
}

function send(reading) {
  if (!ready || !reading || !reading.text || reading.id === sentId) return;
  sentId = reading.id;
  const { text, cut } = clip(reading.text);
  say(cut ? 'tooLong' : '');
  post({ type: 'yomu:load', text, lang });
}

async function sendStored() {
  const { reading } = await chrome.storage.session.get('reading');
  send(reading);
}

window.addEventListener('message', (event) => {
  if (event.origin !== origin || event.source !== frame.contentWindow) return;
  const data = event.data;
  if (!data || data.v !== 1) return;
  if (data.type === 'yomu:ready') {
    if (!ready) say('');
    ready = true;
    sendStored();
  }
});

chrome.storage.session.onChanged.addListener((changes) => {
  if (changes.reading) send(changes.reading.newValue);
});

// The frame may be ready before this listener; hello asks it to say so again.
frame.addEventListener('load', () => post({ type: 'yomu:hello' }));
frame.src = `${YOMU}?embed=1&lang=${lang}`;

setTimeout(() => { if (!ready) say('offline'); }, READY_WITHIN_MS);
