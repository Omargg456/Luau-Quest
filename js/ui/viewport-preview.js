'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 7E. UI: LIVE VIEWPORT & GUI PREVIEW (v5.0) ==================== */
window.LuauQuest.ViewportPreview = (function () {
  const { escapeHtml } = window.LuauQuest.Security;
  const Cat = window.LuauQuest.ExplorerCatalog;

  const GUI_CLASSES = new Set(['ScreenGui', 'Frame', 'ScrollingFrame', 'TextLabel', 'TextButton', 'TextBox']);

  function safeColor(val, fallback) {
    const s = String(val || '').trim();
    if (/^rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)$/i.test(s)) return s;
    if (/^#[0-9a-f]{3,6}$/i.test(s)) return s;
    const map = (window.LuauQuest.Engine.RobloxAPI && window.LuauQuest.Engine.RobloxAPI.BRICK_COLORS) || {};
    if (map[s]) return map[s];
    return fallback;
  }

  function parseUDim2(str) {
    const m = String(str || '').match(/\{\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\}\s*,\s*\{\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\}/);
    if (!m) return null;
    return { xs: Number(m[1]), xo: Number(m[2]), ys: Number(m[3]), yo: Number(m[4]) };
  }

  function udimToCss(scale, offset) {
    if (scale && offset) return `calc(${(scale * 100).toFixed(1)}% + ${offset}px)`;
    if (scale) return `${(scale * 100).toFixed(1)}%`;
    return `${offset}px`;
  }

  function safeRichText(str) {
    let s = escapeHtml(str);
    s = s.replace(/&lt;(b|i|u|s)&gt;(.*?)&lt;\/\1&gt;/gi, (_, tag, inner) => `<${tag.toLowerCase()}>${inner}</${tag.toLowerCase()}>`);
    s = s.replace(/&lt;font\s+color=&quot;(#[0-9a-f]{3,6}|rgb\(\d{1,3},\s*\d{1,3},\s*\d{1,3}\))&quot;&gt;(.*?)&lt;\/font&gt;/gi,
      (_, col, inner) => `<span style="color:${col}">${inner}</span>`
    );
    s = s.replace(/&lt;br\s*\/?&gt;/gi, '<br />');
    s = s.replace(/&lt;stroke\s+color=&quot;(#[0-9a-f]{3,6}|rgb\(\d{1,3},\s*\d{1,3},\s*\d{1,3}\))&quot;(?:\s+thickness=&quot;\d+&quot;)?&gt;(.*?)&lt;\/stroke&gt;/gi,
      (_, col, inner) => `<span style="text-shadow:-1px -1px 0 ${col},1px -1px 0 ${col},-1px 1px 0 ${col},1px 1px 0 ${col}">${inner}</span>`
    );
    return s;
  }

  function getSkyGradient(clockTime, brightness) {
    const t = ((Number(clockTime) || 14) % 24 + 24) % 24;
    const b = Math.max(0.35, Math.min(1.4, (Number(brightness ?? 2) || 2) / 2));
    let grad = 'linear-gradient(180deg, #1d4ed8 0%, #60a5fa 68%, #93c5fd 100%)';
    let label = '☀️ نهار';
    if (t < 5 || t >= 20) {
      grad = 'linear-gradient(180deg, #020617 0%, #0f172a 65%, #1e293b 100%)';
      label = '🌙 ليل';
    } else if (t < 7.5) {
      grad = 'linear-gradient(180deg, #1e1b4b 0%, #9d174d 50%, #fb923c 100%)';
      label = '🌅 فجر';
    } else if (t >= 17 && t < 20) {
      grad = 'linear-gradient(180deg, #312e81 0%, #c2410c 58%, #f59e0b 100%)';
      label = '🌇 غروب';
    }
    return { grad, label, filter: `brightness(${b.toFixed(2)})` };
  }

  function create(container, cfg) {
    const { getNodes, getSession, getSelectedPath, getServiceProps, onSelectPath, onTriggerPart, onGuiAction } = cfg;
    let activeTab = 'world';
    let collapsed = false;

    container.innerHTML = `
      <div class="viewport-panel">
        <div class="viewport-head">
          <div class="viewport-tabs">
            <button type="button" class="vp-tab active" data-vp="world">🌍 معاينة العالم (Stage)</button>
            <button type="button" class="vp-tab" data-vp="gui">🎨 معاينة الواجهات (GUI)</button>
          </div>
          <div class="vp-head-right">
            <span id="vp-status" class="tree-cls-tag">جاهز</span>
            <button type="button" id="vp-collapse" class="exp-mini-btn" title="طيّ أو فتح المعاينة">▾</button>
          </div>
        </div>
        <div id="vp-body" class="viewport-body"></div>
      </div>
    `;

    const bodyEl = container.querySelector('#vp-body');
    const statusEl = container.querySelector('#vp-status');
    const collapseBtn = container.querySelector('#vp-collapse');
    const tabBtns = container.querySelectorAll('.vp-tab');

    function collectWorldParts() {
      const session = getSession();
      const RAPI = window.LuauQuest.Engine.RobloxAPI;
      const list = [];
      if (session && session.services && session.services.Workspace) {
        const charNames = new Set((session.services.Players._children || []).map(p => p.Name));
        const walk = (parent, pathPrefix) => {
          (parent._children || []).forEach(inst => {
            const p = `${pathPrefix}.${inst.Name}`;
            if (inst.ClassName === 'Model' && charNames.has(inst.Name)) return;
            if (inst.ClassName === 'Part' || inst.ClassName === 'SpawnLocation') {
              const hasClick = Boolean(inst.FindFirstChildOfClass && inst.FindFirstChildOfClass('ClickDetector'));
              const hasPrompt = Boolean(inst.FindFirstChildOfClass && inst.FindFirstChildOfClass('ProximityPrompt'));
              list.push({
                name: inst.Name, className: inst.ClassName, path: p, live: inst,
                color: safeColor(inst.Color || inst.BrickColor, 'rgb(163,162,165)'),
                transparency: Math.max(0, Math.min(1, Number(inst.Transparency) || 0)),
                material: String(inst.Material || 'Plastic'),
                size: inst.Size || { X: 4, Y: 1, Z: 2 },
                pos: inst.Position || { X: 0, Y: 0, Z: 0 },
                castShadow: inst.CastShadow !== false,
                hasClick, hasPrompt
              });
            }
            walk(inst, p);
          });
        };
        walk(session.services.Workspace, 'Workspace');
      } else {
        const nodes = getNodes();
        nodes.forEach(n => {
          if (!n.parentPath.startsWith('Workspace')) return;
          if (n.className !== 'Part' && n.className !== 'SpawnLocation') return;
          const p = Cat.getNodePath(n);
          const merged = Object.assign({}, RAPI.getDefaultProps(n.className), n.props || {});
          const col = safeColor(merged.Color || merged.BrickColor, 'rgb(163,162,165)');
          const hasClick = nodes.some(c => c.parentPath === p && c.className === 'ClickDetector');
          const hasPrompt = nodes.some(c => c.parentPath === p && c.className === 'ProximityPrompt');
          list.push({
            name: n.name, className: n.className, path: p, live: null,
            color: col,
            transparency: Math.max(0, Math.min(1, Number(merged.Transparency) || 0)),
            material: String(merged.Material || 'Plastic'),
            size: merged.Size || { X: 4, Y: 1, Z: 2 },
            pos: merged.Position || { X: 0, Y: 0, Z: 0 },
            castShadow: merged.CastShadow !== false,
            hasClick, hasPrompt
          });
        });
      }
      return list;
    }

    function renderWorld() {
      const session = getSession();
      const lighting = (session && session.services && session.services.Lighting) || (getServiceProps().Lighting || { ClockTime: 14, Brightness: 2 });
      const sky = getSkyGradient(lighting.ClockTime, lighting.Brightness);
      const parts = collectWorldParts();
      const selPath = getSelectedPath();

      statusEl.textContent = `${sky.label} • ${Number(lighting.ClockTime ?? 14).toFixed(1)}h • ${parts.length} Parts`;

      const stage = document.createElement('div');
      stage.className = 'stage-canvas';
      stage.style.background = sky.grad;
      stage.style.filter = sky.filter;

      // Player HUD chip when session is active
      if (session && session.mockPlayer) {
        const pl = session.mockPlayer;
        const coins = pl.leaderstats && pl.leaderstats.Coins ? pl.leaderstats.Coins.Value : 0;
        const hum = pl.Character && pl.Character.FindFirstChildOfClass && pl.Character.FindFirstChildOfClass('Humanoid');
        const hp = hum ? hum.Health : 100;
        const maxHp = hum ? hum.MaxHealth : 100;
        const ws = hum ? hum.WalkSpeed : 16;
        const hpPct = Math.max(0, Math.min(100, Math.round((hp / Math.max(1, maxHp)) * 100)));

        const hud = document.createElement('div');
        hud.className = 'stage-hud';
        hud.innerHTML = `
          <span>👤 ${escapeHtml(pl.Name)}</span>
          <span class="hud-coins">🪙 ${escapeHtml(coins)}</span>
          <span class="hud-hp" title="Humanoid.Health">❤️ ${Math.round(hp)}/${Math.round(maxHp)} <span class="hud-hp-bar"><span style="width:${hpPct}%"></span></span></span>
          <span class="hud-ws" title="Humanoid.WalkSpeed">🏃 ${ws}</span>
        `;
        stage.appendChild(hud);
      }

      const floor = document.createElement('div');
      floor.className = 'stage-floor';

      if (!parts.length) {
        floor.innerHTML = '<div class="stage-empty">لا توجد قطع (Part) في Workspace — أضف Part من Explorer لمشاهدته هنا.</div>';
      } else {
        parts.forEach(item => {
          const el = document.createElement('div');
          const matCls = 'mat-' + item.material.toLowerCase().replace(/[^a-z]/g, '');
          el.className = `stage-part ${matCls} ${selPath === item.path ? 'is-selected' : ''} ${item.className === 'SpawnLocation' ? 'is-spawn' : ''}`;
          const w = Math.max(76, Math.min(170, Math.round((Number(item.size.X) || 4) * 18)));
          const h = Math.max(46, Math.min(110, Math.round((Number(item.size.Y) || 1) * 28 + 22)));
          el.style.width = w + 'px';
          el.style.minHeight = h + 'px';
          el.style.backgroundColor = item.color;
          el.style.opacity = String(Math.max(0.12, 1 - item.transparency));
          if (item.material === 'Neon') el.style.boxShadow = `0 0 18px ${item.color}, 0 0 6px ${item.color}`;
          else if (!item.castShadow) el.style.boxShadow = 'none';

          const label = document.createElement('div'); label.className = 'stage-part-label';
          label.textContent = (item.className === 'SpawnLocation' ? '📍 ' : '') + item.name;
          const meta = document.createElement('div'); meta.className = 'stage-part-meta';
          meta.textContent = `S:${item.size.X}×${item.size.Y}×${item.size.Z} • P:(${Math.round(item.pos.X||0)},${Math.round(item.pos.Y||0)},${Math.round(item.pos.Z||0)})`;

          const actBtn = document.createElement('button');
          actBtn.type = 'button'; actBtn.className = 'stage-part-act';
          actBtn.textContent = item.hasClick ? '🖱️ Click' : item.hasPrompt ? '⌨️ Prompt' : '⚡ لمس';
          actBtn.title = item.hasClick ? 'تشغيل ClickDetector.MouseClick' : item.hasPrompt ? 'تشغيل ProximityPrompt.Triggered' : 'تشغيل Part.Touched';
          actBtn.onclick = (e) => {
            e.stopPropagation();
            onTriggerPart(item.name, item.hasClick ? 'click' : item.hasPrompt ? 'prompt' : 'touch');
          };

          el.onclick = () => onSelectPath(item.path);
          el.append(label, meta, actBtn);
          floor.appendChild(el);
        });
      }

      stage.appendChild(floor);
      bodyEl.innerHTML = '';
      bodyEl.appendChild(stage);
    }

    function buildGuiTree() {
      const session = getSession();
      const RAPI = window.LuauQuest.Engine.RobloxAPI;
      if (session && session.services && session.services.StarterGui) {
        const mapLive = (inst, pathPrefix) => {
          const p = `${pathPrefix}.${inst.Name}`;
          return {
            name: inst.Name, className: inst.ClassName, path: p, live: inst,
            props: RAPI.extractProps(inst),
            children: (inst._children || []).map(c => mapLive(c, p))
          };
        };
        return (session.services.StarterGui._children || []).map(c => mapLive(c, 'StarterGui'));
      }
      const nodes = getNodes();
      const mapStatic = (parentPath) => nodes
        .filter(n => n.parentPath === parentPath)
        .map(n => {
          const p = Cat.getNodePath(n);
          return {
            name: n.name, className: n.className, path: p, live: null,
            props: Object.assign({}, RAPI.getDefaultProps(n.className), n.props || {}),
            children: mapStatic(p)
          };
        });
      return mapStatic('StarterGui');
    }

    function renderGui() {
      const roots = buildGuiTree();
      const selPath = getSelectedPath();
      const canvas = document.createElement('div');
      canvas.className = 'gui-canvas';

      let renderedCount = 0;

      function applyModifiers(el, item) {
        const corner = item.children.find(c => c.className === 'UICorner');
        if (corner) {
          const parts = String(corner.props.CornerRadius || '0,8').split(',');
          const px = Number(parts[1] ?? parts[0] ?? 8);
          el.style.borderRadius = (Number.isFinite(px) ? px : 8) + 'px';
        }
        const grad = item.children.find(c => c.className === 'UIGradient');
        if (grad) {
          const rot = Number(grad.props.Rotation) || 0;
          el.style.backgroundImage = `linear-gradient(${rot + 90}deg, rgba(255,255,255,0.22), rgba(0,0,0,0.18))`;
        }
        const listLayout = item.children.find(c => c.className === 'UIListLayout');
        const gridLayout = item.children.find(c => c.className === 'UIGridLayout');
        if (listLayout) {
          el.classList.add('gui-flex-col');
          const pad = Number(String(listLayout.props.Padding || '0,6').split(',')[1] || 6);
          el.style.gap = pad + 'px';
        } else if (gridLayout) {
          el.classList.add('gui-grid-auto');
          const pad = Number(String(gridLayout.props.Padding || '0,6').split(',')[1] || 6);
          el.style.gap = pad + 'px';
        }
      }

      function drawNode(item, parentEl, inLayout) {
        if (!GUI_CLASSES.has(item.className)) return;
        if (item.className === 'ScreenGui') {
          if (item.props.Enabled === false) return;
          const layer = document.createElement('div');
          layer.className = 'gui-screen-layer';
          item.children.forEach(ch => drawNode(ch, layer, false));
          parentEl.appendChild(layer);
          return;
        }
        if (item.props.Visible === false) return;
        renderedCount++;

        let el;
        if (item.className === 'TextButton') {
          el = document.createElement('button');
          el.type = 'button';
          el.className = 'gui-node gui-btn';
          el.innerHTML = safeRichText(item.props.Text ?? item.name);
          el.onclick = (e) => {
            e.stopPropagation();
            onSelectPath(item.path);
            onGuiAction('click', item);
          };
        } else if (item.className === 'TextBox') {
          el = document.createElement('input');
          el.type = 'text';
          el.className = 'gui-node gui-textbox';
          el.value = String(item.props.Text ?? '');
          el.placeholder = String(item.props.PlaceholderText ?? 'Type here...');
          el.onclick = (e) => { e.stopPropagation(); onSelectPath(item.path); };
          el.oninput = () => onGuiAction('input', item, el.value);
          el.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); onGuiAction('focusLost', item, el.value, true); } };
          el.onblur = () => onGuiAction('focusLost', item, el.value, false);
        } else if (item.className === 'TextLabel') {
          el = document.createElement('div');
          el.className = 'gui-node gui-label';
          el.innerHTML = safeRichText(item.props.Text ?? item.name);
          el.onclick = (e) => { e.stopPropagation(); onSelectPath(item.path); };
        } else {
          el = document.createElement('div');
          el.className = `gui-node gui-frame ${item.className === 'ScrollingFrame' ? 'gui-scroll' : ''}`;
          el.onclick = (e) => { e.stopPropagation(); onSelectPath(item.path); };
        }

        if (selPath === item.path) el.classList.add('is-selected');
        const bgCol = safeColor(item.props.BackgroundColor3, item.className === 'Frame' ? 'rgb(30,41,59)' : 'rgb(99,102,241)');
        const bgTrans = Math.max(0, Math.min(1, Number(item.props.BackgroundTransparency ?? 0)));
        el.style.backgroundColor = bgTrans >= 1 ? 'transparent' : bgCol;
        if (bgTrans > 0 && bgTrans < 1) el.style.opacity = String(Math.max(0.18, 1 - bgTrans));
        if (item.props.TextColor3) el.style.color = safeColor(item.props.TextColor3, '#ffffff');
        if (item.props.TextSize) el.style.fontSize = Math.max(10, Math.min(48, Number(item.props.TextSize) || 14)) + 'px';
        if (item.props.BorderSizePixel !== undefined && Number(item.props.BorderSizePixel) > 0) {
          el.style.border = `${Math.min(12, Number(item.props.BorderSizePixel))}px solid ${safeColor(item.props.BorderColor3, '#1b2a35')}`;
        }
        if (item.props.ZIndex !== undefined) el.style.zIndex = String(Number(item.props.ZIndex) || 1);
        if (item.props.ClipsDescendants === true && item.className === 'Frame') el.style.overflow = 'hidden';
        if (item.props.TextStrokeTransparency !== undefined && Number(item.props.TextStrokeTransparency) < 1) {
          const sc = safeColor(item.props.TextStrokeColor3, '#000000');
          el.style.textShadow = `-1px -1px 0 ${sc}, 1px -1px 0 ${sc}, -1px 1px 0 ${sc}, 1px 1px 0 ${sc}`;
        }

        const sz = parseUDim2(item.props.Size);
        if (sz && !inLayout) {
          if (sz.xs || sz.xo) el.style.width = udimToCss(sz.xs, sz.xo);
          if (sz.ys || sz.yo) el.style.minHeight = udimToCss(sz.ys, sz.yo);
        }

        applyModifiers(el, item);
        const childInLayout = el.classList.contains('gui-flex-col') || el.classList.contains('gui-grid-auto');
        if (item.className !== 'TextBox') {
          item.children.forEach(ch => drawNode(ch, el, childInLayout));
        }
        parentEl.appendChild(el);
      }

      roots.forEach(r => drawNode(r, canvas, false));
      if (renderedCount === 0) {
        canvas.innerHTML = '<div class="stage-empty">لا توجد عناصر واجهة في StarterGui — أضف ScreenGui ثم Frame أو TextButton لتجربتها هنا.</div>';
      }
      statusEl.textContent = `${renderedCount} عناصر GUI • تفاعلي`;
      bodyEl.innerHTML = '';
      bodyEl.appendChild(canvas);
    }

    function render() {
      tabBtns.forEach(b => b.classList.toggle('active', b.dataset.vp === activeTab));
      collapseBtn.textContent = collapsed ? '▸' : '▾';
      bodyEl.classList.toggle('hidden', collapsed);
      if (collapsed) return;
      if (activeTab === 'gui') renderGui();
      else renderWorld();
    }

    tabBtns.forEach(b => {
      b.onclick = () => { activeTab = b.dataset.vp; collapsed = false; render(); };
    });
    collapseBtn.onclick = () => { collapsed = !collapsed; render(); };

    function autoSelectTab() {
      const nodes = getNodes();
      const hasGui = nodes.some(n => n.parentPath.startsWith('StarterGui') && GUI_CLASSES.has(n.className));
      const hasParts = nodes.some(n => n.parentPath.startsWith('Workspace') && (n.className === 'Part' || n.className === 'SpawnLocation'));
      if (hasGui && !hasParts) activeTab = 'gui';
      else activeTab = 'world';
      render();
    }

    return { render, autoSelectTab, setTab: (t) => { activeTab = t; render(); } };
  }

  return { create };
})();
