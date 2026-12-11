'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 7. UI: MINI ROBLOX STUDIO EXPLORER ==================== */
window.LuauQuest.StudioWorkspace = (function () {
  const { escapeHtml } = window.LuauQuest.Security;
  const ICONS = { Workspace:'🌍', ReplicatedStorage:'📦', ServerScriptService:'🖥️', ServerStorage:'🗄️', StarterPlayer:'🧑', StarterPlayerScripts:'📂', StarterGui:'🎨', Players:'👥', Player:'👤', Script:'📜', LocalScript:'💻', ModuleScript:'🧩', RemoteEvent:'📡', RemoteFunction:'🔁', BindableEvent:'🔗', Part:'🧱', Folder:'📁', ScreenGui:'🖼️', TextButton:'🔘', TextLabel:'🏷️', IntValue:'🔢', NumberValue:'🔢', StringValue:'🔤', BoolValue:'☑️', ClickDetector:'🖱️', ProximityPrompt:'⌨️' };
  const SCRIPT_CLASSES = ['Script','LocalScript','ModuleScript'];
  const ALLOWED_CTX = new Set(['Server','Client','Module','Remote','Event']);
  const cloneNodes = (n) => JSON.parse(JSON.stringify(n || []));

  function renderLogs(consoleBox, logs) {
    if (!logs || !logs.length) { consoleBox.innerHTML = '<div class="sys-line">[تم التشغيل بدون مخرجات print]</div>'; return; }
    consoleBox.innerHTML = logs.map(e => {
      const cls = e.level === 'error' ? 'err-line' : e.level === 'warn' ? 'warn-line' : e.level === 'sys' ? 'sys-line' : 'out-line';
      const ctxSafe = ALLOWED_CTX.has(e.ctx) ? e.ctx : 'Event';
      const pfx = e.level === 'error' ? '! ' : e.level === 'warn' ? '⚠ ' : '';
      return `<div class="${cls}"><span class="ctx-tag ctx-${ctxSafe}">${escapeHtml(ctxSafe)}</span>${pfx}${escapeHtml(e.msg)}</div>`;
    }).join('');
    consoleBox.scrollTop = consoleBox.scrollHeight;
  }

  function mount(container, options) {
    const { starterNodes = [], initialNodes = null, allowAddObjects = false, showTriggers = true, runLabel = '▶ تشغيل المحاكاة (Server + Client)', onChange = null, onRunComplete = null, extraButtons = [] } = options;
    let nodes = cloneNodes(initialNodes || starterNodes);
    let activeScriptIdx = Math.max(0, nodes.findIndex(n => SCRIPT_CLASSES.includes(n.className)));
    let selectedPath = nodes[activeScriptIdx] ? `${nodes[activeScriptIdx].parentPath}.${nodes[activeScriptIdx].name}` : 'Workspace';
    let lastSession = null;

    container.innerHTML = '';
    const shell = document.createElement('div'); shell.className = 'studio-shell';
    const sidebar = document.createElement('div'); sidebar.className = 'studio-sidebar';
    sidebar.innerHTML = `
      <div class="studio-pane-head"><span>🌳 Explorer</span><span class="tree-cls-tag">Roblox Hierarchy</span></div>
      <div class="explorer-tree" id="exp-tree"></div>
      <div class="add-obj-bar ${allowAddObjects ? '' : 'hidden'}">
        <select id="add-parent">
          <option value="ServerScriptService">ServerScriptService</option>
          <option value="StarterPlayer.StarterPlayerScripts">StarterPlayerScripts</option>
          <option value="ReplicatedStorage">ReplicatedStorage</option>
          <option value="Workspace">Workspace</option>
          <option value="StarterGui">StarterGui</option>
        </select>
        <select id="add-class">
          <option value="Script">📜 Script</option>
          <option value="LocalScript">💻 LocalScript</option>
          <option value="ModuleScript">🧩 ModuleScript</option>
          <option value="RemoteEvent">📡 RemoteEvent</option>
          <option value="Part">🧱 Part</option>
          <option value="TextButton">🔘 TextButton</option>
        </select>
        <button type="button" id="add-obj-btn" class="btn btn-primary btn-sm">+ إضافة</button>
      </div>
      <div class="props-panel">
        <div class="studio-pane-head"><span>🔧 Properties</span><span id="prop-target" class="tree-cls-tag"></span></div>
        <table class="props-table" id="props-table"></table>
      </div>
    `;

    const mainCol = document.createElement('div');
    const tabsWrap = document.createElement('div'); tabsWrap.className = 'ide-wrap';
    tabsWrap.innerHTML = `
      <div class="ide-toolbar">
        <div class="ide-tabs" id="studio-tabs"></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button type="button" id="reset-file-btn" class="btn btn-warning btn-sm">↺ إعادة هذا الملف</button>
          <button type="button" id="reset-all-btn" class="btn btn-outline btn-sm">↺ إعادة المشروع</button>
        </div>
      </div>
      <div class="ide-body">
        <div class="ide-gutter" id="studio-gutter">1</div>
        <textarea class="ide-textarea" id="studio-ta" spellcheck="false" style="min-height:240px"></textarea>
      </div>
    `;

    const actionRow = document.createElement('div'); actionRow.className = 'btn-row';
    const runBtn = document.createElement('button'); runBtn.type = 'button'; runBtn.className = 'btn btn-primary'; runBtn.textContent = runLabel;
    actionRow.appendChild(runBtn);
    extraButtons.forEach(cfg => { const b = document.createElement('button'); b.type = 'button'; b.className = cfg.className || 'btn btn-outline'; b.textContent = cfg.label; b.onclick = () => cfg.onClick(nodes, lastSession); actionRow.appendChild(b); });

    const triggerBar = document.createElement('div'); triggerBar.className = `event-trigger-bar ${showTriggers ? '' : 'hidden'}`;
    triggerBar.innerHTML = `
      <span class="muted" style="font-weight:700">⚡ محاكاة الإيفنتات (بعد التشغيل):</span>
      <button type="button" class="btn btn-outline btn-sm" data-trig="touch">🧱 لمس Part (.Touched)</button>
      <button type="button" class="btn btn-outline btn-sm" data-trig="player">👤 دخول لاعب (PlayerAdded)</button>
      <button type="button" class="btn btn-outline btn-sm" data-trig="click">🔘 ضغط زر UI (MouseButton1Click)</button>
    `;
    const consoleBox = document.createElement('div'); consoleBox.className = 'console-box';
    consoleBox.innerHTML = '<div style="color:#64748b">Roblox Studio Output — اضغط تشغيل لبدء محاكاة السيرفر والعميل...</div>';

    mainCol.append(tabsWrap, actionRow, triggerBar, consoleBox);
    shell.append(sidebar, mainCol); container.appendChild(shell);

    const treeEl = sidebar.querySelector('#exp-tree'), propsTable = sidebar.querySelector('#props-table'), propTarget = sidebar.querySelector('#prop-target');
    const tabsEl = tabsWrap.querySelector('#studio-tabs'), gutter = tabsWrap.querySelector('#studio-gutter'), ta = tabsWrap.querySelector('#studio-ta');

    function updateGutter() { const c = Math.max(1, ta.value.split('\n').length); let s = ''; for (let i = 1; i <= c; i++) s += i + (i < c ? '\n' : ''); gutter.textContent = s; }
    function loadActive() {
      const item = nodes[activeScriptIdx];
      if (item && SCRIPT_CLASSES.includes(item.className)) { ta.disabled = false; ta.value = item.source || ''; }
      else { ta.disabled = true; ta.value = '-- اختر Script أو LocalScript أو ModuleScript من الـ Explorer للتعديل'; }
      updateGutter();
    }
    function drawTabs() {
      tabsEl.innerHTML = '';
      nodes.forEach((n, idx) => {
        if (!SCRIPT_CLASSES.includes(n.className)) return;
        const b = document.createElement('button'); b.type = 'button'; b.className = `ide-tab ${idx === activeScriptIdx ? 'active' : ''}`;
        b.textContent = `${ICONS[n.className] || '📄'} ${n.name}`;
        b.onclick = () => { activeScriptIdx = idx; selectedPath = `${n.parentPath}.${n.name}`; drawTabs(); drawExplorer(); loadActive(); drawProperties(); };
        tabsEl.appendChild(b);
      });
    }
    function findLive(pathStr) {
      if (!lastSession || !lastSession.game) return null;
      let cur = lastSession.game;
      for (const p of pathStr.split('.')) { cur = cur.FindFirstChild(p); if (!cur) return null; }
      return cur;
    }
    function drawProperties() {
      const live = findLive(selectedPath), spec = nodes.find(n => `${n.parentPath}.${n.name}` === selectedPath);
      propTarget.textContent = selectedPath.split('.').pop() || '';
      const rows = [];
      if (live) {
        rows.push(['Name', live.Name], ['ClassName', live.ClassName]);
        Object.entries(window.LuauQuest.Engine.RobloxAPI.extractProps(live)).forEach(([k, v]) => {
          if (k === 'Source') return;
          rows.push([k, typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v)]);
        });
      } else if (spec) {
        rows.push(['Name', spec.name], ['ClassName', spec.className], ['Parent', spec.parentPath]);
        Object.entries(spec.props || {}).forEach(([k, v]) => rows.push([k, String(v)]));
      } else rows.push(['Service', propTarget.textContent], ['Status', 'Active']);
      propsTable.innerHTML = rows.map(([k, v]) => `<tr><td>${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`).join('');
    }
    function drawExplorer() {
      treeEl.innerHTML = '';
      const svcs = [
        { name: 'Workspace', path: 'Workspace' }, { name: 'ReplicatedStorage', path: 'ReplicatedStorage' },
        { name: 'ServerScriptService', path: 'ServerScriptService' },
        { name: 'StarterPlayer', path: 'StarterPlayer', sub: [{ name: 'StarterPlayerScripts', path: 'StarterPlayer.StarterPlayerScripts' }] },
        { name: 'StarterGui', path: 'StarterGui' }, { name: 'Players', path: 'Players' }
      ];
      function addRow(icon, name, cls, path, depth, scriptIdx) {
        const row = document.createElement('div'); row.className = `tree-row ${selectedPath === path ? 'selected' : ''}`;
        row.style.paddingLeft = (8 + depth * 14) + 'px';
        row.innerHTML = `<span class="tree-row-left"><span>${icon}</span><span>${escapeHtml(name)}</span></span><span class="tree-cls-tag">${escapeHtml(cls || '')}</span>`;
        row.onclick = () => { selectedPath = path; if (scriptIdx >= 0) { activeScriptIdx = scriptIdx; drawTabs(); loadActive(); } drawExplorer(); drawProperties(); };
        treeEl.appendChild(row);
      }
      svcs.forEach(svc => {
        addRow(ICONS[svc.name] || '📁', svc.name, '', svc.path, 0, -1);
        nodes.forEach((n, idx) => { if (n.parentPath === svc.path) addRow(ICONS[n.className] || '📄', n.name, n.className, `${n.parentPath}.${n.name}`, 1, SCRIPT_CLASSES.includes(n.className) ? idx : -1); });
        (svc.sub || []).forEach(sub => {
          addRow(ICONS[sub.name] || '📂', sub.name, '', sub.path, 1, -1);
          nodes.forEach((n, idx) => { if (n.parentPath === sub.path) addRow(ICONS[n.className] || '📄', n.name, n.className, `${n.parentPath}.${n.name}`, 2, SCRIPT_CLASSES.includes(n.className) ? idx : -1); });
        });
        if (svc.name === 'Players' && lastSession) lastSession.services.Players._children.forEach(pl => addRow('👤', pl.Name, 'Player', `Players.${pl.Name}`, 1, -1));
      });
    }

    ta.addEventListener('input', () => { updateGutter(); if (nodes[activeScriptIdx] && SCRIPT_CLASSES.includes(nodes[activeScriptIdx].className)) { nodes[activeScriptIdx].source = ta.value; if (onChange) onChange(nodes); } });
    ta.addEventListener('scroll', () => { gutter.scrollTop = ta.scrollTop; });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart, en = ta.selectionEnd; ta.value = ta.value.substring(0, s) + '  ' + ta.value.substring(en); ta.selectionStart = ta.selectionEnd = s + 2; ta.dispatchEvent(new Event('input')); }
      else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runSimulation(); }
    });
    tabsWrap.querySelector('#reset-file-btn').onclick = () => {
      const cur = nodes[activeScriptIdx]; if (!cur) return;
      const orig = starterNodes.find(s => s.name === cur.name && s.parentPath === cur.parentPath);
      cur.source = orig ? orig.source : ''; loadActive(); if (onChange) onChange(nodes);
    };
    tabsWrap.querySelector('#reset-all-btn').onclick = () => {
      nodes = cloneNodes(starterNodes); activeScriptIdx = Math.max(0, nodes.findIndex(n => SCRIPT_CLASSES.includes(n.className))); lastSession = null;
      drawTabs(); drawExplorer(); loadActive(); drawProperties();
      consoleBox.innerHTML = '<div class="sys-line">↺ تمت إعادة المشروع بالكامل لوضعه الأصلي.</div>'; if (onChange) onChange(nodes);
    };
    if (allowAddObjects) {
      sidebar.querySelector('#add-obj-btn').onclick = () => {
        const parentPath = sidebar.querySelector('#add-parent').value, className = sidebar.querySelector('#add-class').value;
        const name = prompt(`اسم الكائن الجديد (${className} — أحرف إنجليزية وأرقام فقط):`, className + (nodes.filter(n => n.className === className).length + 1));
        if (!name || !name.trim()) return;
        const cleanName = name.trim().replace(/[^A-Za-z0-9_]/g, '').slice(0, 30);
        if (!cleanName || /^\d/.test(cleanName)) { alert('الاسم يجب أن يبدأ بحرف إنجليزي أو _ ويحتوي أحرفاً وأرقاماً فقط.'); return; }
        const newObj = { parentPath, className, name: cleanName };
        if (className === 'ModuleScript') newObj.source = `local ${cleanName} = {}\n\nreturn ${cleanName}`;
        else if (SCRIPT_CLASSES.includes(className)) newObj.source = `-- ${cleanName} (${className})\nprint("${cleanName} started!")`;
        nodes.push(newObj); if (SCRIPT_CLASSES.includes(className)) activeScriptIdx = nodes.length - 1;
        selectedPath = `${parentPath}.${cleanName}`; drawTabs(); drawExplorer(); loadActive(); drawProperties(); if (onChange) onChange(nodes);
      };
    }

    function runSimulation() {
      const res = window.LuauQuest.Engine.Runtime.runProject(nodes);
      lastSession = res; renderLogs(consoleBox, res.logs); drawExplorer(); drawProperties();
      if (onRunComplete) onRunComplete(res, nodes); return res;
    }
    runBtn.onclick = runSimulation;
    triggerBar.querySelectorAll('button[data-trig]').forEach(btn => {
      btn.onclick = () => {
        if (!lastSession) runSimulation(); if (!lastSession) return;
        const t = btn.dataset.trig;
        if (t === 'touch') lastSession.triggerPartTouched();
        else if (t === 'player') lastSession.triggerPlayerAdded('Guest_' + Math.floor(Math.random() * 90 + 10));
        else if (t === 'click') lastSession.triggerButtonClick();
        renderLogs(consoleBox, lastSession.logs); drawExplorer(); drawProperties();
      };
    });

    drawTabs(); drawExplorer(); loadActive(); drawProperties();
    return { runSimulation, getNodes: () => nodes };
  }
  return { mount, renderLogs };
})();
