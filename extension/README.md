# Yomu for Chrome (and Edge)

Select Japanese on any page, right-click **Read in Yomu** (or press
**Alt+Shift+Y**), and Chrome's side panel opens beside the page with the full
reading. The toolbar button opens the panel with the last reading.

The extension is a host of Yomu's embed (`docs/EMBED.md`), nothing more: the
panel frames `https://yomu.neorgon.com/?embed=1` and posts each selection to
it as a `yomu:load`. The analyzer, dictionaries, voices, My kanji and Play are
the site's, so every change to the site reaches the extension with no new
release. Do not copy analyzer code or data into this folder.

## Files

| file | what it does |
|---|---|
| `manifest.json` | Manifest V3. `key` fixes the unpacked id to `bcoddnkcnepcmaemckmijbdpbaonoedi`, the origin `js/embed.js` allows |
| `background.js` | the right-click item, the shortcut and the toolbar button; hands the text over in `chrome.storage.session` |
| `panel.html`, `panel.js`, `panel.css` | the side panel: the frame and the host side of `yomu-embed/1` |
| `config.js` | the site's address and the 2,000-character limit |
| `_locales/` | English and Spanish; the panel asks the site for the browser's language |
| `pack.sh` | builds `dist/yomu-extension-<version>.zip` for the Web Store, without `key` |

`tests/extension.test.mjs` (in `npm test`) holds the manifest's id to the
allowed origins, the address to production and the locales to each other.

## Why it is built this way

- **Host permission for yomu.neorgon.com.** Chrome partitions a frame's
  storage by the top page, and the side panel's top page is the extension. A
  frame whose site the extension has host permission for is not partitioned,
  so the panel's My kanji is the same as in a yomu.neorgon.com tab.
- **`chrome.storage.session`, never a URL.** The embed's rule is that text
  never travels in an address; session storage is memory only and clears
  when the browser closes.
- **`sidePanel.open` before any `await`.** Chrome allows it only inside the
  click or shortcut's user gesture.
- **2,000 characters.** The embed's limit. A longer selection is cut between
  code points and the panel says so.

## Try it unpacked

1. `chrome://extensions`, turn on Developer mode, **Load unpacked**, pick this
   folder.
2. Select Japanese on any page and right-click **Read in Yomu**.

Until `js/embed.js` with this extension's origin is live on
yomu.neorgon.com, the panel shows the site but never reads the selection.

To try it against a local copy of the site, copy this folder elsewhere, set
`YOMU` in `config.js` to `http://localhost:8895/`, add
`"http://localhost:8895/*"` to `host_permissions`, run `make serve`, and load
the copy. Never commit that change: `pack.sh` and the test refuse it.

## Publishing on the Chrome Web Store

1. Register at the [Developer Dashboard](https://chrome.google.com/webstore/devconsole)
   (one-time US$5).
2. `extension/pack.sh`, then **New item** and upload the zip.
3. Store listing: the text below, the 128 px icon, at least one 1280x800
   screenshot of the panel beside a Japanese page.
4. Privacy tab: single purpose and permission reasons below; privacy policy
   `https://yomu.neorgon.com/browser/privacy/`. Data usage: tick
   "Website content" (the selection is read when the user asks); certify it is
   not sold, not used for unrelated purposes and not used for credit.
5. The store assigns its own id. Add `chrome-extension://<that id>` to
   `ALLOWED_ORIGINS` in `js/embed.js` and to `docs/EMBED.md`, deploy the site,
   and only then submit for review: a reviewer who sees a panel that never
   reads would reject it. (Optionally copy the store's public key from
   **Package > View public key** into `manifest.json` `key`, so the unpacked
   id is the store's and one origin covers both.)

Edge: the same zip goes to the [Partner Center](https://partner.microsoft.com/dashboard/microsoftedge/overview)
(free); its id is again its own and joins the list the same way.

### Listing text

**Name:** Yomu: read Japanese

**Summary (132 characters max):** Select Japanese on any page and read it in
Yomu: furigana, romaji, meanings, sound and grammar notes, recorded voices.

**Description:**

Met a line of Japanese on a page? Select it, right-click Read in Yomu, and
the side panel shows how it is read: furigana over every kanji, two romaji
lines (how it is said and how it is spelled), each word's meaning and
dictionary form, the special sounds and grammar that trip learners up, and
the kanji with their readings. Press a word to hear it in a recorded voice.

Save the kanji you want to keep and review them later in My kanji, the same
list as on yomu.neorgon.com. Play the look-alike games when you have a
minute.

The text you select is read inside your browser and is not sent anywhere.
Shortcut: Alt+Shift+Y.

**Single purpose:** Show a reading of Japanese text the user selects, in the
side panel, using Yomu (yomu.neorgon.com).

**Permission reasons:**

- `sidePanel`: the reading is shown in Chrome's side panel.
- `contextMenus`: the Read in Yomu item on selected text.
- `storage`: keeps the last selection in session memory so reopening the
  panel shows it.
- `activeTab`, `scripting`: when the user presses the shortcut, read the
  current selection of that tab once.
- Host permission `https://yomu.neorgon.com/*`: the panel shows Yomu, and the
  permission keeps its saved kanji the same as in a tab.

**Remote code:** No. The panel frames yomu.neorgon.com; the extension runs
only its own packaged scripts.
