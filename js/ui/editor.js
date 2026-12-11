'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 6. UI: EDITOR ==================== */
window.LuauQuest.Editor = (function () {
  const { escapeHtml } = window.LuauQuest.Security;
  function create(options) {
    const { fileName = 'Script.lua', starterCode = '', initialCode = null, minHeight = 160, onChange = null, onRun = null, onReset = null, extraButtons = [] } = options;
    const wrap = document.createElement('div'); wrap.className = 'ide-wrap';
    const toolbar = document.createElement('div'); toolbar.className = 'ide-toolbar';
    toolbar.innerHTML = `<span class="ide-file-tag">📜 ${escapeHtml(fileName)}</span>`;
    const resetBtn = document.createElement('button'); resetBtn.type = 'button'; resetBtn.className = 'btn btn-warning btn-sm'; resetBtn.textContent = '↺ إعادة الكود الأصلي';
    toolbar.appendChild(resetBtn);
    const body = document.createElement('div'); body.className = 'ide-body';
    const gutter = document.createElement('div'); gutter.className = 'ide-gutter';
    const ta = document.createElement('textarea'); ta.className = 'ide-textarea'; ta.spellcheck = false; ta.autocomplete = 'off'; ta.autocapitalize = 'off';
    ta.style.minHeight = minHeight + 'px'; ta.value = initialCode !== null && initialCode !== undefined ? initialCode : starterCode;

    function updateGutter() {
      const count = Math.max(1, ta.value.split('\n').length);
      let nums = ''; for (let i = 1; i <= count; i++) nums += i + (i < count ? '\n' : '');
      gutter.textContent = nums;
    }
    ta.addEventListener('input', () => { updateGutter(); if (onChange) onChange(ta.value); });
    ta.addEventListener('scroll', () => { gutter.scrollTop = ta.scrollTop; });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart, en = ta.selectionEnd; ta.value = ta.value.substring(0, s) + '  ' + ta.value.substring(en); ta.selectionStart = ta.selectionEnd = s + 2; updateGutter(); if (onChange) onChange(ta.value); }
      else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && onRun) { e.preventDefault(); onRun(ta.value); }
    });
    resetBtn.onclick = () => { ta.value = starterCode; updateGutter(); if (onReset) onReset(starterCode); if (onChange) onChange(starterCode); };
    body.append(gutter, ta); wrap.append(toolbar, body); updateGutter();

    const controlsRow = document.createElement('div'); controlsRow.className = 'btn-row';
    if (onRun) { const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'btn btn-primary'; rb.textContent = '▶ تشغيل وفحص الكود'; rb.onclick = () => onRun(ta.value); controlsRow.appendChild(rb); }
    extraButtons.forEach(cfg => { const b = document.createElement('button'); b.type = 'button'; b.className = cfg.className || 'btn btn-outline'; b.textContent = cfg.label; b.onclick = () => cfg.onClick(ta.value); controlsRow.appendChild(b); });
    const container = document.createElement('div'); container.append(wrap, controlsRow);
    return { el: container, getValue: () => ta.value, setValue: (v) => { ta.value = v; updateGutter(); }, reset: () => resetBtn.click() };
  }
  return { create };
})();
