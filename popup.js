/* Fusion Manage Demo Localization Overlay – Popup Script */

'use strict';

const STORAGE_KEY = 'overlayLanguage';
const INLINE_SWITCHER_STORAGE_KEY = 'inlineSwitcherEnabled';

const statusDot  = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const dbgLang    = document.getElementById('dbgLang');
const dbgTranslated = document.getElementById('dbgTranslated');
const dbgSkipped = document.getElementById('dbgSkipped');
const dbgFrame   = document.getElementById('dbgFrame');
const inlineSwitcherToggle = document.getElementById('inlineSwitcherToggle');

function setActiveButton(lang) {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.lang === lang);
  });
}

function setInlineSwitcherToggle(enabled) {
  if (!inlineSwitcherToggle) return;
  inlineSwitcherToggle.checked = enabled !== false;
}

function updateDebug(state) {
  if (!state) return;
  dbgLang.textContent      = state.language  || '—';
  dbgTranslated.textContent = typeof state.translatedCount === 'number' ? state.translatedCount : '—';
  dbgSkipped.textContent    = typeof state.skippedCount    === 'number' ? state.skippedCount    : '—';
  dbgFrame.textContent      = state.frameType || '—';
}

function updateStatus(active) {
  if (active) {
    statusDot.className  = 'status-dot active';
    statusText.textContent = 'Active on Fusion Manage page';
  } else {
    statusDot.className  = 'status-dot inactive';
    statusText.textContent = 'Not active on this page';
  }
}

async function getActiveTab() {
  return new Promise(resolve => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => resolve(tabs[0]));
  });
}

function isFusionManageUrl(url) {
  return url && /^https:\/\/[^/]+\.autodeskplm360\.net\//.test(url);
}

async function queryContentScript(tabId) {
  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      func: () => {
        if (typeof window.__FMDLO_getState === 'function') {
          return window.__FMDLO_getState();
        }
        return null;
      }
    });
    // Pick the first frame that returned a non-null result
    for (const r of results) {
      if (r.result && r.result.active) return r.result;
    }
    for (const r of results) {
      if (r.result) return r.result;
    }
  } catch (_) { /* tab may not be injectable */ }
  return null;
}

async function sendLanguageToTab(tabId, language) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      func: (lang) => {
        if (typeof window.__FMDLO_setLanguage === 'function') {
          window.__FMDLO_setLanguage(lang, true);
        }
      },
      args: [language]
    });
  } catch (_) { /* ignore */ }
}

async function sendInlineSwitcherSettingToTab(tabId, enabled) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      func: (nextEnabled) => {
        if (typeof window.__FMDLO_setInlineSwitcherEnabled === 'function') {
          window.__FMDLO_setInlineSwitcherEnabled(nextEnabled);
        }
      },
      args: [enabled !== false]
    });
  } catch (_) { /* ignore */ }
}

async function init() {
  const tab = await getActiveTab();
  if (!tab || !isFusionManageUrl(tab.url)) {
    updateStatus(false);
    // Still read stored language to keep buttons consistent
    chrome.storage.sync.get([STORAGE_KEY, INLINE_SWITCHER_STORAGE_KEY], result => {
      const lang = result[STORAGE_KEY] || 'original';
      setActiveButton(lang);
      setInlineSwitcherToggle(result[INLINE_SWITCHER_STORAGE_KEY] !== false);
    });
    return;
  }

  updateStatus(true);

  chrome.storage.sync.get([STORAGE_KEY, INLINE_SWITCHER_STORAGE_KEY], async result => {
    const lang = result[STORAGE_KEY] || 'original';
    const storedInlineEnabled = result[INLINE_SWITCHER_STORAGE_KEY] !== false;
    setActiveButton(lang);
    setInlineSwitcherToggle(storedInlineEnabled);

    const state = await queryContentScript(tab.id);
    if (state) {
      updateDebug(state);
      setActiveButton(state.language || lang);
      setInlineSwitcherToggle(state.inlineSwitcherEnabled !== false);
    } else {
      dbgLang.textContent = lang;
    }
  });
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    const lang = btn.dataset.lang;
    setActiveButton(lang);
    chrome.storage.sync.set({ [STORAGE_KEY]: lang });

    const tab = await getActiveTab();
    if (tab && isFusionManageUrl(tab.url)) {
      await sendLanguageToTab(tab.id, lang);
      // Re-query state for debug info after a short delay
      setTimeout(async () => {
        const state = await queryContentScript(tab.id);
        if (state) updateDebug(state);
      }, 400);
    }
  });
});

if (inlineSwitcherToggle) {
  inlineSwitcherToggle.addEventListener('change', async () => {
    const enabled = inlineSwitcherToggle.checked;
    chrome.storage.sync.set({ [INLINE_SWITCHER_STORAGE_KEY]: enabled });

    const tab = await getActiveTab();
    if (tab && isFusionManageUrl(tab.url)) {
      await sendInlineSwitcherSettingToTab(tab.id, enabled);
      setTimeout(async () => {
        const state = await queryContentScript(tab.id);
        if (state) {
          updateDebug(state);
          setInlineSwitcherToggle(state.inlineSwitcherEnabled !== false);
        }
      }, 200);
    }
  });
}

init();
