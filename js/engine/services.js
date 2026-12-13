'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Engine = window.LuauQuest.Engine || {};

/* ==================== 4B. ENGINE: ROBLOX SERVICES & RAYCAST (v5.0) ==================== */
window.LuauQuest.Engine.RobloxAPI = (function () {
  const Inst = window.LuauQuest.Engine.Instances;
  const { createInstance, setParent, createSignal, extractProps, BRICK_COLORS, getDefaultProps } = Inst;
  const { assertSafeKey, createSafeMap } = window.LuauQuest.Security;

  function attachCharacter(player, workspace, logger) {
    const char = createInstance('Model', player.Name, null, logger);
    const hum = createInstance('Humanoid', 'Humanoid', { Health: 100, MaxHealth: 100, WalkSpeed: 16, JumpPower: 50 }, logger);
    const hrp = createInstance('Part', 'HumanoidRootPart', {
      Size: { X: 2, Y: 2, Z: 1 }, Position: { X: 0, Y: 3, Z: 0 }, Transparency: 1
    }, logger);
    const head = createInstance('Part', 'Head', { Size: { X: 2, Y: 1, Z: 1 }, Position: { X: 0, Y: 4.5, Z: 0 } }, logger);
    setParent(hum, char); setParent(hrp, char); setParent(head, char);
    char.PrimaryPart = hrp;
    player.Character = char;
    setParent(char, workspace);
    return char;
  }

  // Real 3D Ray-AABB intersection for Workspace:Raycast(origin, direction, params)
  function performRaycast(workspace, origin, direction, params) {
    const T = window.LuauQuest.Engine.Types;
    if (!origin || !direction) throw new Error('workspace:Raycast يتطلب origin و direction من نوع Vector3.');
    const ox = Number(origin.X) || 0, oy = Number(origin.Y) || 0, oz = Number(origin.Z) || 0;
    const dx = Number(direction.X) || 0, dy = Number(direction.Y) || 0, dz = Number(direction.Z) || 0;
    const maxDist = Math.hypot(dx, dy, dz);
    if (maxDist <= 1e-6) return null;
    const dirX = dx / maxDist, dirY = dy / maxDist, dirZ = dz / maxDist;

    const filterMode = params && params.FilterType ? (params.FilterType.Name || String(params.FilterType)) : 'Exclude';
    const filterList = [];
    if (params && params.FilterDescendantsInstances && typeof params.FilterDescendantsInstances === 'object') {
      Object.values(params.FilterDescendantsInstances).forEach(o => { if (o && o._isInstance) filterList.push(o); });
    }
    const isInFilter = (part) => filterList.some(f => part === f || part.IsDescendantOf(f));

    const candidates = Object.values(workspace.GetDescendants()).filter(o => {
      if (!o || !o.IsA || !o.IsA('BasePart')) return false;
      if (filterMode === 'Include') return isInFilter(o);
      return !isInFilter(o);
    });

    let closestT = Infinity, hitPart = null, hitNormal = null;
    candidates.forEach(part => {
      const p = part.Position || { X: 0, Y: 0, Z: 0 }, s = part.Size || { X: 4, Y: 1, Z: 2 };
      const minX = p.X - s.X / 2, maxX = p.X + s.X / 2;
      const minY = p.Y - s.Y / 2, maxY = p.Y + s.Y / 2;
      const minZ = p.Z - s.Z / 2, maxZ = p.Z + s.Z / 2;

      let tmin = -Infinity, tmax = Infinity;
      let nEnter = [0, 0, 0];
      const axes = [[ox, dirX, minX, maxX, 0], [oy, dirY, minY, maxY, 1], [oz, dirZ, minZ, maxZ, 2]];
      for (const [o, d, mn, mx, ax] of axes) {
        if (Math.abs(d) < 1e-8) {
          if (o < mn || o > mx) return;
        } else {
          let t1 = (mn - o) / d, t2 = (mx - o) / d;
          let sign = -1;
          if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; sign = 1; }
          if (t1 > tmin) { tmin = t1; nEnter = [0, 0, 0]; nEnter[ax] = sign; }
          if (t2 < tmax) tmax = t2;
          if (tmin > tmax) return;
        }
      }
      if (tmin >= 0 && tmin <= maxDist && tmin < closestT) {
        closestT = tmin; hitPart = part; hitNormal = nEnter;
      }
    });

    if (!hitPart) return null;
    const hitPos = T.Vector3.new(ox + dirX * closestT, oy + dirY * closestT, oz + dirZ * closestT);
    const normVec = T.Vector3.new(hitNormal[0], hitNormal[1], hitNormal[2]);
    return {
      _luauType: 'RaycastResult',
      Instance: hitPart,
      Position: hitPos,
      Normal: normVec,
      Distance: Number(closestT.toFixed(4)),
      Material: (T.Enum.Material && T.Enum.Material[hitPart.Material]) || hitPart.Material || 'Plastic'
    };
  }

  function createGameTree(logger) {
    const T = window.LuauQuest.Engine.Types;
    const game = createInstance('DataModel', 'game', null, logger);
    const services = {
      Workspace: createInstance('Workspace', 'Workspace', null, logger),
      Players: createInstance('Players', 'Players', null, logger),
      Lighting: createInstance('Lighting', 'Lighting', null, logger),
      ReplicatedFirst: createInstance('ReplicatedFirst', 'ReplicatedFirst', null, logger),
      ReplicatedStorage: createInstance('ReplicatedStorage', 'ReplicatedStorage', null, logger),
      ServerScriptService: createInstance('ServerScriptService', 'ServerScriptService', null, logger),
      ServerStorage: createInstance('ServerStorage', 'ServerStorage', null, logger),
      StarterGui: createInstance('StarterGui', 'StarterGui', null, logger),
      StarterPack: createInstance('StarterPack', 'StarterPack', null, logger),
      StarterPlayer: createInstance('StarterPlayer', 'StarterPlayer', null, logger),
      Teams: createInstance('Teams', 'Teams', null, logger),
      SoundService: createInstance('SoundService', 'SoundService', null, logger),
      TextChatService: createInstance('TextChatService', 'TextChatService', null, logger),
      DataStoreService: createInstance('DataStoreService', 'DataStoreService', null, logger),
      CollectionService: createInstance('CollectionService', 'CollectionService', null, logger),
      TweenService: createInstance('TweenService', 'TweenService', null, logger),
      UserInputService: createInstance('UserInputService', 'UserInputService', null, logger),
      ContextActionService: createInstance('ContextActionService', 'ContextActionService', null, logger),
      RunService: createInstance('RunService', 'RunService', null, logger),
      BadgeService: createInstance('BadgeService', 'BadgeService', null, logger),
      TeleportService: createInstance('TeleportService', 'TeleportService', null, logger),
      Debris: createInstance('Debris', 'Debris', null, logger),
      HttpService: createInstance('HttpService', 'HttpService', null, logger),
      MarketplaceService: createInstance('MarketplaceService', 'MarketplaceService', null, logger),
      PathfindingService: createInstance('PathfindingService', 'PathfindingService', null, logger),
      HapticService: createInstance('HapticService', 'HapticService', null, logger),
      ContentProvider: createInstance('ContentProvider', 'ContentProvider', null, logger)
    };
    Object.values(services).forEach(s => setParent(s, game));
    setParent(createInstance('StarterCharacterScripts', 'StarterCharacterScripts', null, logger), services.StarterPlayer);
    setParent(createInstance('StarterPlayerScripts', 'StarterPlayerScripts', null, logger), services.StarterPlayer);

    // Workspace Gravity, CurrentCamera, Raycast & Spherecast
    services.Workspace.Gravity = 196.2;
    services.Workspace.CurrentCamera = createInstance('Camera', 'Camera', { FieldOfView: 70 }, logger);
    services.Workspace.Raycast = (origin, direction, params) => performRaycast(services.Workspace, origin, direction, params);
    services.Workspace.Spherecast = (origin, radius, direction, params) => performRaycast(services.Workspace, origin, direction, params);

    // Players + default Player + Character/Humanoid + leaderstats
    const mockPlayer = createInstance('Player', 'Ahmad', { UserId: 1001, Team: 'Blue' }, logger);
    const leaderstats = createInstance('Folder', 'leaderstats', null, logger);
    setParent(createInstance('IntValue', 'Coins', { Value: 100 }, logger), leaderstats);
    setParent(leaderstats, mockPlayer);
    setParent(createInstance('Folder', 'PlayerGui', null, logger), mockPlayer);
    setParent(mockPlayer, services.Players);
    attachCharacter(mockPlayer, services.Workspace, logger);

    services.Players.PlayerAdded = createSignal('PlayerAdded', logger);
    services.Players.PlayerRemoving = createSignal('PlayerRemoving', logger);
    services.Players.LocalPlayer = mockPlayer;
    services.Players.GetPlayers = () => {
      const a = createSafeMap();
      services.Players._children.forEach((p, i) => { a[i + 1] = p; });
      return a;
    };
    services.Players.GetPlayerFromCharacter = (model) => {
      if (!model) return null;
      return services.Players._children.find(p => p.Character === model || p.Name === model.Name) || null;
    };

    // Lighting helpers
    services.Lighting.GetMinutesAfterMidnight = () => Math.round((Number(services.Lighting.ClockTime) || 0) * 60);
    services.Lighting.SetMinutesAfterMidnight = (mins) => { services.Lighting.ClockTime = ((Number(mins) || 0) / 60) % 24; };

    // SoundService
    services.SoundService.PlayLocalSound = (snd) => { if (snd && typeof snd.Play === 'function') snd.Play(); };

    // DataStoreService
    const stores = createSafeMap();
    services.DataStoreService.GetDataStore = (n) => {
      assertSafeKey(n);
      if (!stores[n]) stores[n] = createSafeMap();
      return {
        _isInstance: true, ClassName: 'GlobalDataStore', Name: String(n),
        GetAsync: (k) => { assertSafeKey(k); return stores[n][k] !== undefined ? stores[n][k] : null; },
        SetAsync: (k, v) => { assertSafeKey(k); stores[n][k] = v; return true; },
        UpdateAsync: (k, fn) => { assertSafeKey(k); const nv = fn(stores[n][k] ?? null); stores[n][k] = nv; return nv; },
        RemoveAsync: (k) => { assertSafeKey(k); const old = stores[n][k] ?? null; delete stores[n][k]; return old; }
      };
    };

    // CollectionService
    const tagMap = createSafeMap();
    services.CollectionService.AddTag = (o, t) => { assertSafeKey(t); if (!tagMap[t]) tagMap[t] = new Set(); tagMap[t].add(o); };
    services.CollectionService.RemoveTag = (o, t) => { assertSafeKey(t); if (tagMap[t]) tagMap[t].delete(o); };
    services.CollectionService.HasTag = (o, t) => { assertSafeKey(t); return Boolean(tagMap[t] && tagMap[t].has(o)); };
    services.CollectionService.GetTagged = (t) => {
      assertSafeKey(t); const a = createSafeMap();
      Array.from(tagMap[t] || []).forEach((o, i) => { a[i + 1] = o; });
      return a;
    };

    // TweenService
    services.TweenService._tweenLog = [];
    services.TweenService.Create = (inst, tweenInfo, goalTable) => {
      if (!inst || !inst._isInstance) throw new Error('TweenService:Create يتطلب Instance صالحاً.');
      const info = tweenInfo || T.TweenInfo.new(1);
      const completed = createSignal('Completed', logger);
      const tween = {
        _isInstance: true, ClassName: 'Tween', Name: 'Tween',
        Instance: inst, TweenInfo: info, PlaybackState: T.Enum.PlaybackState.Begin,
        Completed: completed,
        Play: () => {
          tween.PlaybackState = T.Enum.PlaybackState.Playing;
          const goals = goalTable && typeof goalTable === 'object' ? Object.entries(goalTable) : [];
          goals.forEach(([k, v]) => { inst[k] = v; });
          services.TweenService._tweenLog.push({ target: inst.Name, time: info.Time, goals: Object.keys(goalTable || {}) });
          if (logger) logger('sys', 'Event', `TweenService: ${inst.Name} (${info.Time}s) → ${goals.map(([k, v]) => `${k}=${v}`).join(', ')}`);
          tween.PlaybackState = T.Enum.PlaybackState.Completed;
          completed._fire(T.Enum.PlaybackState.Completed);
        },
        Pause: () => { tween.PlaybackState = T.Enum.PlaybackState.Paused; },
        Cancel: () => { tween.PlaybackState = T.Enum.PlaybackState.Cancelled; }
      };
      return tween;
    };

    // UserInputService + ContextActionService
    const downKeys = new Set();
    const boundActions = new Map();
    services.UserInputService.InputBegan = createSignal('InputBegan', logger);
    services.UserInputService.InputEnded = createSignal('InputEnded', logger);
    services.UserInputService.IsKeyDown = (keyCode) => {
      const kName = keyCode && keyCode._luauType === 'EnumItem' ? keyCode.Name : String(keyCode);
      return downKeys.has(kName);
    };
    const makeInputObj = (keyName, stateEnum) => ({
      KeyCode: T.Enum.KeyCode[keyName] || T.Enum.KeyCode.Space,
      UserInputType: T.Enum.UserInputType.Keyboard,
      UserInputState: stateEnum
    });
    services.UserInputService._pressKey = (keyName = 'E') => {
      downKeys.add(keyName);
      const io = makeInputObj(keyName, T.Enum.UserInputState.Begin);
      if (logger) logger('sys', 'Event', `UserInputService.InputBegan (${io.KeyCode.toString()})`);
      services.UserInputService.InputBegan._fire(io, false);
      boundActions.forEach((act, actName) => {
        if (act.keys.includes(keyName)) {
          try { act.fn(actName, T.Enum.UserInputState.Begin, io); }
          catch (err) { if (logger) logger('error', 'Client', `ContextAction "${actName}": ${err.message}`); }
        }
      });
    };
    services.UserInputService._releaseKey = (keyName = 'E') => {
      downKeys.delete(keyName);
      const io = makeInputObj(keyName, T.Enum.UserInputState.End);
      services.UserInputService.InputEnded._fire(io, false);
      boundActions.forEach((act, actName) => {
        if (act.keys.includes(keyName)) {
          try { act.fn(actName, T.Enum.UserInputState.End, io); }
          catch (err) { if (logger) logger('error', 'Client', `ContextAction "${actName}": ${err.message}`); }
        }
      });
    };

    services.ContextActionService.BindAction = (actionName, fn, createTouch, ...inputs) => {
      const keys = inputs.map(x => (x && x._luauType === 'EnumItem' ? x.Name : String(x)));
      boundActions.set(String(actionName), { fn, keys });
      if (logger) logger('sys', 'Event', `ContextActionService:BindAction("${actionName}", [${keys.join(', ')}])`);
    };
    services.ContextActionService.BindActionAtPriority = (actionName, fn, createTouch, priority, ...inputs) => {
      const keys = inputs.map(x => (x && x._luauType === 'EnumItem' ? x.Name : String(x)));
      boundActions.set(String(actionName), { fn, keys, priority: Number(priority) || 0 });
      if (logger) logger('sys', 'Event', `ContextActionService:BindActionAtPriority("${actionName}", prio=${priority})`);
    };
    services.ContextActionService.UnbindAction = (actionName) => { boundActions.delete(String(actionName)); };
    services.ContextActionService.SetTitle = (actionName, title) => {
      if (logger) logger('sys', 'Event', `CAS:SetTitle("${actionName}", "${title}")`);
    };
    services.ContextActionService.SetImage = (actionName, img) => {
      if (logger) logger('sys', 'Event', `CAS:SetImage("${actionName}", "${img}")`);
    };
    services.ContextActionService.SetPosition = (actionName, pos) => {
      if (logger) logger('sys', 'Event', `CAS:SetPosition("${actionName}", ${pos})`);
    };
    services.ContextActionService.GetButton = () => null;

    // RunService
    services.RunService.Heartbeat = createSignal('Heartbeat', logger);
    services.RunService.RenderStepped = createSignal('RenderStepped', logger);
    services.RunService.Stepped = createSignal('Stepped', logger);
    services.RunService.IsStudio = () => true;
    services.RunService.IsRunning = () => true;
    services.RunService.IsServer = () => true;
    services.RunService.IsClient = () => false;

    // BadgeService
    const awardedBadges = new Map();
    services.BadgeService.AwardBadge = (userId, badgeId) => {
      const k = `${userId}:${badgeId}`; awardedBadges.set(k, true);
      if (logger) logger('sys', 'Server', `BadgeService:AwardBadge(UserId=${userId}, BadgeId=${badgeId})`);
      return true;
    };
    services.BadgeService.UserHasBadgeAsync = (userId, badgeId) => awardedBadges.has(`${userId}:${badgeId}`);
    services.BadgeService.GetBadgeInfoAsync = (badgeId) => Object.assign(createSafeMap(), { Name: `Badge #${badgeId}`, Description: 'Mock Roblox Badge', IsEnabled: true });

    // TeleportService
    services.TeleportService.Teleport = (placeId, player) => {
      if (logger) logger('sys', 'Server', `TeleportService:Teleport(PlaceId=${placeId}, Player=${player ? player.Name : 'LocalPlayer'})`);
    };
    services.TeleportService.TeleportAsync = (placeId, players) => {
      const count = players && typeof players === 'object' ? Object.keys(players).length : 0;
      if (logger) logger('sys', 'Server', `TeleportService:TeleportAsync(PlaceId=${placeId}, Players=${count})`);
    };

    // Debris
    services.Debris._items = [];
    services.Debris.AddItem = (inst, lifetime = 10) => {
      services.Debris._items.push({ item: inst, lifetime: Number(lifetime) || 10 });
      if (logger) logger('sys', 'Event', `Debris:AddItem(${inst ? inst.Name : 'nil'}, ${lifetime}s) [محاكاة]`);
      if (inst && typeof inst.Destroy === 'function') inst.Destroy();
    };

    // MarketplaceService (mock)
    services.MarketplaceService.PromptGamePassPurchaseFinished = createSignal('PromptGamePassPurchaseFinished', logger);
    services.MarketplaceService.PromptSubscriptionPurchaseFinished = createSignal('PromptSubscriptionPurchaseFinished', logger);
    services.MarketplaceService.ProcessReceipt = null;
    services.MarketplaceService.PromptGamePassPurchase = (plr, id) => { if (logger) logger('sys', 'Client', `MarketplaceService:PromptGamePassPurchase(${id})`); };
    services.MarketplaceService.PromptProductPurchase = (plr, id) => { if (logger) logger('sys', 'Client', `MarketplaceService:PromptProductPurchase(${id})`); };
    services.MarketplaceService.PromptSubscriptionPurchase = (plr, id) => { if (logger) logger('sys', 'Client', `MarketplaceService:PromptSubscriptionPurchase("${id}")`); };
    services.MarketplaceService.UserOwnsGamePassAsync = () => false;
    services.MarketplaceService.GetUserSubscriptionStatusAsync = () => Object.assign(createSafeMap(), { IsSubscribed: false });
    services.MarketplaceService.GetProductInfo = (id) => Object.assign(createSafeMap(), { Name: `Product #${id}`, PriceInRobux: 50, Description: 'Mock Product' });

    // PathfindingService (mock)
    services.PathfindingService.CreatePath = () => ({
      _isInstance: true, ClassName: 'Path', Status: 'Success',
      ComputeAsync: () => {},
      GetWaypoints: () => createSafeMap()
    });

    // HapticService (mock)
    services.HapticService.IsVibrationSupported = () => true;
    services.HapticService.IsMotorSupported = () => true;
    services.HapticService.SetMotor = (inp, motor, val) => {
      if (logger) logger('sys', 'Client', `HapticService:SetMotor(${motor}, ${val})`);
    };

    // ContentProvider (mock)
    services.ContentProvider.PreloadAsync = (list) => {
      if (logger) logger('sys', 'Client', `ContentProvider:PreloadAsync() [محاكاة]`);
    };

    // HttpService (100% local JSON & GUID — zero network access)
    services.HttpService.JSONEncode = (val) => JSON.stringify(val);
    services.HttpService.JSONDecode = (str) => {
      const parsed = JSON.parse(String(str));
      const toLuau = (x) => {
        if (Array.isArray(x)) { const t = createSafeMap(); x.forEach((v, i) => { t[i + 1] = toLuau(v); }); return t; }
        if (x && typeof x === 'object') { const t = createSafeMap(); Object.entries(x).forEach(([k, v]) => { if (window.LuauQuest.Security.isSafeKey(k)) t[k] = toLuau(v); }); return t; }
        return x;
      };
      return toLuau(parsed);
    };
    services.HttpService.GenerateGUID = (wrap = true) => {
      const g = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = (Math.random() * 16) | 0; return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
      }).toUpperCase();
      return wrap ? `{${g}}` : g;
    };

    game.GetService = (svc) => {
      if (!Object.prototype.hasOwnProperty.call(services, svc)) throw new Error(`الخدمة "${svc}" غير موجودة في محاكي روبلوكس.`);
      return services[svc];
    };
    return { game, services, mockPlayer, attachCharacter };
  }

  function hydrateProject(gameTree, projectNodes, logger) {
    function buildNode(spec, parentInst) {
      const inst = createInstance(spec.className, spec.name, spec.props || {}, logger);
      if (spec.source !== undefined) inst.Source = spec.source;
      setParent(inst, parentInst);
      (spec.children || []).forEach(c => buildNode(c, inst));
      return inst;
    }
    const sorted = (projectNodes || []).slice().sort((a, b) =>
      String(a.parentPath || '').split('.').length - String(b.parentPath || '').split('.').length
    );
    sorted.forEach(entry => {
      const parts = String(entry.parentPath || '').split('.'); let cur = gameTree.game;
      for (const p of parts) { cur = cur.FindFirstChild(p); if (!cur) break; }
      if (cur) buildNode(entry, cur);
    });
  }

  return { BRICK_COLORS, getDefaultProps, createSignal, createInstance, setParent, extractProps, createGameTree, hydrateProject };
})();
