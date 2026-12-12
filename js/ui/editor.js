'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 6B. UI: SMART LUAU EDITOR (v6.0) ==================== */
window.LuauQuest.Editor = (function () {
  const { escapeHtml } = window.LuauQuest.Security;

  const SNIPPETS = [
    { label: 'local', code: 'local x = ' },
    { label: 'print()', code: 'print()' },
    { label: 'if..end', code: 'if cond then\n  \nend' },
    { label: 'for i=1', code: 'for i = 1, 5 do\n  print(i)\nend' },
    { label: 'function', code: 'local function name()\n  \nend' },
    { label: ':Connect', code: ':Connect(function()\n  \nend)' }
  ];

  function attachCodeAssist(ta, onUpdate, onRunShortcut) {
    ta.addEventListener('keydown', (e) => {
      const s = ta.selectionStart, en = ta.selectionEnd, val = ta.value;
      if (e.key === 'Tab') {
        e.preventDefault();
        ta.value = val.substring(0, s) + '  ' + val.substring(en);
        ta.selectionStart = ta.selectionEnd = s + 2;
        onUpdate();
      } else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        const lineStart = val.lastIndexOf('\n', s - 1) + 1;
        const curLine = val.slice(lineStart, s);
        const indentMatch = curLine.match(/^(\s*)/);
        let indent = indentMatch ? indentMatch[1] : '';
        if (/\b(then|do|else|repeat)\s*$/.test(curLine.trim()) || /\bfunction\s*[\w.:]*\s*\([^)]*\)\s*$/.test(curLine.trim())) {
          indent += '  ';
        }
        ta.value = val.substring(0, s) + '\n' + indent + val.substring(en);
        ta.selectionStart = ta.selectionEnd = s + 1 + indent.length;
        onUpdate();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && onRunShortcut) {
        e.preventDefault();
        onRunShortcut();
      }
    });
  }

  function insertSnippet(ta, snippet, onUpdate) {
    if (ta.disabled) return;
    const s = ta.selectionStart, en = ta.selectionEnd, val = ta.value;
    ta.value = val.substring(0, s) + snippet + val.substring(en);
    const cursorPos = snippet.endsWith('()') ? s + snippet.length - 1 : s + snippet.length;
    ta.focus();
    ta.selectionStart = ta.selectionEnd = cursorPos;
    onUpdate();
  }

  function buildSnippetBar(ta, onUpdate) {
    const bar = document.createElement('div');
    bar.className = 'snippet-bar';
    bar.innerHTML = `<span class="snippet-label">⚡ اختصارات:</span>`;
    SNIPPETS.forEach(sn => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'snippet-chip';
      b.textContent = sn.label;
      b.onclick = () => insertSnippet(ta, sn.code, onUpdate);
      bar.appendChild(b);
    });
    return bar;
  }

  function updateSyntaxBadge(badgeEl, code) {
    if (!badgeEl || !window.LuauQuest.Engine || !window.LuauQuest.Engine.Runtime.checkSyntax) return;
    if (!String(code || '').trim()) {
      badgeEl.className = 'syntax-badge ok';
      badgeEl.textContent = '✓ جاهز';
      badgeEl.title = '';
      return;
    }
    const res = window.LuauQuest.Engine.Runtime.checkSyntax(code);
    if (res.ok) {
      badgeEl.className = 'syntax-badge ok';
      badgeEl.textContent = '✓ Luau صالح';
      badgeEl.title = '';
    } else {
      badgeEl.className = 'syntax-badge err';
      badgeEl.textContent = '⚠ خطأ صياغة';
      badgeEl.title = res.error || '';
    }
  }

  function create(options) {
    const { fileName = 'Script.lua', starterCode = '', initialCode = null, minHeight = 160, onChange = null, onRun = null, onReset = null, extraButtons = [] } = options;
    const wrap = document.createElement('div'); wrap.className = 'ide-wrap';
    const toolbar = document.createElement('div'); toolbar.className = 'ide-toolbar';
    toolbar.innerHTML = `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="ide-file-tag">📜 ${escapeHtml(fileName)}</span><span class="syntax-badge ok">✓ Luau صالح</span></div>`;
    const syntaxBadge = toolbar.querySelector('.syntax-badge');
    const resetBtn = document.createElement('button'); resetBtn.type = 'button'; resetBtn.className = 'btn btn-warning btn-sm'; resetBtn.textContent = '↺ إعادة الكود الأصلي';
    toolbar.appendChild(resetBtn);

    const body = document.createElement('div'); body.className = 'ide-body';
    const gutter = document.createElement('div'); gutter.className = 'ide-gutter';
    const ta = document.createElement('textarea'); ta.className = 'ide-textarea'; ta.spellcheck = false; ta.autocomplete = 'off'; ta.autocapitalize = 'off';
    ta.style.minHeight = minHeight + 'px'; ta.value = initialCode !== null && initialCode !== undefined ? initialCode : starterCode;

    let synTimer = null;
    function updateGutter() {
      const count = Math.max(1, ta.value.split('\n').length);
      let nums = ''; for (let i = 1; i <= count; i++) nums += i + (i < count ? '\n' : '');
      gutter.textContent = nums;
    }
    function handleUpdate() {
      updateGutter();
      if (onChange) onChange(ta.value);
      clearTimeout(synTimer);
      synTimer = setTimeout(() => updateSyntaxBadge(syntaxBadge, ta.value), 260);
    }

    ta.addEventListener('input', handleUpdate);
    ta.addEventListener('scroll', () => { gutter.scrollTop = ta.scrollTop; });
    attachCodeAssist(ta, handleUpdate, onRun ? () => onRun(ta.value) : null);

    resetBtn.onclick = () => {
      ta.value = starterCode;
      updateGutter();
      updateSyntaxBadge(syntaxBadge, ta.value);
      if (onReset) onReset(starterCode);
      if (onChange) onChange(starterCode);
    };

    const snippetBar = buildSnippetBar(ta, handleUpdate);
    body.append(gutter, ta);
    wrap.append(toolbar, snippetBar, body);
    updateGutter();
    updateSyntaxBadge(syntaxBadge, ta.value);

    const controlsRow = document.createElement('div'); controlsRow.className = 'btn-row';
    if (onRun) {
      const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'btn btn-primary';
      rb.textContent = '▶ تشغيل وفحص الكود'; rb.onclick = () => onRun(ta.value);
      controlsRow.appendChild(rb);
    }
    extraButtons.forEach(cfg => {
      const b = document.createElement('button'); b.type = 'button'; b.className = cfg.className || 'btn btn-outline';
      b.textContent = cfg.label; b.onclick = () => cfg.onClick(ta.value); controlsRow.appendChild(b);
    });
    const container = document.createElement('div'); container.append(wrap, controlsRow);
    return { el: container, getValue: () => ta.value, setValue: (v) => { ta.value = v; updateGutter(); updateSyntaxBadge(syntaxBadge, v); }, reset: () => resetBtn.click() };
  }

  return { create, attachCodeAssist, buildSnippetBar, updateSyntaxBadge };
})();
