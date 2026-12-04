// The service worker: the right-click item, the keyboard shortcut and the
// toolbar button all open the side panel. The text to read is handed to the
// panel through chrome.storage.session (memory only, cleared when the
// browser closes), never through a URL.

const MENU_ID = 'yomu-read';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: chrome.i18n.getMessage('menuRead'),
    contexts: ['selection'],
  });
});

// The toolbar button opens the panel as it is, with the last reading.
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});

/** Hand a text to the panel; a fresh id makes the same text read again. */
function handOver(text) {
  const clean = String(text || '').trim();
  if (!clean) return Promise.resolve();
  return chrome.storage.session.set({ reading: { text: clean, id: Date.now() } });
}

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== MENU_ID || !tab) return;
  // sidePanel.open needs the click's user gesture, so it goes first, before
  // anything is awaited.
  chrome.sidePanel.open({ windowId: tab.windowId }).catch(() => {});
  handOver(info.selectionText);
});

chrome.commands.onCommand.addListener((command, tab) => {
  if (command !== 'read-selection' || !tab) return;
  chrome.sidePanel.open({ windowId: tab.windowId }).catch(() => {});
  // The shortcut grants activeTab for this tab, enough to read its selection.
  // Pages Chrome does not let an extension read (the Web Store, chrome://)
  // just open the panel.
  chrome.scripting
    .executeScript({ target: { tabId: tab.id, allFrames: true }, func: () => String(getSelection() || '') })
    .then((results) => {
      const text = (results || []).map((r) => r && r.result).find((t) => t && t.trim());
      return handOver(text);
    })
    .catch(() => {});
});
