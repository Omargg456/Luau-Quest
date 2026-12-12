'use strict';

/* ==================== 0. SECURITY & RICH TEXT UTILITIES ==================== */
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Security = (function () {
  const FORBIDDEN_KEYS = new Set([
    '__proto__', 'constructor', 'prototype',
    '__defineGetter__', '__defineSetter__', '__lookupGetter__', '__lookupSetter__'
  ]);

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

  function classifyCodeChip(rawToken) {
    const t = rawToken.trim();
    if (/^(true|false|nil|Boolean|BoolValue)$/i.test(t)) return 'ic-bool';
    if (/^(Number|IntValue|NumberValue|-?\d[\d_.]*)$/i.test(t)) return 'ic-num';
    if (/^(String|StringValue|&quot;.*&quot;|&#39;.*&#39;)$/i.test(t)) return 'ic-str';
    if (/^(local|function|end|if|then|else|elseif|return|for|in|while|do|repeat|until|break|continue|and|or|not)$/.test(t)) return 'ic-kw';
    if (/\(.*\)$/.test(t) || /^(print|warn|require|tostring|tonumber|type|typeof)$/.test(t)) return 'ic-fn';
    if (/^(Explorer|Properties|Output|Workspace|workspace|ReplicatedStorage|ServerScriptService|ServerStorage|ReplicatedFirst|StarterPlayer|StarterPlayerScripts|StarterCharacterScripts|StarterGui|StarterPack|Players|Lighting|SoundService|Teams|TweenService|UserInputService|ContextActionService|RunService|DataStoreService|CollectionService|BadgeService|TeleportService|HttpService|Debris|Part|Baseplate|Script|LocalScript|ModuleScript|RemoteEvent|RemoteFunction|BindableEvent|Instance|Humanoid|Character|Vector3|CFrame|UDim2|UDim|Color3|BrickColor|TweenInfo|RaycastParams|Raycast|Enum|ScreenGui|Frame|ScrollingFrame|TextButton|TextLabel|TextBox|UICorner|UIListLayout|UIGridLayout|UIGradient|RichText|ClickDetector|ProximityPrompt|Sound|CastShadow|Transparency|Anchored|CanCollide|Material|Name|WalkSpeed|Health|leaderstats|Play|Stop|View|Home|Model|Test|Avatar|Plugins|Select|Move|Scale|Rotate|SpawnLocation|Camera|Terrain|Enabled|Tab|camelCase|File|Luau|Lua|Metatable|Coroutine|MouseButton1Click|FocusLost|Touched|PlayerAdded|Heartbeat|RenderStepped)$/i.test(t)) {
      return 'ic-studio';
    }
    return 'ic-default';
  }

  // XSS-safe inline rich text: escapes HTML first, then renders `code`, ==highlight==, **bold**
  function formatInline(text) {
    let safe = escapeHtml(text);

    const codePlaceholders = [];
    safe = safe.replace(/`([^`\n]+)`/g, (_, inner) => {
      const cls = classifyCodeChip(inner);
      const html = `<code class="inline-code ${cls}" dir="ltr">${inner}</code>`;
      const idx = codePlaceholders.length;
      codePlaceholders.push(html);
      return `\u0000CODE${idx}\u0000`;
    });

    safe = safe.replace(/==([^=\n]+)==/g, '<mark class="hl-mark">$1</mark>');
    safe = safe.replace(/\*\*([^*\n]+)\*\*/g, '<strong class="hl-bold">$1</strong>');
    safe = safe.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codePlaceholders[Number(idx)]);

    return safe;
  }

  // XSS-safe multi-line rich text with paragraphs & bullet lists (- or •)
  function formatRichText(text) {
    const lines = String(text ?? '').split(/\r?\n/);
    let html = '';
    let inList = false;

    const closeList = () => {
      if (inList) { html += '</ul>'; inList = false; }
    };

    lines.forEach(rawLine => {
      const line = rawLine.trim();
      if (!line) {
        closeList();
        return;
      }
      const bulletMatch = line.match(/^(?:[-•*])\s+(.*)$/);
      if (bulletMatch) {
        if (!inList) { html += '<ul class="rich-list">'; inList = true; }
        html += `<li>${formatInline(bulletMatch[1])}</li>`;
      } else {
        closeList();
        html += `<p class="rich-p">${formatInline(line)}</p>`;
      }
    });

    closeList();
    return html;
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

  return {
    escapeHtml, safeUrl, isSafeKey, assertSafeKey, createSafeMap,
    formatInline, formatRichText, safeCopyText
  };
})();
