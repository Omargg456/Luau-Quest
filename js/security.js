'use strict';

/* ==================== 0. SECURITY UTILITIES ==================== */
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Security = (function () {
  const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype', '__defineGetter__', '__defineSetter__', '__lookupGetter__', '__lookupSetter__']);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    try {
      const parsed = new URL(String(url));
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
    } catch {}
    return '#';
  }

  function isSafeKey(key) {
    return !FORBIDDEN_KEYS.has(String(key));
  }

  function assertSafeKey(key) {
    if (!isSafeKey(key)) throw new Error(`وصول محظور لأسباب أمنية للمفتاح: ${String(key)}`);
  }

  function createSafeMap() {
    return Object.create(null);
  }

  function safeCopyText(text, onDone, onFail) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone, onFail));
    } else {
      fallbackCopy(text, onDone, onFail);
    }
  }

  function fallbackCopy(text, onDone, onFail) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone();
    } catch {
      if (onFail) onFail();
    }
  }

  return { escapeHtml, safeUrl, isSafeKey, assertSafeKey, createSafeMap, safeCopyText };
})();
