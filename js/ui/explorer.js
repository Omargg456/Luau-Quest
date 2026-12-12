'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 7C. UI: STUDIO WORKSPACE SHELL (v6.0) ==================== */
window.LuauQuest.StudioWorkspace = (function () {
  const { escapeHtml, safeCopyText } = window.LuauQuest.Security;
  const Cat = window.LuauQuest.ExplorerCatalog;
  const ALLOWED_CTX = new Set(['Server', 'Client', 'Module', 'Remote', 'Event']);

  function renderLogs(consoleBox, logs, filter = 'all') {
    const filtered = (logs || []).filter(e => {
      if (filter === 'all') return true;
      if (filter === 'out') return e.level === 'out';
      if (filter === 'error') return e.level === 'error' || e.level === 'warn';
      if (filter === 'remote') return e.ctx === 'Remote';
      if (filter === 'event') return e.ctx === 'Event';
      return true;
    });
    if (!filtered.length) {
      consoleBox.innerHTML = `<div class="sys-line">${logs && logs.length ? '[لا توجد رسائل مطابقة لهذا الفلتر]' : '[تم التشغيل بدون مخرجات print]'}</div>`;
      return;
    }
    consoleBox.innerHTML = filtered.map(e => {
      const cls = e.level === 'error' ? 'err-line' : e.level === 'warn' ? 'warn-line' : e.level === 'sys' ? 'sys-line' : 'out-line';
      const ctxSafe = ALLOWED_CTX.has(e.ctx) ? e.ctx : 'Event';
      const pfx = e.level === 'error' ? '! ' : e.level === 'warn' ? '⚠ ' : '';
      return `<div class="${cls}"><span class="ctx-tag ctx-${ctxSafe}">${escapeHtml(ctxSafe)}</span>${pfx}${escapeHtml(e.msg)}</div>`;
    }).join('');
    consoleBox.scrollTop = consoleBox.scrollHeight;
  }

  function mount(container, options) {
    const {
      starterNodes = [], initialNodes = null, allowAddObjects = false,
      showTriggers = true, runLabel = '▶ تشغيل المحاكاة (Server + Client)',
      onChange = null, onRunComplete = null, extraButtons = []
    } = options;

    let nodes = Cat.normalizeNodes(initialNodes || starterNodes);
    let activeScriptIdx = Math.max(0, nodes.findIndex(n => Cat.SCRIPT_CLASSES.includes(n.className)));
    let selectedPath = nodes[activeScriptIdx] ? Cat.getNodePath(nodes[activeScriptIdx]) : 'Workspace';
    let lastSession = null;
    let logFilter = 'all';
    const serviceProps = { Lighting: window.LuauQuest.Engine.RobloxAPI.getDefaultProps('Lighting') };

    container.innerHTML = '';
    const shell = document.createElement('div'); shell.className = 'studio-shell';
    const sidebar = document.createElement('div'); sidebar.className = 'studio-sidebar';
    const treeHost = document.createElement('div');
    const propsHost = document.createElement('div'); propsHost.className = 'props-panel';
    sidebar.append(treeHost, propsHost);

    const mainCol = document.createElement('div');
    const tabsWrap = document.createElement('div'); tabsWrap.className = 'ide-wrap';
    tabsWrap.innerHTML = `
      <div class="ide-toolbar">
        <div class="ide-tabs" id="studio-tabs"></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
          <span id="studio-syntax-badge" class="syntax-badge ok">✓ Luau صالح</span>
          <button type="button" id="reset-file-btn" class="btn btn-warning btn-sm">↺ إعادة الملف</button>
          <button type="button" id="reset-all-btn" class="btn btn-outline btn-sm">↺ إعادة المشروع</button>
        </div>
      </div>
      <div id="studio-snippet-host"></div>
      <div class="ide-body">
        <div class="ide-gutter" id="studio-gutter">1</div>
        <textarea class="ide-textarea" id="studio-ta" spellcheck="false" autocomplete="off" autocapitalize="off" style="min-height:240px"></textarea>
      </div>
    `;

    const actionRow = document.createElement('div'); actionRow.className = 'btn-row';
    const runBtn = document.createElement('button'); runBtn.type = 'button'; runBtn.className = 'btn btn-primary'; runBtn.textContent = runLabel;
    actionRow.appendChild(runBtn);
    extraButtons.forEach(cfg => {
      const b = document.createElement('button'); b.type = 'button';
      b.className = cfg.className || 'btn btn-outline'; b.textContent = cfg.label;
      b.onclick = () => cfg.onClick(nodes, lastSession);
      actionRow.appendChild(b);
    });

    const triggerBar = document.createElement('div');
    triggerBar.className = `event-trigger-bar ${showTriggers ? '' : 'hidden'}`;
    triggerBar.innerHTML = `
      <span class="muted" style="font-weight:700">⚡ محاكاة الإيفنتات:</span>
      <button type="button" class="btn btn-outline btn-sm" data-trig="touch">🧱 لمس Part</button>
      <button type="button" class="btn btn-outline btn-sm" data-trig="player">👤 دخول لاعب</button>
      <button type="button" class="btn btn-outline btn-sm" data-trig="click">🔘 ضغط زر UI</button>
      <span class="key-trigger-group">
        <select id="studio-key-select" class="key-select" title="اختر المفتاح">
          <option value="E">E</option><option value="Space">Space</option><option value="F">F</option>
          <option value="Q">Q</option><option value="R">R</option><option value="W">W</option>
          <option value="A">A</option><option value="S">S</option><option value="D">D</option>
        </select>
        <button type="button" class="btn btn-outline btn-sm" data-trig="key">⌨️ ضغط مفتاح</button>
      </span>
      <button type="button" class="btn btn-outline btn-sm" data-trig="step">⏱️ فريم (RunService)</button>
    `;

    const consolePanel = document.createElement('div'); consolePanel.className = 'console-panel';
    consolePanel.innerHTML = `
      <div class="console-head">
        <div class="console-filters">
          <span class="console-title">📟 Output</span>
          <button type="button" class="cf-btn active" data-cf="all">الكل</button>
          <button type="button" class="cf-btn" data-cf="out">print</button>
          <button type="button" class="cf-btn" data-cf="error">أخطاء</button>
          <button type="button" class="cf-btn" data-cf="remote">Remotes</button>
          <button type="button" class="cf-btn" data-cf="event">Events</button>
        </div>
        <div class="exp-head-actions">
          <button type="button" id="console-copy-btn" class="exp-mini-btn">📋 نسخ</button>
          <button type="button" id="console-clear-btn" class="exp-mini-btn">🧹 مسح</button>
        </div>
      </div>
      <div class="console-box" id="studio-console">
        <div style="color:#64748b">Roblox Studio Output — اضغط تشغيل لبدء محاكاة السيرفر والعميل...</div>
      </div>
    `;
    const consoleBox = consolePanel.querySelector('#studio-console');

    const vpHost = document.createElement('div');
    mainCol.append(tabsWrap, actionRow, triggerBar, vpHost, consolePanel);
    shell.append(sidebar, mainCol);
    container.appendChild(shell);

    const tabsEl = tabsWrap.querySelector('#studio-tabs');
    const gutter = tabsWrap.querySelector('#studio-gutter');
    const ta = tabsWrap.querySelector('#studio-ta');
    const synBadge = tabsWrap.querySelector('#studio-syntax-badge');
    const keySel = triggerBar.querySelector('#studio-key-select');

    let synTimer = null;
    function notifyChange() { if (onChange) onChange(nodes); }
    function updateGutter() {
      const c = Math.max(1, ta.value.split('\n').length);
      let s = ''; for (let i = 1; i <= c; i++) s += i + (i < c ? '\n' : '');
      gutter.textContent = s;
    }
    function refreshSyntax() {
      const item = nodes[activeScriptIdx];
      if (!item || !Cat.SCRIPT_CLASSES.includes(item.className)) {
        synBadge.className = 'syntax-badge ok'; synBadge.textContent = '—'; synBadge.title = ''; return;
      }
      window.LuauQuest.Editor.updateSyntaxBadge(synBadge, ta.value);
    }
    function handleCodeEdit() {
      updateGutter();
      if (nodes[activeScriptIdx] && Cat.SCRIPT_CLASSES.includes(nodes[activeScriptIdx].className)) {
        nodes[activeScriptIdx].source = ta.value; notifyChange();
      }
      clearTimeout(synTimer);
      synTimer = setTimeout(refreshSyntax, 260);
    }

    tabsWrap.querySelector('#studio-snippet-host').appendChild(window.LuauQuest.Editor.buildSnippetBar(ta, handleCodeEdit));

    function ensureValidActiveScript() {
      if (nodes[activeScriptIdx] && Cat.SCRIPT_CLASSES.includes(nodes[activeScriptIdx].className)) return;
      activeScriptIdx = nodes.findIndex(n => Cat.SCRIPT_CLASSES.includes(n.className));
    }
    function loadActive() {
      ensureValidActiveScript();
      const item = nodes[activeScriptIdx];
      if (item && Cat.SCRIPT_CLASSES.includes(item.className)) { ta.disabled = false; ta.value = item.source || ''; }
      else { ta.disabled = true; ta.value = '-- اختر Script أو LocalScript أو ModuleScript من الـ Explorer للتعديل'; }
      updateGutter(); refreshSyntax();
    }
    function drawTabs() {
      tabsEl.innerHTML = '';
      nodes.forEach((n, idx) => {
        if (!Cat.SCRIPT_CLASSES.includes(n.className)) return;
        const b = document.createElement('button');
        b.type = 'button';
        const disabled = n.props && (n.props.Enabled === false || n.props.Disabled === true);
        b.className = `ide-tab ${idx === activeScriptIdx ? 'active' : ''} ${disabled ? 'tab-disabled' : ''}`;
        b.title = Cat.getNodePath(n) + (disabled ? ' (Disabled)' : '');
        b.textContent = `${Cat.ICONS[n.className] || '📄'} ${n.name}${disabled ? ' ⏸' : ''}`;
        b.onclick = () => { activeScriptIdx = idx; selectedPath = Cat.getNodePath(n); drawTabs(); treeUI.render(); loadActive(); propsUI.render(); vpUI.render(); };
        tabsEl.appendChild(b);
      });
    }
    function findLive(pathStr) {
      if (!lastSession || !lastSession.game) return null;
      let cur = lastSession.game;
      for (const p of pathStr.split('.')) { cur = cur.FindFirstChild(p); if (!cur) return null; }
      return cur;
    }

    function getSelectedInfo() {
      const RAPI = window.LuauQuest.Engine.RobloxAPI;
      const nodeIdx = nodes.findIndex(n => Cat.getNodePath(n) === selectedPath);
      const spec = nodeIdx >= 0 ? nodes[nodeIdx] : null;
      const live = findLive(selectedPath);
      const shortName = selectedPath.split('.').pop() || '';

      if (spec) {
        const merged = Object.assign(
          { Name: spec.name, ClassName: spec.className, Parent: spec.parentPath.split('.').pop() },
          RAPI.getDefaultProps(spec.className),
          spec.props || {},
          live ? RAPI.extractProps(live) : {}
        );
        return { title: `${spec.name} (${spec.className})`, nodeIdx, spec, live, editable: true, props: merged };
      }
      if (live) {
        const props = Object.assign(
          { Name: live.Name, ClassName: live.ClassName, Parent: live.Parent ? live.Parent.Name : 'game' },
          RAPI.extractProps(live)
        );
        const editable = selectedPath === 'Lighting' || ['IntValue', 'NumberValue', 'StringValue', 'BoolValue', 'Humanoid'].includes(live.ClassName);
        return { title: `${live.Name} (${live.ClassName})`, nodeIdx: -1, spec: null, live, editable, props, serviceKey: serviceProps[selectedPath] ? selectedPath : null };
      }
      const svcDef = serviceProps[selectedPath] || {};
      return {
        title: shortName, nodeIdx: -1, spec: null, live: null, editable: Boolean(serviceProps[selectedPath]),
        serviceKey: serviceProps[selectedPath] ? selectedPath : null,
        props: Object.assign({ Name: shortName, ClassName: shortName, Parent: 'game' }, svcDef)
      };
    }

    const propsUI = window.LuauQuest.PropertiesPanel.create(propsHost, {
      getSelectedInfo,
      onRenameNode: (idx, rawName) => {
        if (idx < 0) return false;
        const clean = Cat.sanitizeObjectName(rawName);
        if (!clean || !Cat.renameNodeCascade(nodes, idx, clean)) return false;
        selectedPath = Cat.getNodePath(nodes[idx]);
        drawTabs(); treeUI.render(); propsUI.render(); vpUI.render(); notifyChange();
        return true;
      },
      onPropertyChange: (ctx, key, val) => {
        const RAPI = window.LuauQuest.Engine.RobloxAPI;
        if (ctx.spec) {
          ctx.spec.props = ctx.spec.props || {};
          ctx.spec.props[key] = val;
          if (key === 'BrickColor' && RAPI.BRICK_COLORS[val]) ctx.spec.props.Color = RAPI.BRICK_COLORS[val];
          if (key === 'Enabled' && (ctx.spec.className === 'Script' || ctx.spec.className === 'LocalScript')) {
            ctx.spec.props.Disabled = !val;
            drawTabs(); treeUI.render();
          }
          notifyChange();
        } else if (ctx.serviceKey && serviceProps[ctx.serviceKey]) {
          serviceProps[ctx.serviceKey][key] = val;
        }
        if (ctx.live) {
          try { ctx.live[key] = val; } catch {}
        }
        if (key === 'BrickColor') propsUI.render();
        vpUI.render();
      }
    });

    const treeUI = window.LuauQuest.ExplorerTree.create(treeHost, {
      allowAddObjects,
      getNodes: () => nodes,
      getSession: () => lastSession,
      getSelectedPath: () => selectedPath,
      onSelect: (item) => {
        selectedPath = item.path;
        if (item.isScript && item.nodeIdx >= 0) { activeScriptIdx = item.nodeIdx; drawTabs(); loadActive(); }
        treeUI.render(); propsUI.render(); vpUI.render();
      },
      onMutate: (ev) => {
        selectedPath = ev.path || 'Workspace';
        if ((ev.type === 'insert' || ev.type === 'duplicate') && Cat.SCRIPT_CLASSES.includes(ev.className)) activeScriptIdx = ev.nodeIdx;
        ensureValidActiveScript();
        drawTabs(); treeUI.render(); loadActive(); propsUI.render(); vpUI.autoSelectTab(); notifyChange();
      }
    });

    const vpUI = window.LuauQuest.ViewportPreview ? window.LuauQuest.ViewportPreview.create(vpHost, {
      getNodes: () => nodes,
      getSession: () => lastSession,
      getSelectedPath: () => selectedPath,
      getServiceProps: () => serviceProps,
      onSelectPath: (pathStr) => {
        selectedPath = pathStr;
        treeUI.render(); propsUI.render(); vpUI.render();
      },
      onTriggerPart: (partName, mode) => {
        if (!lastSession) runSimulation();
        if (!lastSession) return;
        const part = lastSession.services.Workspace.FindFirstChild(partName, true);
        if (mode === 'click' && part) {
          const cd = part.FindFirstChildOfClass && part.FindFirstChildOfClass('ClickDetector');
          if (cd && cd.MouseClick) cd.MouseClick._fire(lastSession.mockPlayer);
        } else if (mode === 'prompt' && part) {
          const pp = part.FindFirstChildOfClass && part.FindFirstChildOfClass('ProximityPrompt');
          if (pp && pp.Triggered) pp.Triggered._fire(lastSession.mockPlayer);
        } else {
          lastSession.triggerPartTouched(partName);
        }
        renderLogs(consoleBox, lastSession.logs, logFilter); treeUI.render(); propsUI.render(); vpUI.render();
      },
      onGuiAction: (action, item, textVal, enterPressed) => {
        if (!lastSession && action !== 'input') runSimulation();
        const live = findLive(item.path);
        if (action === 'click') {
          if (live && live.MouseButton1Click) live.MouseButton1Click._fire();
          else if (lastSession) lastSession.triggerButtonClick(item.name);
        } else if (action === 'input') {
          const spec = nodes.find(n => Cat.getNodePath(n) === item.path);
          if (spec) { spec.props = spec.props || {}; spec.props.Text = textVal; notifyChange(); }
          if (live) live.Text = textVal;
          propsUI.render();
          return;
        } else if (action === 'focusLost') {
          if (live) {
            live.Text = textVal;
            if (live.FocusLost) live.FocusLost._fire(Boolean(enterPressed));
          }
        }
        if (lastSession) renderLogs(consoleBox, lastSession.logs, logFilter);
        treeUI.render(); propsUI.render(); vpUI.render();
      }
    }) : { render: () => {}, autoSelectTab: () => {} };

    ta.addEventListener('input', handleCodeEdit);
    ta.addEventListener('scroll', () => { gutter.scrollTop = ta.scrollTop; });
    window.LuauQuest.Editor.attachCodeAssist(ta, handleCodeEdit, () => runSimulation());

    tabsWrap.querySelector('#reset-file-btn').onclick = () => {
      const cur = nodes[activeScriptIdx]; if (!cur) return;
      const orig = Cat.normalizeNodes(starterNodes).find(s => s.name === cur.name && s.parentPath === cur.parentPath);
      cur.source = orig ? orig.source : ''; loadActive(); notifyChange();
    };
    tabsWrap.querySelector('#reset-all-btn').onclick = () => {
      nodes = Cat.normalizeNodes(starterNodes);
      activeScriptIdx = Math.max(0, nodes.findIndex(n => Cat.SCRIPT_CLASSES.includes(n.className)));
      selectedPath = nodes[activeScriptIdx] ? Cat.getNodePath(nodes[activeScriptIdx]) : 'Workspace';
      lastSession = null;
      drawTabs(); treeUI.resetView(); loadActive(); propsUI.render(); vpUI.autoSelectTab();
      consoleBox.innerHTML = '<div class="sys-line">↺ تمت إعادة المشروع بالكامل لوضعه الأصلي.</div>';
      notifyChange();
    };

    consolePanel.querySelectorAll('.cf-btn').forEach(b => {
      b.onclick = () => {
        logFilter = b.dataset.cf;
        consolePanel.querySelectorAll('.cf-btn').forEach(x => x.classList.toggle('active', x === b));
        if (lastSession) renderLogs(consoleBox, lastSession.logs, logFilter);
      };
    });
    consolePanel.querySelector('#console-clear-btn').onclick = () => {
      if (lastSession) lastSession.logs.length = 0;
      consoleBox.innerHTML = '<div class="sys-line">🧹 تم مسح نافذة Output.</div>';
    };
    consolePanel.querySelector('#console-copy-btn').onclick = () => {
      const txt = lastSession && lastSession.logs.length ? lastSession.logs.map(l => `[${l.ctx}] ${l.msg}`).join('\n') : consoleBox.textContent;
      safeCopyText(txt);
    };

    function runSimulation() {
      const res = window.LuauQuest.Engine.Runtime.runProject(nodes);
      Object.entries(serviceProps.Lighting || {}).forEach(([k, v]) => { res.services.Lighting[k] = v; });
      lastSession = res; renderLogs(consoleBox, res.logs, logFilter); treeUI.render(); propsUI.render(); vpUI.render();
      if (onRunComplete) onRunComplete(res, nodes);
      return res;
    }
    runBtn.onclick = runSimulation;

    triggerBar.querySelectorAll('button[data-trig]').forEach(btn => {
      btn.onclick = () => {
        if (!lastSession) runSimulation(); if (!lastSession) return;
        const t = btn.dataset.trig;
        if (t === 'touch') lastSession.triggerPartTouched();
        else if (t === 'player') lastSession.triggerPlayerAdded('Guest_' + Math.floor(Math.random() * 90 + 10));
        else if (t === 'click') lastSession.triggerButtonClick();
        else if (t === 'key') lastSession.triggerKeyPress(keySel ? keySel.value : 'E');
        else if (t === 'step') lastSession.triggerFrameStep(0.016);
        renderLogs(consoleBox, lastSession.logs, logFilter); treeUI.render(); propsUI.render(); vpUI.render();
      };
    });

    drawTabs(); treeUI.render(); loadActive(); propsUI.render(); vpUI.autoSelectTab();
    return { runSimulation, getNodes: () => nodes };
  }

  return { mount, renderLogs };
})();
