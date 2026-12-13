'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 7D. UI: INTERACTIVE PROPERTIES INSPECTOR ==================== */
window.LuauQuest.PropertiesPanel = (function () {
  const { escapeHtml } = window.LuauQuest.Security;

  const MATERIALS = ['Plastic', 'SmoothPlastic', 'Neon', 'Wood', 'Metal', 'Glass', 'Concrete', 'Granite', 'ForceField'];

  const CATEGORY_ORDER = ['Data', 'Appearance', 'Transform', 'Behavior', 'Text & UI', 'Audio & Light', 'Other'];

  const PROP_META = {
    Name: { cat: 'Data', type: 'name' },
    ClassName: { cat: 'Data', type: 'readonly' },
    Parent: { cat: 'Data', type: 'readonly' },
    Value: { cat: 'Data', type: 'auto' },
    UserId: { cat: 'Data', type: 'readonly' },
    Team: { cat: 'Data', type: 'string' },
    TeamColor: { cat: 'Data', type: 'brickcolor' },
    AutoAssignable: { cat: 'Data', type: 'bool' },

    BrickColor: { cat: 'Appearance', type: 'brickcolor' },
    Color: { cat: 'Appearance', type: 'color' },
    Material: { cat: 'Appearance', type: 'enum', options: MATERIALS },
    Transparency: { cat: 'Appearance', type: 'range', min: 0, max: 1, step: 0.05 },
    CastShadow: { cat: 'Appearance', type: 'bool' },
    BackgroundColor3: { cat: 'Appearance', type: 'color' },
    BackgroundTransparency: { cat: 'Appearance', type: 'range', min: 0, max: 1, step: 0.05 },
    TextColor3: { cat: 'Appearance', type: 'color' },
    Visible: { cat: 'Appearance', type: 'bool' },
    ClipsDescendants: { cat: 'Behavior', type: 'bool' },
    CanvasSize: { cat: 'Transform', type: 'string' },
    AutomaticCanvasSize: { cat: 'Behavior', type: 'enum', options: ['None', 'X', 'Y', 'XY'] },
    AutomaticSize: { cat: 'Behavior', type: 'enum', options: ['None', 'X', 'Y', 'XY'] },
    Scale: { cat: 'Transform', type: 'number', min: 0, max: 10, step: 0.1 },
    MinSize: { cat: 'Transform', type: 'string' },
    MaxSize: { cat: 'Transform', type: 'string' },
    MinTextSize: { cat: 'Text & UI', type: 'number', min: 1, max: 100, step: 1 },
    MaxTextSize: { cat: 'Text & UI', type: 'number', min: 1, max: 100, step: 1 },
    AspectRatio: { cat: 'Transform', type: 'number', min: 0.1, max: 10, step: 0.1 },
    ScrollBarThickness: { cat: 'Appearance', type: 'number', min: 0, max: 40, step: 1 },
    ScrollBarImageColor3: { cat: 'Appearance', type: 'color' },
    ScrollBarImageTransparency: { cat: 'Appearance', type: 'range', min: 0, max: 1, step: 0.05 },
    BorderSizePixel: { cat: 'Appearance', type: 'number', min: 0, max: 100, step: 1 },
    BorderColor3: { cat: 'Appearance', type: 'color' },
    ZIndex: { cat: 'Data', type: 'number', min: -100, max: 100, step: 1 },

    Size: { cat: 'Transform', type: 'auto' },
    Position: { cat: 'Transform', type: 'auto' },

    Anchored: { cat: 'Behavior', type: 'bool' },
    CanCollide: { cat: 'Behavior', type: 'bool' },
    Enabled: { cat: 'Behavior', type: 'bool' },
    ResetOnSpawn: { cat: 'Behavior', type: 'bool' },
    IgnoreGuiInset: { cat: 'Behavior', type: 'bool' },
    DisplayOrder: { cat: 'Data', type: 'number', min: -100, max: 100, step: 1 },
    Face: { cat: 'Data', type: 'enum', options: ['Front', 'Back', 'Top', 'Bottom', 'Left', 'Right'] },
    AlwaysOnTop: { cat: 'Behavior', type: 'bool' },
    MaxDistance: { cat: 'Behavior', type: 'number', min: 0, max: 10000, step: 10 },
    ZOffset: { cat: 'Data', type: 'number', min: -100, max: 100, step: 1 },
    LightInfluence: { cat: 'Audio & Light', type: 'range', min: 0, max: 1, step: 0.1 },
    ToolPunchThroughDistance: { cat: 'Behavior', type: 'number', min: 0, max: 500, step: 5 },
    SizingMode: { cat: 'Transform', type: 'enum', options: ['PixelsPerStud', 'FixedSize'] },
    PixelsPerStud: { cat: 'Transform', type: 'number', min: 1, max: 500, step: 5 },
    StudsOffset: { cat: 'Transform', type: 'vec3' },
    StudsOffsetWorldSpace: { cat: 'Transform', type: 'vec3' },
    PlayerToHideFrom: { cat: 'Behavior', type: 'readonly' },
    HoldDuration: { cat: 'Behavior', type: 'number', min: 0, max: 10, step: 0.1 },
    Health: { cat: 'Behavior', type: 'number', min: 0, max: 1000, step: 5 },
    MaxHealth: { cat: 'Behavior', type: 'number', min: 1, max: 1000, step: 10 },
    WalkSpeed: { cat: 'Behavior', type: 'number', min: 0, max: 200, step: 2 },
    JumpPower: { cat: 'Behavior', type: 'number', min: 0, max: 300, step: 5 },
    Sit: { cat: 'Behavior', type: 'bool' },

    Text: { cat: 'Text & UI', type: 'string' },
    RichText: { cat: 'Text & UI', type: 'bool' },
    TextSize: { cat: 'Text & UI', type: 'number', min: 8, max: 100, step: 1 },
    TextScaled: { cat: 'Text & UI', type: 'bool' },
    TextWrapped: { cat: 'Text & UI', type: 'bool' },
    TextXAlignment: { cat: 'Text & UI', type: 'enum', options: ['Left', 'Center', 'Right'] },
    TextYAlignment: { cat: 'Text & UI', type: 'enum', options: ['Top', 'Center', 'Bottom'] },
    TextStrokeTransparency: { cat: 'Text & UI', type: 'range', min: 0, max: 1, step: 0.05 },
    TextStrokeColor3: { cat: 'Text & UI', type: 'color' },
    AutoButtonColor: { cat: 'Behavior', type: 'bool' },
    PlaceholderText: { cat: 'Text & UI', type: 'string' },
    PlaceholderColor3: { cat: 'Text & UI', type: 'color' },
    Image: { cat: 'Text & UI', type: 'string' },
    HoverImage: { cat: 'Text & UI', type: 'string' },
    PressedImage: { cat: 'Text & UI', type: 'string' },
    ImageTransparency: { cat: 'Appearance', type: 'range', min: 0, max: 1, step: 0.05 },
    ImageColor3: { cat: 'Appearance', type: 'color' },
    ClearTextOnFocus: { cat: 'Behavior', type: 'bool' },
    MultiLine: { cat: 'Behavior', type: 'bool' },
    TextEditable: { cat: 'Behavior', type: 'bool' },
    ActionText: { cat: 'Text & UI', type: 'string' },
    ToolTip: { cat: 'Data', type: 'string' },
    TextureId: { cat: 'Appearance', type: 'string' },
    CanBeDropped: { cat: 'Behavior', type: 'bool' },
    RequiresHandle: { cat: 'Behavior', type: 'bool' },
    ManualActivationOnly: { cat: 'Behavior', type: 'bool' },
    ObjectText: { cat: 'Text & UI', type: 'string' },
    KeyboardKeyCode: { cat: 'Behavior', type: 'enum', options: ['E', 'F', 'R', 'Q', 'G', 'Space'] },
    MaxActivationDistance: { cat: 'Behavior', type: 'number', min: 1, max: 200, step: 1 },
    Exclusivity: { cat: 'Behavior', type: 'enum', options: ['OnePerButton', 'OneGlobally', 'AlwaysShow'] },
    CornerRadius: { cat: 'Text & UI', type: 'string' },
    ApplyStrokeMode: { cat: 'Appearance', type: 'enum', options: ['Contextual', 'Border'] },
    Thickness: { cat: 'Appearance', type: 'number', min: 0, max: 30, step: 1 },
    LineJoinMode: { cat: 'Appearance', type: 'enum', options: ['Round', 'Bevel', 'Miter'] },
    PaddingTop: { cat: 'Text & UI', type: 'string' },
    PaddingBottom: { cat: 'Text & UI', type: 'string' },
    PaddingLeft: { cat: 'Text & UI', type: 'string' },
    PaddingRight: { cat: 'Text & UI', type: 'string' },
    Padding: { cat: 'Text & UI', type: 'string' },
    CellPadding: { cat: 'Text & UI', type: 'string' },
    CellSize: { cat: 'Transform', type: 'string' },
    FillDirection: { cat: 'Text & UI', type: 'enum', options: ['Horizontal', 'Vertical'] },
    StartCorner: { cat: 'Text & UI', type: 'enum', options: ['TopLeft', 'TopRight', 'BottomLeft', 'BottomRight'] },
    HorizontalAlignment: { cat: 'Text & UI', type: 'enum', options: ['Left', 'Center', 'Right'] },
    VerticalAlignment: { cat: 'Text & UI', type: 'enum', options: ['Top', 'Center', 'Bottom'] },
    Wraps: { cat: 'Behavior', type: 'bool' },
    TweenTime: { cat: 'Behavior', type: 'number', min: 0, max: 5, step: 0.1 },
    Rotation: { cat: 'Text & UI', type: 'number', min: -360, max: 360, step: 5 },

    SoundId: { cat: 'Audio & Light', type: 'string' },
    Video: { cat: 'Audio & Light', type: 'string' },
    Playing: { cat: 'Audio & Light', type: 'bool' },
    IsLoaded: { cat: 'Audio & Light', type: 'readonly' },
    TimePosition: { cat: 'Audio & Light', type: 'number', min: 0, max: 300, step: 0.5 },
    TimeLength: { cat: 'Audio & Light', type: 'readonly' },
    Volume: { cat: 'Audio & Light', type: 'range', min: 0, max: 10, step: 0.1 },
    Looped: { cat: 'Audio & Light', type: 'bool' },
    IsPlaying: { cat: 'Audio & Light', type: 'readonly' },
    ClockTime: { cat: 'Audio & Light', type: 'range', min: 0, max: 24, step: 0.5 },
    Brightness: { cat: 'Audio & Light', type: 'range', min: 0, max: 10, step: 0.25 },
    Ambient: { cat: 'Audio & Light', type: 'color' },
    LightColor: { cat: 'Audio & Light', type: 'color' },
    LightDirection: { cat: 'Audio & Light', type: 'vec3' },
    CurrentCamera: { cat: 'Data', type: 'readonly' },
    FieldOfView: { cat: 'Transform', type: 'number', min: 1, max: 120, step: 1 },
    PlaybackSpeed: { cat: 'Audio & Light', type: 'number', min: 0.1, max: 5, step: 0.1 },
    FogStart: { cat: 'Audio & Light', type: 'number', min: 0, max: 100000, step: 10 },
    FogEnd: { cat: 'Audio & Light', type: 'number', min: 0, max: 100000, step: 50 },
    GlobalShadows: { cat: 'Audio & Light', type: 'bool' }
  };

  function rgbToHex(val) {
    const m = String(val || '').match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
    if (!m) return '#6366f1';
    return '#' + [m[1], m[2], m[3]].map(n => Math.max(0, Math.min(255, Number(n))).toString(16).padStart(2, '0')).join('');
  }

  function hexToRgb(hex) {
    const h = String(hex || '#ffffff').replace('#', '');
    if (h.length !== 6) return 'rgb(255,255,255)';
    return `rgb(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)})`;
  }

  function isVec3(v) {
    return v && typeof v === 'object' && 'X' in v && 'Y' in v && 'Z' in v;
  }

  function create(container, cfg) {
    const { getSelectedInfo, onPropertyChange, onRenameNode } = cfg;
    const collapsedCats = new Set();
    let filterText = '';

    container.innerHTML = `
      <div class="studio-pane-head">
        <span>🔧 Properties</span>
        <span id="prop-target" class="tree-cls-tag"></span>
      </div>
      <div class="exp-search-bar">
        <input type="text" id="prop-search" class="exp-search-input" placeholder="🔍 ابحث في Properties..." autocomplete="off" />
      </div>
      <div class="props-body" id="props-body"></div>
    `;

    const targetEl = container.querySelector('#prop-target');
    const searchEl = container.querySelector('#prop-search');
    const bodyEl = container.querySelector('#props-body');

    function buildControl(key, val, meta, editable, ctx) {
      const wrap = document.createElement('div'); wrap.className = 'prop-val-cell';
      const kind = meta.type === 'auto'
        ? (typeof val === 'boolean' ? 'bool' : typeof val === 'number' ? 'number' : isVec3(val) ? 'vec3' : 'string')
        : meta.type;

      if (!editable || kind === 'readonly') {
        const sp = document.createElement('span'); sp.className = 'prop-readonly';
        sp.textContent = isVec3(val) ? `${val.X}, ${val.Y}, ${val.Z}` : String(val ?? 'nil');
        wrap.appendChild(sp);
        return wrap;
      }

      if (kind === 'name') {
        const inp = document.createElement('input');
        inp.type = 'text'; inp.className = 'prop-input'; inp.value = String(val || '');
        inp.disabled = ctx.nodeIdx < 0;
        inp.onchange = () => {
          const ok = onRenameNode(ctx.nodeIdx, inp.value);
          if (!ok) inp.value = String(val || '');
        };
        wrap.appendChild(inp);
        return wrap;
      }

      if (kind === 'bool') {
        const lbl = document.createElement('label'); lbl.className = 'prop-check-wrap';
        const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = Boolean(val);
        const txt = document.createElement('span'); txt.textContent = cb.checked ? 'true' : 'false';
        cb.onchange = () => { txt.textContent = cb.checked ? 'true' : 'false'; onPropertyChange(ctx, key, cb.checked); };
        lbl.append(cb, txt); wrap.appendChild(lbl);
        return wrap;
      }

      if (kind === 'range') {
        const row = document.createElement('div'); row.className = 'prop-range-wrap';
        const rng = document.createElement('input');
        rng.type = 'range'; rng.className = 'prop-slider';
        rng.min = meta.min ?? 0; rng.max = meta.max ?? 1; rng.step = meta.step ?? 0.05;
        rng.value = Number(val ?? 0);
        const num = document.createElement('input');
        num.type = 'number'; num.className = 'prop-num-mini';
        num.min = rng.min; num.max = rng.max; num.step = rng.step;
        num.value = Number(val ?? 0);
        rng.oninput = () => { num.value = rng.value; onPropertyChange(ctx, key, Number(rng.value)); };
        num.onchange = () => {
          const clamped = Math.max(Number(rng.min), Math.min(Number(rng.max), Number(num.value) || 0));
          num.value = clamped; rng.value = clamped; onPropertyChange(ctx, key, clamped);
        };
        row.append(rng, num); wrap.appendChild(row);
        return wrap;
      }

      if (kind === 'number') {
        const inp = document.createElement('input');
        inp.type = 'number'; inp.className = 'prop-input';
        if (meta.step) inp.step = meta.step;
        inp.value = Number(val ?? 0);
        inp.onchange = () => onPropertyChange(ctx, key, Number(inp.value) || 0);
        wrap.appendChild(inp);
        return wrap;
      }

      if (kind === 'color') {
        const row = document.createElement('div'); row.className = 'prop-color-wrap';
        const pick = document.createElement('input');
        pick.type = 'color'; pick.className = 'prop-color-pick'; pick.value = rgbToHex(val);
        const txt = document.createElement('span'); txt.className = 'prop-color-code'; txt.textContent = String(val || 'rgb(255,255,255)');
        pick.oninput = () => {
          const rgb = hexToRgb(pick.value);
          txt.textContent = rgb;
          onPropertyChange(ctx, key, rgb);
        };
        row.append(pick, txt); wrap.appendChild(row);
        return wrap;
      }

      if (kind === 'brickcolor') {
        const colors = window.LuauQuest.Engine.RobloxAPI.BRICK_COLORS;
        const row = document.createElement('div'); row.className = 'prop-color-wrap';
        const dot = document.createElement('span'); dot.className = 'prop-swatch';
        dot.style.background = colors[val] || 'rgb(163,162,165)';
        const sel = document.createElement('select'); sel.className = 'prop-select';
        const names = Object.keys(colors);
        if (val && !names.includes(val)) names.unshift(val);
        names.forEach(n => {
          const opt = document.createElement('option'); opt.value = n; opt.textContent = n;
          if (n === val) opt.selected = true;
          sel.appendChild(opt);
        });
        sel.onchange = () => {
          dot.style.background = colors[sel.value] || 'rgb(163,162,165)';
          onPropertyChange(ctx, key, sel.value);
        };
        row.append(dot, sel); wrap.appendChild(row);
        return wrap;
      }

      if (kind === 'enum') {
        const sel = document.createElement('select'); sel.className = 'prop-select';
        (meta.options || []).forEach(optVal => {
          const o = document.createElement('option'); o.value = optVal; o.textContent = optVal;
          if (optVal === val) o.selected = true;
          sel.appendChild(o);
        });
        sel.onchange = () => onPropertyChange(ctx, key, sel.value);
        wrap.appendChild(sel);
        return wrap;
      }

      if (kind === 'vec3') {
        const row = document.createElement('div'); row.className = 'prop-vec3-wrap';
        ['X', 'Y', 'Z'].forEach(axis => {
          const inp = document.createElement('input');
          inp.type = 'number'; inp.className = 'prop-vec-in'; inp.title = axis; inp.step = '0.5';
          inp.value = Number(val[axis] ?? 0);
          inp.onchange = () => {
            const nextVec = { X: Number(val.X) || 0, Y: Number(val.Y) || 0, Z: Number(val.Z) || 0 };
            nextVec[axis] = Number(inp.value) || 0;
            val = nextVec;
            onPropertyChange(ctx, key, nextVec);
          };
          row.appendChild(inp);
        });
        wrap.appendChild(row);
        return wrap;
      }

      const inp = document.createElement('input');
      inp.type = 'text'; inp.className = 'prop-input'; inp.value = String(val ?? '');
      inp.onchange = () => onPropertyChange(ctx, key, inp.value);
      wrap.appendChild(inp);
      return wrap;
    }

    function render() {
      const ctx = getSelectedInfo();
      targetEl.textContent = ctx.title || '';
      bodyEl.innerHTML = '';

      const q = filterText.trim().toLowerCase();
      const grouped = {};
      CATEGORY_ORDER.forEach(c => { grouped[c] = []; });

      Object.entries(ctx.props).forEach(([key, val]) => {
        if (key === 'Source' || key === 'Disabled') return;
        const meta = PROP_META[key] || { cat: 'Other', type: 'auto' };
        if (q && !key.toLowerCase().includes(q) && !meta.cat.toLowerCase().includes(q)) return;
        (grouped[meta.cat] || grouped.Other).push({ key, val, meta });
      });

      let renderedAny = false;
      CATEGORY_ORDER.forEach(cat => {
        const items = grouped[cat];
        if (!items.length) return;
        renderedAny = true;

        const isClosed = !q && collapsedCats.has(cat);
        const sec = document.createElement('div'); sec.className = 'prop-group';
        const head = document.createElement('button'); head.type = 'button'; head.className = 'prop-group-head';
        head.innerHTML = `<span>${isClosed ? '▸' : '▾'} ${escapeHtml(cat)}</span><span class="prop-count">${items.length}</span>`;
        head.onclick = () => {
          if (collapsedCats.has(cat)) collapsedCats.delete(cat); else collapsedCats.add(cat);
          render();
        };
        sec.appendChild(head);

        if (!isClosed) {
          const list = document.createElement('div'); list.className = 'prop-rows';
          items.forEach(({ key, val, meta }) => {
            const row = document.createElement('div'); row.className = 'prop-row';
            const kEl = document.createElement('div'); kEl.className = 'prop-key'; kEl.title = key; kEl.textContent = key;
            const vEl = buildControl(key, val, meta, ctx.editable, ctx);
            row.append(kEl, vEl);
            list.appendChild(row);
          });
          sec.appendChild(list);
        }
        bodyEl.appendChild(sec);
      });

      if (!renderedAny) {
        bodyEl.innerHTML = '<div class="muted" style="padding:10px;text-align:center">لا توجد خصائص مطابقة.</div>';
      }
    }

    searchEl.addEventListener('input', () => { filterText = searchEl.value; render(); });
    return { render };
  }

  return { create };
})();
