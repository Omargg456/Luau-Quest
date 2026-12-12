'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Engine = window.LuauQuest.Engine || {};

/* ==================== 4A. ENGINE: ROBLOX INSTANCES (v5.0) ==================== */
window.LuauQuest.Engine.Instances = (function () {
  const { assertSafeKey, createSafeMap } = window.LuauQuest.Security;

  const BRICK_COLORS = {
    'Medium stone grey': 'rgb(163,162,165)',
    'Institutional white': 'rgb(248,248,248)',
    'White': 'rgb(242,243,243)',
    'Black': 'rgb(27,42,53)',
    'Bright red': 'rgb(196,40,28)',
    'Really red': 'rgb(255,0,0)',
    'Bright blue': 'rgb(13,105,172)',
    'Really blue': 'rgb(0,0,255)',
    'Cyan': 'rgb(4,175,236)',
    'Bright green': 'rgb(75,151,75)',
    'Lime green': 'rgb(0,255,0)',
    'Bright yellow': 'rgb(245,205,48)',
    'New Yeller': 'rgb(255,255,0)',
    'Neon orange': 'rgb(213,115,61)',
    'Bright orange': 'rgb(218,133,65)',
    'Royal purple': 'rgb(98,37,209)',
    'Hot pink': 'rgb(255,0,191)',
    'Gold': 'rgb(239,184,56)',
    'Dark stone grey': 'rgb(99,95,98)'
  };

  function getDefaultProps(className) {
    switch (className) {
      case 'Part':
        return {
          BrickColor: 'Medium stone grey', Color: 'rgb(163,162,165)', Material: 'Plastic',
          Transparency: 0, CastShadow: true, Anchored: true, CanCollide: true,
          Size: { X: 4, Y: 1, Z: 2 }, Position: { X: 0, Y: 0, Z: 0 }
        };
      case 'SpawnLocation':
        return {
          BrickColor: 'Medium stone grey', Color: 'rgb(163,162,165)', Material: 'Plastic',
          Transparency: 0, CastShadow: true, Anchored: true, CanCollide: true,
          Size: { X: 6, Y: 1, Z: 6 }, Position: { X: 0, Y: 0, Z: 0 }
        };
      case 'Humanoid':
        return { Health: 100, MaxHealth: 100, WalkSpeed: 16, JumpPower: 50, JumpHeight: 7.2, Sit: false };
      case 'Script':
      case 'LocalScript':
        return { Enabled: true };
      case 'ScreenGui':
        return { Enabled: true, ResetOnSpawn: true };
      case 'Frame':
      case 'ScrollingFrame':
        return {
          Visible: true, BackgroundColor3: 'rgb(255,255,255)', BackgroundTransparency: 0,
          Size: '{0,200},{0,120}', Position: '{0,20},{0,20}'
        };
      case 'TextButton':
        return {
          Text: 'Button', Visible: true, TextColor3: 'rgb(255,255,255)',
          BackgroundColor3: 'rgb(99,102,241)', BackgroundTransparency: 0,
          Size: '{0,160},{0,44}', Position: '{0,20},{0,20}'
        };
      case 'TextLabel':
        return {
          Text: 'Label', Visible: true, TextColor3: 'rgb(238,242,255)',
          BackgroundColor3: 'rgb(19,27,46)', BackgroundTransparency: 0,
          Size: '{0,180},{0,40}', Position: '{0,20},{0,20}'
        };
      case 'TextBox':
        return {
          Text: '', PlaceholderText: 'Type here...', Visible: true,
          TextColor3: 'rgb(238,242,255)', BackgroundColor3: 'rgb(15,23,42)', BackgroundTransparency: 0,
          Size: '{0,180},{0,40}', Position: '{0,20},{0,20}'
        };
      case 'UICorner': return { CornerRadius: '0,8' };
      case 'UIListLayout':
      case 'UIGridLayout': return { Padding: '0,6' };
      case 'UIGradient': return { Rotation: 0 };
      case 'ProximityPrompt': return { ActionText: 'Interact', HoldDuration: 0, Enabled: true };
      case 'IntValue':
      case 'NumberValue': return { Value: 0 };
      case 'StringValue': return { Value: '' };
      case 'BoolValue': return { Value: false };
      case 'Sound': return { SoundId: '', Volume: 0.5, PlaybackSpeed: 1, Looped: false };
      case 'Team': return { TeamColor: 'Bright blue', AutoAssignable: true };
      case 'Lighting': return { ClockTime: 14, Brightness: 2, Ambient: 'rgb(138,138,138)', FogStart: 0, FogEnd: 100000, GlobalShadows: true };
      default: return {};
    }
  }

  function createSignal(name, logger) {
    const listeners = [];
    return {
      _isSignal: true, _name: name,
      Connect: function (fn) {
        if (typeof fn !== 'function') throw new Error(`:${name}:Connect() يتطلب دالة (function).`);
        const entry = { fn, active: true }; listeners.push(entry);
        const conn = { _isSignal: true, Connected: true, Disconnect: function () { entry.active = false; conn.Connected = false; } }; return conn;
      },
      Once: function (fn) {
        if (typeof fn !== 'function') throw new Error(`:${name}:Once() يتطلب دالة (function).`);
        const entry = { fn, active: true, once: true }; listeners.push(entry);
        const conn = { _isSignal: true, Connected: true, Disconnect: function () { entry.active = false; conn.Connected = false; } }; return conn;
      },
      _fire: function (...args) {
        listeners.slice().forEach(l => {
          if (!l.active) return;
          if (l.once) l.active = false;
          try { l.fn(...args); } catch (err) { if (logger) logger('error', 'Event', err.message); }
        });
      },
      _listenerCount: () => listeners.filter(l => l.active).length
    };
  }

  function isClassMatch(clsName, target) {
    if (clsName === target || target === 'Instance') return true;
    if (target === 'BasePart' && (clsName === 'Part' || clsName === 'SpawnLocation')) return true;
    if (target === 'LuaSourceContainer' && ['Script', 'LocalScript', 'ModuleScript'].includes(clsName)) return true;
    if (target === 'GuiObject' && ['Frame', 'ScrollingFrame', 'TextButton', 'TextLabel', 'TextBox'].includes(clsName)) return true;
    if (target === 'GuiButton' && clsName === 'TextButton') return true;
    if (target === 'ValueBase' && ['IntValue', 'NumberValue', 'StringValue', 'BoolValue'].includes(clsName)) return true;
    return false;
  }

  function setParent(inst, newParent) {
    const oldParent = inst.Parent;
    if (oldParent === newParent) return;
    if (oldParent && oldParent._children) {
      const idx = oldParent._children.indexOf(inst);
      if (idx >= 0) oldParent._children.splice(idx, 1);
    }
    Object.defineProperty(inst, 'Parent', { value: newParent || null, writable: true, configurable: true });
    if (newParent && newParent._children && !newParent._children.includes(inst)) {
      newParent._children.push(inst);
    }
    if (oldParent && oldParent.ChildRemoved) oldParent.ChildRemoved._fire(inst);
    if (newParent && newParent.ChildAdded) newParent.ChildAdded._fire(inst);
  }

  function extractProps(inst) {
    const out = {}, skip = new Set(['_isInstance', '_children', '_attrs', '_remoteLog', 'Parent', 'ClassName', 'Name', 'Disabled', 'Character']);
    Object.keys(inst).forEach(k => {
      if (skip.has(k) || k.startsWith('_')) return;
      const v = inst[k]; if (typeof v !== 'function' && !(v && v._isSignal) && !(v && v._isInstance)) out[k] = v;
    });
    return out;
  }

  function createInstance(className, name, props, logger) {
    const children = [], attrs = createSafeMap();
    const changedSignal = createSignal('Changed', logger);
    const childAdded = createSignal('ChildAdded', logger);
    const childRemoved = createSignal('ChildRemoved', logger);
    const destroying = createSignal('Destroying', logger);
    const propSignals = createSafeMap();

    const base = {
      _isInstance: true, _children: children, _attrs: attrs,
      ClassName: className, Name: name || className, Parent: null,
      Changed: changedSignal, ChildAdded: childAdded, ChildRemoved: childRemoved, Destroying: destroying,
      GetPropertyChangedSignal: (prop) => {
        assertSafeKey(prop);
        if (!propSignals[prop]) propSignals[prop] = createSignal(prop + 'Changed', logger);
        return propSignals[prop];
      },
      FindFirstChild: function (childName, recursive) {
        for (const c of children) {
          if (c.Name === childName) return c;
          if (recursive) { const d = c.FindFirstChild(childName, true); if (d) return d; }
        }
        return null;
      },
      FindFirstChildOfClass: function (cls) {
        for (const c of children) if (c.ClassName === cls) return c;
        return null;
      },
      FindFirstChildWhichIsA: function (cls, recursive) {
        for (const c of children) {
          if (c.IsA(cls)) return c;
          if (recursive) { const d = c.FindFirstChildWhichIsA(cls, true); if (d) return d; }
        }
        return null;
      },
      WaitForChild: function (childName) {
        const found = this.FindFirstChild(childName);
        if (!found && logger) logger('warn', 'Event', `WaitForChild("${childName}") لم يجد الكائن داخل ${this.Name}`);
        return found;
      },
      FindFirstAncestor: function (ancName) {
        let p = this.Parent;
        while (p) { if (p.Name === ancName) return p; p = p.Parent; }
        return null;
      },
      FindFirstAncestorOfClass: function (cls) {
        let p = this.Parent;
        while (p) { if (p.ClassName === cls) return p; p = p.Parent; }
        return null;
      },
      FindFirstAncestorWhichIsA: function (cls) {
        let p = this.Parent;
        while (p) { if (p.IsA(cls)) return p; p = p.Parent; }
        return null;
      },
      IsDescendantOf: function (anc) {
        let p = this.Parent;
        while (p) { if (p === anc) return true; p = p.Parent; }
        return false;
      },
      GetFullName: function () {
        const parts = []; let cur = this;
        while (cur && cur.ClassName !== 'DataModel') { parts.unshift(cur.Name); cur = cur.Parent; }
        return parts.join('.');
      },
      GetChildren: function () { const a = createSafeMap(); children.forEach((c, i) => { a[i + 1] = c; }); return a; },
      GetDescendants: function () {
        const list = []; const walk = (arr) => arr.forEach(c => { list.push(c); walk(c._children); }); walk(children);
        const a = createSafeMap(); list.forEach((c, i) => { a[i + 1] = c; }); return a;
      },
      IsA: function (cls) { return isClassMatch(this.ClassName, cls); },
      SetAttribute: function (k, v) { assertSafeKey(k); attrs[k] = v; },
      GetAttribute: function (k) { assertSafeKey(k); return attrs[k] !== undefined ? attrs[k] : null; },
      GetAttributes: function () { return Object.assign(createSafeMap(), attrs); },
      Clone: function () {
        const copy = createInstance(this.ClassName, this.Name, extractProps(this), logger);
        children.forEach(c => { const cc = c.Clone(); setParent(cc, copy); }); return copy;
      },
      Destroy: function () {
        destroying._fire();
        setParent(this, null);
        children.slice().forEach(c => c.Destroy());
        children.length = 0;
      }
    };

    Object.assign(base, getDefaultProps(className));

    if (className === 'Part' || className === 'SpawnLocation') {
      base.Touched = createSignal('Touched', logger);
      base.TouchEnded = createSignal('TouchEnded', logger);
      const T = window.LuauQuest.Engine.Types;
      if (T) {
        base.Size = T.Vector3.new(base.Size.X, base.Size.Y, base.Size.Z);
        base.Position = T.Vector3.new(base.Position.X, base.Position.Y, base.Position.Z);
        base.CFrame = T.CFrame.new(base.Position.X, base.Position.Y, base.Position.Z);
      }
    } else if (className === 'Humanoid') {
      base.Died = createSignal('Died', logger);
      base.HealthChanged = createSignal('HealthChanged', logger);
      base.Running = createSignal('Running', logger);
      base.TakeDamage = function (amt) {
        const dmg = Math.max(0, Number(amt) || 0);
        const prev = base.Health;
        base.Health = Math.max(0, base.Health - dmg);
        base.HealthChanged._fire(base.Health);
        changedSignal._fire('Health');
        if (prev > 0 && base.Health <= 0) base.Died._fire();
      };
      base.MoveTo = function (pos) {
        if (logger) logger('sys', 'Event', `Humanoid:MoveTo(${pos && pos.toString ? pos.toString() : pos})`);
      };
    } else if (className === 'Player') {
      base.Character = null;
      base.CharacterAdded = createSignal('CharacterAdded', logger);
      base.CharacterRemoving = createSignal('CharacterRemoving', logger);
      base.Kick = function (msg = '') { if (logger) logger('warn', 'Server', `Player "${base.Name}" kicked: ${msg}`); };
    } else if (className === 'RemoteEvent') {
      base.OnServerEvent = createSignal('OnServerEvent', logger);
      base.OnClientEvent = createSignal('OnClientEvent', logger);
      base._remoteLog = [];
      base._fireServer = (player, ...args) => {
        base._remoteLog.push({ dir: 'C->S', name: base.Name, player: player ? player.Name : 'LocalPlayer', args });
        if (logger) logger('sys', 'Remote', `${base.Name}:FireServer(${args.map(String).join(', ')})`);
        base.OnServerEvent._fire(player, ...args);
      };
      base._fireClient = (targetPlayer, ...args) => {
        base._remoteLog.push({ dir: 'S->C', name: base.Name, player: targetPlayer ? targetPlayer.Name : 'Client', args });
        if (logger) logger('sys', 'Remote', `${base.Name}:FireClient(${targetPlayer ? targetPlayer.Name : 'Player'}, ${args.map(String).join(', ')})`);
        base.OnClientEvent._fire(...args);
      };
      base._fireAllClients = (...args) => {
        base._remoteLog.push({ dir: 'S->All', name: base.Name, args });
        if (logger) logger('sys', 'Remote', `${base.Name}:FireAllClients(${args.map(String).join(', ')})`);
        base.OnClientEvent._fire(...args);
      };
    } else if (className === 'RemoteFunction') {
      base.OnServerInvoke = null;
      base._invokeServer = (player, ...args) => {
        if (logger) logger('sys', 'Remote', `${base.Name}:InvokeServer(${args.map(String).join(', ')})`);
        if (typeof base.OnServerInvoke !== 'function') throw new Error(`RemoteFunction "${base.Name}" ليس لديه OnServerInvoke على السيرفر!`);
        return base.OnServerInvoke(player, ...args);
      };
    } else if (className === 'BindableEvent') {
      base.Event = createSignal('Event', logger); base.Fire = (...args) => base.Event._fire(...args);
    } else if (className === 'ClickDetector') {
      base.MouseClick = createSignal('MouseClick', logger);
    } else if (className === 'ProximityPrompt') {
      base.Triggered = createSignal('Triggered', logger);
    } else if (className === 'TextButton') {
      base.MouseButton1Click = createSignal('MouseButton1Click', logger);
    } else if (className === 'TextBox') {
      base.FocusLost = createSignal('FocusLost', logger);
    } else if (['Script', 'LocalScript', 'ModuleScript'].includes(className)) {
      base.Source = '';
      if (className !== 'ModuleScript') base.Disabled = false;
    } else if (className === 'Sound') {
      base.IsPlaying = false;
      base.Ended = createSignal('Ended', logger);
      base.Play = function () { base.IsPlaying = true; if (logger) logger('sys', 'Event', `Sound "${base.Name}":Play()`); };
      base.Pause = function () { base.IsPlaying = false; };
      base.Stop = function () { base.IsPlaying = false; base.Ended._fire(base.SoundId); };
    }

    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (!window.LuauQuest.Security.isSafeKey(k)) continue;
        base[k] = v;
        if (k === 'Enabled' && (className === 'Script' || className === 'LocalScript')) base.Disabled = !v;
        if (k === 'Disabled' && (className === 'Script' || className === 'LocalScript')) base.Enabled = !v;
        if (k === 'BrickColor' && BRICK_COLORS[v] && !props.Color) base.Color = BRICK_COLORS[v];
      }
    }

    if ((className === 'Part' || className === 'SpawnLocation') && window.LuauQuest.Engine.Types) {
      const T = window.LuauQuest.Engine.Types;
      if (base.Size && typeof base.Size === 'object' && base.Size._luauType !== 'Vector3') {
        base.Size = T.Vector3.new(base.Size.X, base.Size.Y, base.Size.Z);
      }
      if (base.Position && typeof base.Position === 'object' && base.Position._luauType !== 'Vector3') {
        base.Position = T.Vector3.new(base.Position.X, base.Position.Y, base.Position.Z);
      }
      if (base.Position && (!props || !props.CFrame)) {
        base.CFrame = T.CFrame.new(base.Position.X, base.Position.Y, base.Position.Z);
      }
    }

    const proxy = new Proxy(base, {
      get(target, prop) {
        if (typeof prop === 'string' && !window.LuauQuest.Security.isSafeKey(prop)) return undefined;
        if (Object.prototype.hasOwnProperty.call(target, prop)) return target[prop];
        if (typeof prop === 'string') { const c = target.FindFirstChild(prop); if (c) return c; }
        return undefined;
      },
      set(target, prop, value) {
        assertSafeKey(prop);
        if (prop === 'Parent') { setParent(proxy, value); return true; }
        let norm = value;
        if (value && typeof value === 'object') {
          if (value._luauType === 'BrickColor') norm = value.Name;
          else if (value._luauType === 'Color3') norm = value.toString();
          else if (value._luauType === 'EnumItem') norm = value.Name;
          else if (value._luauType === 'UDim2' || value._luauType === 'UDim') norm = value.toString();
        }
        const prev = target[prop];
        target[prop] = norm;
        if ((prop === 'Position' || prop === 'Size') && norm && typeof norm === 'object' && 'X' in norm && window.LuauQuest.Engine.Types) {
          if (norm._luauType !== 'Vector3') {
            norm = window.LuauQuest.Engine.Types.Vector3.new(norm.X, norm.Y, norm.Z);
            target[prop] = norm;
          }
          if (prop === 'Position') target.CFrame = window.LuauQuest.Engine.Types.CFrame.new(norm.X, norm.Y, norm.Z);
        }
        if (prop === 'CFrame' && norm && norm._luauType === 'CFrame') {
          target.Position = norm.Position;
        }
        if (prop === 'Health' && target.ClassName === 'Humanoid') {
          target.Health = Math.max(0, Math.min(target.MaxHealth, Number(norm) || 0));
          target.HealthChanged._fire(target.Health);
          if (prev > 0 && target.Health <= 0) target.Died._fire();
        }
        if (prop === 'Enabled' && (target.ClassName === 'Script' || target.ClassName === 'LocalScript')) target.Disabled = !norm;
        if (prop === 'Disabled' && (target.ClassName === 'Script' || target.ClassName === 'LocalScript')) target.Enabled = !norm;
        if (prop === 'BrickColor' && BRICK_COLORS[norm]) target.Color = BRICK_COLORS[norm];
        if (typeof prop === 'string' && !prop.startsWith('_')) {
          changedSignal._fire(prop);
          if (propSignals[prop]) propSignals[prop]._fire(value);
        }
        return true;
      }
    });
    return proxy;
  }

  return { BRICK_COLORS, getDefaultProps, createSignal, setParent, extractProps, createInstance };
})();
