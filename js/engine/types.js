'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Engine = window.LuauQuest.Engine || {};

/* ==================== 3B. ENGINE: ROBLOX DATA TYPES (v5.0) ==================== */
window.LuauQuest.Engine.Types = (function () {
  const { createSafeMap } = window.LuauQuest.Security;

  const multi = (...values) => ({ _multi: true, values });
  const unwrapFirst = (v) => (v && v._multi ? (v.values[0] ?? null) : v);

  // ---------- Vector3 ----------
  function makeVector3(x = 0, y = 0, z = 0) {
    const X = Number(x) || 0, Y = Number(y) || 0, Z = Number(z) || 0;
    const mag = Math.hypot(X, Y, Z);
    const v = {
      _luauType: 'Vector3', X, Y, Z, Magnitude: mag,
      get Unit() { return mag > 0 ? makeVector3(X / mag, Y / mag, Z / mag) : makeVector3(0, 0, 0); },
      Dot: (self, o) => X * o.X + Y * o.Y + Z * o.Z,
      Cross: (self, o) => makeVector3(Y * o.Z - Z * o.Y, Z * o.X - X * o.Z, X * o.Y - Y * o.X),
      Lerp: (self, goal, a) => makeVector3(X + (goal.X - X) * a, Y + (goal.Y - Y) * a, Z + (goal.Z - Z) * a),
      FuzzyEq: (self, o, eps = 1e-5) => Math.abs(X - o.X) <= eps && Math.abs(Y - o.Y) <= eps && Math.abs(Z - o.Z) <= eps,
      toString: () => `${Number(X.toFixed(4))}, ${Number(Y.toFixed(4))}, ${Number(Z.toFixed(4))}`
    };
    return v;
  }
  const Vector3 = Object.assign(createSafeMap(), {
    new: makeVector3,
    zero: makeVector3(0, 0, 0),
    one: makeVector3(1, 1, 1),
    xAxis: makeVector3(1, 0, 0),
    yAxis: makeVector3(0, 1, 0),
    zAxis: makeVector3(0, 0, 1)
  });

  // ---------- CFrame (position + 3x3 rotation matrix) ----------
  function makeCFrame(x = 0, y = 0, z = 0, r) {
    const m = r || [1, 0, 0, 0, 1, 0, 0, 0, 1];
    const px = Number(x) || 0, py = Number(y) || 0, pz = Number(z) || 0;
    const cf = {
      _luauType: 'CFrame', _m: m, X: px, Y: py, Z: pz,
      Position: makeVector3(px, py, pz),
      RightVector: makeVector3(m[0], m[3], m[6]),
      UpVector: makeVector3(m[1], m[4], m[7]),
      LookVector: makeVector3(-m[2], -m[5], -m[8]),
      get Rotation() { return makeCFrame(0, 0, 0, m.slice()); },
      GetComponents: () => multi(px, py, pz, ...m),
      PointToWorldSpace: (self, v) => makeVector3(
        px + m[0] * v.X + m[1] * v.Y + m[2] * v.Z,
        py + m[3] * v.X + m[4] * v.Y + m[5] * v.Z,
        pz + m[6] * v.X + m[7] * v.Y + m[8] * v.Z
      ),
      ToWorldSpace: (self, o) => mulCFrame(cf, o),
      Inverse: () => {
        const inv = [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
        const ix = -(inv[0] * px + inv[1] * py + inv[2] * pz);
        const iy = -(inv[3] * px + inv[4] * py + inv[5] * pz);
        const iz = -(inv[6] * px + inv[7] * py + inv[8] * pz);
        return makeCFrame(ix, iy, iz, inv);
      },
      ToObjectSpace: (self, o) => mulCFrame(cf.Inverse(), o),
      Lerp: (self, goal, a) => {
        const p = cf.Position.Lerp(cf.Position, goal.Position, a);
        const nm = m.map((v, i) => v + (goal._m[i] - v) * a);
        return makeCFrame(p.X, p.Y, p.Z, nm);
      },
      toString: () => `${Number(px.toFixed(3))}, ${Number(py.toFixed(3))}, ${Number(pz.toFixed(3))}`
    };
    return cf;
  }

  function mulCFrame(a, b) {
    const A = a._m, B = b._m;
    const nm = [
      A[0]*B[0]+A[1]*B[3]+A[2]*B[6], A[0]*B[1]+A[1]*B[4]+A[2]*B[7], A[0]*B[2]+A[1]*B[5]+A[2]*B[8],
      A[3]*B[0]+A[4]*B[3]+A[5]*B[6], A[3]*B[1]+A[4]*B[4]+A[5]*B[7], A[3]*B[2]+A[4]*B[5]+A[5]*B[8],
      A[6]*B[0]+A[7]*B[3]+A[8]*B[6], A[6]*B[1]+A[7]*B[4]+A[8]*B[7], A[6]*B[2]+A[7]*B[5]+A[8]*B[8]
    ];
    const np = a.PointToWorldSpace(a, b.Position);
    return makeCFrame(np.X, np.Y, np.Z, nm);
  }

  function cframeAngles(rx = 0, ry = 0, rz = 0) {
    const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry), cz = Math.cos(rz), sz = Math.sin(rz);
    return makeCFrame(0, 0, 0, [
      cy * cz, -cy * sz, sy,
      sx * sy * cz + cx * sz, -sx * sy * sz + cx * cz, -sx * cy,
      -cx * sy * cz + sx * sz, cx * sy * sz + sx * cz, cx * cy
    ]);
  }

  function cframeLookAt(pos, target) {
    const p = pos && pos._luauType === 'Vector3' ? pos : makeVector3(0, 0, 0);
    const t = target && target._luauType === 'Vector3' ? target : makeVector3(0, 0, -1);
    const f = makeVector3(t.X - p.X, t.Y - p.Y, t.Z - p.Z).Unit;
    const up = Math.abs(f.Y) > 0.999 ? makeVector3(0, 0, 1) : makeVector3(0, 1, 0);
    const r = f.Cross(f, up).Unit;
    const u = r.Cross(r, f).Unit;
    return makeCFrame(p.X, p.Y, p.Z, [r.X, u.X, -f.X, r.Y, u.Y, -f.Y, r.Z, u.Z, -f.Z]);
  }

  const CFrame = Object.assign(createSafeMap(), {
    identity: makeCFrame(0, 0, 0),
    new: (a, b, c) => {
      if (a && a._luauType === 'Vector3') {
        if (b && b._luauType === 'Vector3') return cframeLookAt(a, b);
        return makeCFrame(a.X, a.Y, a.Z);
      }
      return makeCFrame(a || 0, b || 0, c || 0);
    },
    Angles: cframeAngles,
    fromEulerAnglesXYZ: cframeAngles,
    lookAt: cframeLookAt
  });

  // ---------- UDim & UDim2 ----------
  function makeUDim(scale = 0, offset = 0) {
    const Scale = Number(scale) || 0, Offset = Math.round(Number(offset) || 0);
    return { _luauType: 'UDim', Scale, Offset, toString: () => `${Scale}, ${Offset}` };
  }
  const UDim = Object.assign(createSafeMap(), { new: makeUDim });

  function makeUDim2(xs = 0, xo = 0, ys = 0, yo = 0) {
    const X = xs && xs._luauType === 'UDim' ? xs : makeUDim(xs, xo);
    const Y = xs && xs._luauType === 'UDim' ? (xo && xo._luauType === 'UDim' ? xo : makeUDim(0, 0)) : makeUDim(ys, yo);
    return {
      _luauType: 'UDim2', X, Y,
      Lerp: (self, g, a) => makeUDim2(
        X.Scale + (g.X.Scale - X.Scale) * a, X.Offset + (g.X.Offset - X.Offset) * a,
        Y.Scale + (g.Y.Scale - Y.Scale) * a, Y.Offset + (g.Y.Offset - Y.Offset) * a
      ),
      toString: () => `{${X.Scale},${X.Offset}},{${Y.Scale},${Y.Offset}}`
    };
  }
  const UDim2 = Object.assign(createSafeMap(), {
    new: makeUDim2,
    fromScale: (xs = 0, ys = 0) => makeUDim2(xs, 0, ys, 0),
    fromOffset: (xo = 0, yo = 0) => makeUDim2(0, xo, 0, yo)
  });

  // ---------- Color3 & BrickColor ----------
  function makeColor3(r = 0, g = 0, b = 0) {
    const R = Math.max(0, Math.min(1, Number(r) || 0));
    const G = Math.max(0, Math.min(1, Number(g) || 0));
    const B = Math.max(0, Math.min(1, Number(b) || 0));
    const r255 = Math.round(R * 255), g255 = Math.round(G * 255), b255 = Math.round(B * 255);
    return {
      _luauType: 'Color3', R, G, B,
      Lerp: (self, goal, a) => makeColor3(R + (goal.R - R) * a, G + (goal.G - G) * a, B + (goal.B - B) * a),
      ToHex: () => [r255, g255, b255].map(n => n.toString(16).padStart(2, '0')).join(''),
      ToHSV: () => {
        const mx = Math.max(R, G, B), mn = Math.min(R, G, B), d = mx - mn;
        let h = 0;
        if (d > 0) h = (mx === R ? ((G - B) / d + (G < B ? 6 : 0)) : mx === G ? ((B - R) / d + 2) : ((R - G) / d + 4)) / 6;
        return multi(h, mx === 0 ? 0 : d / mx, mx);
      },
      toString: () => `rgb(${r255},${g255},${b255})`
    };
  }
  const Color3 = Object.assign(createSafeMap(), {
    new: makeColor3,
    fromRGB: (r = 0, g = 0, b = 0) => makeColor3(r / 255, g / 255, b / 255),
    fromHex: (hex) => {
      const h = String(hex || '000000').replace(/^#/, '');
      if (h.length !== 6) return makeColor3(0, 0, 0);
      return makeColor3(parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255);
    },
    fromHSV: (h = 0, s = 0, v = 0) => {
      const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
      const rgb = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][((i % 6) + 6) % 6];
      return makeColor3(rgb[0], rgb[1], rgb[2]);
    }
  });

  function makeBrickColor(name) {
    const map = (window.LuauQuest.Engine.RobloxAPI && window.LuauQuest.Engine.RobloxAPI.BRICK_COLORS) || {};
    const nm = String(name || 'Medium stone grey');
    const rgbStr = map[nm] || 'rgb(163,162,165)';
    const m = rgbStr.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    const col = m ? Color3.fromRGB(Number(m[1]), Number(m[2]), Number(m[3])) : Color3.fromRGB(163, 162, 165);
    return { _luauType: 'BrickColor', Name: nm, Color: col, toString: () => nm };
  }
  const BrickColor = Object.assign(createSafeMap(), {
    new: makeBrickColor,
    Random: () => {
      const keys = Object.keys((window.LuauQuest.Engine.RobloxAPI && window.LuauQuest.Engine.RobloxAPI.BRICK_COLORS) || { 'Bright blue': 1 });
      return makeBrickColor(keys[Math.floor(Math.random() * keys.length)]);
    },
    Red: () => makeBrickColor('Bright red'),
    Blue: () => makeBrickColor('Bright blue'),
    Green: () => makeBrickColor('Bright green'),
    Yellow: () => makeBrickColor('Bright yellow'),
    White: () => makeBrickColor('Institutional white'),
    Black: () => makeBrickColor('Black')
  });

  // ---------- Random ----------
  function makeRandom(seed) {
    let state = (seed === undefined || seed === null ? Math.floor(Math.random() * 2147483647) : (Number(seed) | 0)) >>> 0;
    const nextFloat = () => {
      state = (state + 0x6D2B79F5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return {
      _luauType: 'Random',
      NextNumber: (self, min = 0, max = 1) => min + nextFloat() * (max - min),
      NextInteger: (self, min, max) => Math.floor(nextFloat() * (Math.floor(max) - Math.ceil(min) + 1)) + Math.ceil(min),
      Clone: () => makeRandom(state)
    };
  }
  const Random = Object.assign(createSafeMap(), { new: makeRandom });

  // ---------- Enum ----------
  function buildEnumGroup(groupName, names) {
    const grp = createSafeMap();
    names.forEach((n, idx) => {
      grp[n] = { _luauType: 'EnumItem', Name: n, Value: idx, EnumType: groupName, toString: () => `Enum.${groupName}.${n}` };
    });
    grp.GetEnumItems = () => { const a = createSafeMap(); names.forEach((n, i) => { a[i + 1] = grp[n]; }); return a; };
    return grp;
  }

  const Enum = Object.assign(createSafeMap(), {
    KeyCode: buildEnumGroup('KeyCode', [
      'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
      'Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine',
      'Space','Return','Escape','Tab','Backspace','LeftShift','RightShift','LeftControl','RightControl',
      'Up','Down','Left','Right'
    ]),
    Material: buildEnumGroup('Material', [
      'Plastic','SmoothPlastic','Neon','Wood','WoodPlanks','Metal','Glass','Concrete','Granite','ForceField','Ice','Grass','Sand','Fabric','Brick'
    ]),
    EasingStyle: buildEnumGroup('EasingStyle', ['Linear','Sine','Quad','Cubic','Quart','Quint','Exponential','Circular','Back','Bounce','Elastic']),
    EasingDirection: buildEnumGroup('EasingDirection', ['In','Out','InOut']),
    UserInputType: buildEnumGroup('UserInputType', ['Keyboard','MouseButton1','MouseButton2','MouseButton3','MouseMovement','Touch','Gamepad1']),
    Font: buildEnumGroup('Font', ['SourceSans','SourceSansBold','Gotham','GothamBold','FredokaOne','Code','RobotoMono']),
    SortOrder: buildEnumGroup('SortOrder', ['LayoutOrder','Name']),
    FillDirection: buildEnumGroup('FillDirection', ['Horizontal','Vertical']),
    HorizontalAlignment: buildEnumGroup('HorizontalAlignment', ['Center','Left','Right']),
    VerticalAlignment: buildEnumGroup('VerticalAlignment', ['Center','Top','Bottom']),
    HumanoidStateType: buildEnumGroup('HumanoidStateType', ['Running','Jumping','Freefall','Landed','Seated','Dead']),
    RaycastFilterType: buildEnumGroup('RaycastFilterType', ['Exclude','Include']),
    PlaybackState: buildEnumGroup('PlaybackState', ['Begin','Delayed','Playing','Paused','Completed','Cancelled']),
    UserInputState: buildEnumGroup('UserInputState', ['Begin','Change','End','Cancel','None']),
    ContextActionResult: buildEnumGroup('ContextActionResult', ['Sink','Pass']),
    AutomaticSize: buildEnumGroup('AutomaticSize', ['None','X','Y','XY']),
    NormalId: buildEnumGroup('NormalId', ['Front','Back','Top','Bottom','Left','Right']),
    SurfaceGuiSizingMode: buildEnumGroup('SurfaceGuiSizingMode', ['PixelsPerStud','FixedSize']),
    ProximityPromptExclusivity: buildEnumGroup('ProximityPromptExclusivity', ['OnePerButton','OneGlobally','AlwaysShow']),
    ApplyStrokeMode: buildEnumGroup('ApplyStrokeMode', ['Contextual','Border']),
    LineJoinMode: buildEnumGroup('LineJoinMode', ['Round','Bevel','Miter'])
  });


  // ---------- TweenInfo & RaycastParams ----------
  function makeTweenInfo(time = 1, easingStyle, easingDirection, repeatCount = 0, reverses = false, delayTime = 0) {
    return {
      _luauType: 'TweenInfo',
      Time: Number(time) || 1,
      EasingStyle: easingStyle || Enum.EasingStyle.Quad,
      EasingDirection: easingDirection || Enum.EasingDirection.Out,
      RepeatCount: Number(repeatCount) || 0,
      Reverses: Boolean(reverses),
      DelayTime: Number(delayTime) || 0,
      toString: () => `TweenInfo(${Number(time) || 1}s)`
    };
  }
  const TweenInfo = Object.assign(createSafeMap(), { new: makeTweenInfo });

  function makeRaycastParams() {
    const rp = {
      _luauType: 'RaycastParams',
      FilterType: Enum.RaycastFilterType.Exclude,
      FilterDescendantsInstances: createSafeMap(),
      IgnoreWater: false,
      CollisionGroup: 'Default',
      AddToFilter: (self, inst) => {
        const list = rp.FilterDescendantsInstances;
        let len = 0; while (list[len + 1] !== undefined) len++;
        if (inst && typeof inst === 'object' && !inst._isInstance) {
          Object.keys(inst).forEach(k => { list[++len] = inst[k]; });
        } else if (inst) {
          list[++len] = inst;
        }
      },
      toString: () => 'RaycastParams'
    };
    return rp;
  }
  const RaycastParams = Object.assign(createSafeMap(), { new: makeRaycastParams });

  // ---------- Operator Overloading for Roblox Types ----------
  function applyTypeBinary(op, l, r) {
    const lt = l && l._luauType, rt = r && r._luauType;
    if (lt === 'Vector3' && rt === 'Vector3') {
      if (op === '+') return makeVector3(l.X + r.X, l.Y + r.Y, l.Z + r.Z);
      if (op === '-') return makeVector3(l.X - r.X, l.Y - r.Y, l.Z - r.Z);
      if (op === '*') return makeVector3(l.X * r.X, l.Y * r.Y, l.Z * r.Z);
      if (op === '/') return makeVector3(l.X / r.X, l.Y / r.Y, l.Z / r.Z);
      if (op === '==') return l.X === r.X && l.Y === r.Y && l.Z === r.Z;
      if (op === '~=') return !(l.X === r.X && l.Y === r.Y && l.Z === r.Z);
    }
    if (lt === 'Vector3' && typeof r === 'number') {
      if (op === '*') return makeVector3(l.X * r, l.Y * r, l.Z * r);
      if (op === '/') return makeVector3(l.X / r, l.Y / r, l.Z / r);
    }
    if (typeof l === 'number' && rt === 'Vector3' && op === '*') {
      return makeVector3(l * r.X, l * r.Y, l * r.Z);
    }
    if (lt === 'CFrame') {
      if (op === '*' && rt === 'CFrame') return mulCFrame(l, r);
      if (op === '*' && rt === 'Vector3') return l.PointToWorldSpace(l, r);
      if (op === '+' && rt === 'Vector3') return makeCFrame(l.X + r.X, l.Y + r.Y, l.Z + r.Z, l._m.slice());
      if (op === '-' && rt === 'Vector3') return makeCFrame(l.X - r.X, l.Y - r.Y, l.Z - r.Z, l._m.slice());
      if (op === '==' && rt === 'CFrame') return l.X === r.X && l.Y === r.Y && l.Z === r.Z;
    }
    if (lt === 'UDim2' && rt === 'UDim2') {
      if (op === '+') return makeUDim2(l.X.Scale + r.X.Scale, l.X.Offset + r.X.Offset, l.Y.Scale + r.Y.Scale, l.Y.Offset + r.Y.Offset);
      if (op === '-') return makeUDim2(l.X.Scale - r.X.Scale, l.X.Offset - r.X.Offset, l.Y.Scale - r.Y.Scale, l.Y.Offset - r.Y.Offset);
      if (op === '==') return l.toString() === r.toString();
    }
    if (lt === 'UDim' && rt === 'UDim') {
      if (op === '+') return makeUDim(l.Scale + r.Scale, l.Offset + r.Offset);
      if (op === '-') return makeUDim(l.Scale - r.Scale, l.Offset - r.Offset);
      if (op === '==') return l.Scale === r.Scale && l.Offset === r.Offset;
    }
    if ((lt === 'Color3' && rt === 'Color3') && (op === '==' || op === '~=')) {
      const eq = Math.abs(l.R - r.R) < 1e-4 && Math.abs(l.G - r.G) < 1e-4 && Math.abs(l.B - r.B) < 1e-4;
      return op === '==' ? eq : !eq;
    }
    if (lt === 'BrickColor' && rt === 'BrickColor' && (op === '==' || op === '~=')) {
      return op === '==' ? l.Name === r.Name : l.Name !== r.Name;
    }
    if (lt === 'EnumItem' && rt === 'EnumItem' && (op === '==' || op === '~=')) {
      const eq = l.EnumType === r.EnumType && l.Name === r.Name;
      return op === '==' ? eq : !eq;
    }
    return undefined;
  }

  function applyTypeUnary(op, v) {
    if (op === '-' && v && v._luauType === 'Vector3') return makeVector3(-v.X, -v.Y, -v.Z);
    return undefined;
  }

  function typeofValue(v) {
    if (v === null || v === undefined) return 'nil';
    if (typeof v === 'object') {
      if (v._isInstance) return 'Instance';
      if (v._luauType) return v._luauType;
      if (v._isCoroutine) return 'thread';
      return 'table';
    }
    return typeof v;
  }

  function formatValue(v) {
    if (v === null || v === undefined) return 'nil';
    if (typeof v === 'object') {
      if (v._isInstance) return v.Name;
      if (typeof v.toString === 'function' && v._luauType) return v.toString();
      if (v._isCoroutine) return 'thread';
      return 'table';
    }
    return String(v);
  }

  return {
    Vector3, CFrame, UDim, UDim2, Color3, BrickColor, Random, Enum, TweenInfo, RaycastParams,
    multi, unwrapFirst, applyTypeBinary, applyTypeUnary, typeofValue, formatValue
  };
})();
