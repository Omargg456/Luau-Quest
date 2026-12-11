'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 4. ENGINE: ROBLOX API MOCK ==================== */
window.LuauQuest.Engine.RobloxAPI = (function () {
  const { assertSafeKey, createSafeMap } = window.LuauQuest.Security;

  function createSignal(name, logger) {
    const listeners = [];
    return {
      _isSignal: true, _name: name,
      Connect: function (fn) {
        if (typeof fn !== 'function') throw new Error(`:${name}:Connect() يتطلب دالة (function).`);
        const entry = { fn, active: true }; listeners.push(entry);
        return { Disconnect: () => { entry.active = false; } };
      },
      Once: function (fn) {
        const entry = { fn, active: true, once: true }; listeners.push(entry);
        return { Disconnect: () => { entry.active = false; } };
      },
      _fire: function (...args) {
        listeners.forEach(l => {
          if (!l.active) return;
          if (l.once) l.active = false;
          try { l.fn(...args); } catch (err) { if (logger) logger('error', 'Event', err.message); }
        });
      },
      _listenerCount: () => listeners.filter(l => l.active).length
    };
  }

  function createInstance(className, name, props, logger) {
    const children = [], attrs = createSafeMap(), changedSignal = createSignal('Changed', logger), propSignals = createSafeMap();
    const base = {
      _isInstance: true, _children: children, _attrs: attrs,
      ClassName: className, Name: name || className, Parent: null, Changed: changedSignal,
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
      WaitForChild: function (childName) {
        const found = this.FindFirstChild(childName);
        if (!found && logger) logger('warn', 'Event', `WaitForChild("${childName}") لم يجد الكائن داخل ${this.Name}`);
        return found;
      },
      GetChildren: function () { const a = createSafeMap(); children.forEach((c, i) => { a[i + 1] = c; }); return a; },
      GetDescendants: function () {
        const list = []; const walk = (arr) => arr.forEach(c => { list.push(c); walk(c._children); }); walk(children);
        const a = createSafeMap(); list.forEach((c, i) => { a[i + 1] = c; }); return a;
      },
      IsA: function (cls) {
        if (this.ClassName === cls || cls === 'Instance') return true;
        if (cls === 'BasePart' && this.ClassName === 'Part') return true;
        if (cls === 'LuaSourceContainer' && ['Script','LocalScript','ModuleScript'].includes(this.ClassName)) return true;
        return false;
      },
      SetAttribute: function (k, v) { assertSafeKey(k); attrs[k] = v; },
      GetAttribute: function (k) { assertSafeKey(k); return attrs[k] !== undefined ? attrs[k] : null; },
      Clone: function () {
        const copy = createInstance(this.ClassName, this.Name, extractProps(this), logger);
        children.forEach(c => { const cc = c.Clone(); setParent(cc, copy); }); return copy;
      },
      Destroy: function () { setParent(this, null); children.length = 0; }
    };

    if (className === 'Part') {
      Object.assign(base, { Transparency: 0, Anchored: true, CanCollide: true, CastShadow: true, BrickColor: 'Medium stone grey', Color: 'rgb(163,162,165)', Size: { X: 4, Y: 1, Z: 2 }, Position: { X: 0, Y: 0, Z: 0 }, Touched: createSignal('Touched', logger) });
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
    } else if (className === 'ClickDetector') { base.MouseClick = createSignal('MouseClick', logger); }
    else if (className === 'ProximityPrompt') { base.ActionText = 'Interact'; base.Triggered = createSignal('Triggered', logger); }
    else if (className === 'TextButton') { base.Text = 'Button'; base.Visible = true; base.MouseButton1Click = createSignal('MouseButton1Click', logger); }
    else if (className === 'TextLabel') { base.Text = 'Label'; base.Visible = true; }
    else if (className === 'IntValue' || className === 'NumberValue') { base.Value = 0; }
    else if (className === 'StringValue') { base.Value = ''; }
    else if (className === 'BoolValue') { base.Value = false; }
    else if (['Script','LocalScript','ModuleScript'].includes(className)) { base.Source = ''; base.Disabled = false; }

    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (window.LuauQuest.Security.isSafeKey(k)) base[k] = v;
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
        target[prop] = value;
        if (typeof prop === 'string' && !prop.startsWith('_')) {
          changedSignal._fire(prop);
          if (propSignals[prop]) propSignals[prop]._fire(value);
        }
        return true;
      }
    });
    return proxy;
  }

  function setParent(inst, newParent) {
    if (inst.Parent && inst.Parent._children) {
      const idx = inst.Parent._children.indexOf(inst);
      if (idx >= 0) inst.Parent._children.splice(idx, 1);
    }
    Object.defineProperty(inst, 'Parent', { value: newParent || null, writable: true, configurable: true });
    if (newParent && newParent._children && !newParent._children.includes(inst)) newParent._children.push(inst);
  }

  function extractProps(inst) {
    const out = {}, skip = new Set(['_isInstance','_children','_attrs','_remoteLog','Parent','ClassName','Name']);
    Object.keys(inst).forEach(k => {
      if (skip.has(k) || k.startsWith('_')) return;
      const v = inst[k]; if (typeof v !== 'function' && !(v && v._isSignal)) out[k] = v;
    });
    return out;
  }

  function createGameTree(logger) {
    const game = createInstance('DataModel', 'game', null, logger);
    const services = {
      Workspace: createInstance('Workspace', 'Workspace', null, logger),
      ReplicatedStorage: createInstance('ReplicatedStorage', 'ReplicatedStorage', null, logger),
      ServerScriptService: createInstance('ServerScriptService', 'ServerScriptService', null, logger),
      ServerStorage: createInstance('ServerStorage', 'ServerStorage', null, logger),
      StarterPlayer: createInstance('StarterPlayer', 'StarterPlayer', null, logger),
      StarterGui: createInstance('StarterGui', 'StarterGui', null, logger),
      Players: createInstance('Players', 'Players', null, logger),
      DataStoreService: createInstance('DataStoreService', 'DataStoreService', null, logger),
      CollectionService: createInstance('CollectionService', 'CollectionService', null, logger)
    };
    Object.values(services).forEach(s => setParent(s, game));
    const sps = createInstance('StarterPlayerScripts', 'StarterPlayerScripts', null, logger);
    setParent(sps, services.StarterPlayer);

    const mockPlayer = createInstance('Player', 'Ahmad', { UserId: 1001, Team: 'Blue' }, logger);
    const leaderstats = createInstance('Folder', 'leaderstats', null, logger);
    const coins = createInstance('IntValue', 'Coins', { Value: 100 }, logger);
    setParent(coins, leaderstats); setParent(leaderstats, mockPlayer); setParent(mockPlayer, services.Players);

    services.Players.PlayerAdded = createSignal('PlayerAdded', logger);
    services.Players.PlayerRemoving = createSignal('PlayerRemoving', logger);
    services.Players.LocalPlayer = mockPlayer;
    services.Players.GetPlayers = () => { const a = createSafeMap(); services.Players._children.forEach((p, i) => { a[i + 1] = p; }); return a; };

    const stores = createSafeMap();
    services.DataStoreService.GetDataStore = (n) => {
      assertSafeKey(n);
      if (!stores[n]) stores[n] = createSafeMap();
      return {
        GetAsync: (k) => { assertSafeKey(k); return stores[n][k] !== undefined ? stores[n][k] : null; },
        SetAsync: (k, v) => { assertSafeKey(k); stores[n][k] = v; return true; }
      };
    };
    const tagMap = createSafeMap();
    services.CollectionService.AddTag = (o, t) => { assertSafeKey(t); if (!tagMap[t]) tagMap[t] = new Set(); tagMap[t].add(o); };
    services.CollectionService.HasTag = (o, t) => { assertSafeKey(t); return Boolean(tagMap[t] && tagMap[t].has(o)); };
    services.CollectionService.GetTagged = (t) => { assertSafeKey(t); const a = createSafeMap(); Array.from(tagMap[t] || []).forEach((o, i) => { a[i + 1] = o; }); return a; };

    game.GetService = (svc) => {
      if (!Object.prototype.hasOwnProperty.call(services, svc)) throw new Error(`الخدمة "${svc}" غير موجودة في محاكي روبلوكس.`);
      return services[svc];
    };
    return { game, services, mockPlayer };
  }

  function hydrateProject(gameTree, projectNodes, logger) {
    function buildNode(spec, parentInst) {
      const inst = createInstance(spec.className, spec.name, spec.props || {}, logger);
      if (spec.source !== undefined) inst.Source = spec.source;
      setParent(inst, parentInst);
      (spec.children || []).forEach(c => buildNode(c, inst));
      return inst;
    }
    (projectNodes || []).forEach(entry => {
      const parts = String(entry.parentPath || '').split('.'); let cur = gameTree.game;
      for (const p of parts) { cur = cur.FindFirstChild(p); if (!cur) break; }
      if (cur) buildNode(entry, cur);
    });
  }
  return { createInstance, setParent, extractProps, createGameTree, hydrateProject };
})();
