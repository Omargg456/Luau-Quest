'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 5B. ENGINE: MULTI-SCRIPT RUNTIME SESSION (v5.0) ==================== */
window.LuauQuest.Engine.Runtime = (function () {
  const { Lexer, Parser, RobloxAPI, Types, StdLib, Evaluator } = window.LuauQuest.Engine;
  const { multi } = Types;
  const { createSafeMap } = window.LuauQuest.Security;

  function createSession(projectNodes) {
    const logs = [], outputs = [], printEvents = [], errors = [];
    const metatables = new WeakMap();
    const activeCoroutines = [];
    let steps = 0;
    const MAX_STEPS = 16000, MAX_LOGS = 400, MAX_STR_LEN = 50000;

    function tickStep() {
      if (++steps > MAX_STEPS) throw new Error('تجاوز الكود الحد الأقصى للتنفيذ (تحقق من عدم وجود حلقة لا نهائية).');
    }

    function logger(level, ctx, msg, rawArgs) {
      if (logs.length >= MAX_LOGS) return;
      const safeMsg = String(msg).slice(0, 2000);
      logs.push({ level, ctx, msg: safeMsg });
      if (level === 'out') { outputs.push(safeMsg); if (rawArgs) printEvents.push(rawArgs); }
    }

    const tree = RobloxAPI.createGameTree(logger);
    if (projectNodes && projectNodes.length) RobloxAPI.hydrateProject(tree, projectNodes, logger);
    else {
      RobloxAPI.setParent(RobloxAPI.createInstance('Part', 'Part', { Transparency: 0, BrickColor: 'Medium stone grey' }, logger), tree.services.Workspace);
      RobloxAPI.setParent(RobloxAPI.createInstance('Part', 'Baseplate', { Transparency: 0, BrickColor: 'Medium stone grey', Size: { X: 512, Y: 16, Z: 512 } }, logger), tree.services.Workspace);
    }

    const moduleCache = { Server: new Map(), Client: new Map() };
    const scriptEnvs = {};
    const stdGlobals = StdLib.build({ metatables, runSync: Evaluator.runSync, activeCoroutines });

    function toLuauString(v) {
      if (v && typeof v === 'object') {
        const mt = metatables.get(v);
        if (mt && typeof mt.__tostring === 'function') return String(mt.__tostring(v));
      }
      return Types.formatValue(v);
    }

    function makeContextGameProxy(context) {
      return new Proxy(tree.game, {
        get(target, prop) {
          if (typeof prop === 'string' && !window.LuauQuest.Security.isSafeKey(prop)) return undefined;
          if (prop === 'GetService') {
            return (svcName) => {
              if (context === 'Client' && (svcName === 'ServerScriptService' || svcName === 'ServerStorage')) {
                throw new Error(`خطأ أمان روبلوكس: LocalScript لا يستطيع الوصول إلى ${svcName}! استخدم ReplicatedStorage + RemoteEvent.`);
              }
              const svc = target.GetService(svcName);
              if (svcName === 'RunService') {
                return new Proxy(svc, {
                  get(t, p) {
                    if (p === 'IsServer') return () => context === 'Server';
                    if (p === 'IsClient') return () => context === 'Client';
                    return t[p];
                  }
                });
              }
              return svc;
            };
          }
          if (context === 'Client' && (prop === 'ServerScriptService' || prop === 'ServerStorage')) {
            throw new Error(`خطأ أمان روبلوكس: LocalScript لا يستطيع الوصول إلى game.${prop}!`);
          }
          return target[prop];
        }
      });
    }

    function createEnv(context, scriptInst) {
      const ctxGame = makeContextGameProxy(context);
      const requireFn = (modInst) => {
        if (!modInst || modInst.ClassName !== 'ModuleScript') throw new Error('require() تقبل فقط ModuleScript.');
        if (context === 'Client') {
          let p = modInst.Parent;
          while (p) {
            if (p.Name === 'ServerScriptService' || p.Name === 'ServerStorage') {
              throw new Error(`LocalScript لا يستطيع عمل require لـ ModuleScript داخل ${p.Name}! انقله إلى ReplicatedStorage.`);
            }
            p = p.Parent;
          }
        }
        const cache = moduleCache[context === 'Client' ? 'Client' : 'Server'];
        if (cache.has(modInst)) return cache.get(modInst);
        const res = executeCode(modInst.Source || '', context, modInst, true);
        cache.set(modInst, res.returnValue);
        return res.returnValue;
      };

      const vars = Object.assign(createSafeMap(), stdGlobals, {
        game: ctxGame, workspace: tree.services.Workspace, script: scriptInst || null, require: requireFn,
        print: (...args) => {
          const text = args.map(toLuauString).join('  ');
          const typed = args.map(a => ({ type: a === null || a === undefined ? 'nil' : typeof a, value: a }));
          logger('out', context, text, typed);
        },
        warn: (...args) => logger('warn', context, args.map(toLuauString).join('  ')),
        tostring: toLuauString,
        tonumber: (v, base) => {
          if (base !== undefined) { const n = parseInt(String(v), Number(base)); return Number.isNaN(n) ? null : n; }
          const n = Number(v); return Number.isNaN(n) ? null : n;
        },
        type: (v) => v == null ? 'nil' : (typeof v === 'object' ? (v._isCoroutine ? 'thread' : 'table') : typeof v),
        typeof: Types.typeofValue,
        assert: (c, m) => { if (c === false || c == null) throw new Error(m || 'Assertion failed!'); return c; },
        pcall: (fn, ...a) => {
          try {
            const r = typeof fn === 'function' && fn._gen ? Evaluator.runSync(fn._gen(...a)) : fn(...a);
            return r && r._multi ? multi(true, ...r.values) : multi(true, r ?? null);
          } catch (e) { return multi(false, e.message); }
        },
        xpcall: (fn, errH, ...a) => {
          try {
            const r = typeof fn === 'function' && fn._gen ? Evaluator.runSync(fn._gen(...a)) : fn(...a);
            return r && r._multi ? multi(true, ...r.values) : multi(true, r ?? null);
          } catch (e) { return multi(false, typeof errH === 'function' ? errH(e.message) : e.message); }
        },
        pairs: (tbl) => ({ _iterType: 'pairs', tbl: tbl || createSafeMap() }),
        ipairs: (tbl) => ({ _iterType: 'ipairs', tbl: tbl || createSafeMap() }),
        task: Object.assign(createSafeMap(), {
          wait: (s = 0) => { logger('sys', context, `task.wait(${s}) [محاكاة فورية]`); return s; },
          spawn: (fn, ...a) => { if (typeof fn === 'function') fn(...a); },
          defer: (fn, ...a) => { if (typeof fn === 'function') fn(...a); },
          delay: (s, fn, ...a) => { logger('sys', context, `task.delay(${s}s) [محاكاة فورية]`); if (typeof fn === 'function') fn(...a); return { _taskThread: true }; },
          cancel: (t) => { logger('sys', context, 'task.cancel() [محاكاة]'); }
        }),
        wait: (s = 0) => s,
        time: () => Number((performance.now() / 1000).toFixed(4)),
        DateTime: (function () {
          const wrapDT = (ms) => ({
            _luauType: 'DateTime',
            UnixTimestamp: Math.floor(ms / 1000),
            UnixTimestampMillis: Math.floor(ms),
            FormatUniversalTime: (self, fmt) => new Date(ms).toISOString().slice(0, 10),
            FormatLocalTime: (self, fmt) => new Date(ms).toLocaleDateString('en-US')
          });
          return Object.assign(createSafeMap(), {
            now: () => wrapDT(Date.now()),
            fromUnixTimestamp: (sec) => wrapDT((Number(sec) || 0) * 1000),
            fromUniversalTime: (y, m = 1, d = 1, h = 0, mi = 0, s = 0) => wrapDT(Date.UTC(y, m - 1, d, h, mi, s)),
            fromLocalTime: (y, m = 1, d = 1, h = 0, mi = 0, s = 0) => wrapDT(new Date(y, m - 1, d, h, mi, s).getTime())
          });
        })(),
        Instance: Object.assign(createSafeMap(), {
          new: (cls, parent) => { const o = RobloxAPI.createInstance(cls, cls, null, logger); if (parent) RobloxAPI.setParent(o, parent); return o; }
        }),
        BrickColor: Types.BrickColor, Color3: Types.Color3, Vector3: Types.Vector3,
        CFrame: Types.CFrame, UDim: Types.UDim, UDim2: Types.UDim2, Random: Types.Random, Enum: Types.Enum,
        TweenInfo: Types.TweenInfo, RaycastParams: Types.RaycastParams
      });
      return { parent: null, context, vars };
    }

    function executeCode(code, context, scriptInst, isModule) {
      const tokens = Lexer.tokenize(code);
      const ast = Parser.parse(tokens);
      const globalEnv = createEnv(context, scriptInst);
      const userGlobals = new Set();
      const rootScope = { parent: globalEnv, vars: createSafeMap(), context };
      const ev = Evaluator.createEvaluator({ context, globalEnv, userGlobals, metatables, stdGlobals, tree, toLuauString, tickStep, maxStrLen: MAX_STR_LEN });
      const ret = Evaluator.runSync(ev.execBlock(ast, rootScope));
      const returnValue = ret && ret.signal === 'return' ? (ret.values[0] ?? null) : null;
      if (isModule && returnValue === null) throw new Error(`ModuleScript "${scriptInst ? scriptInst.Name : ''}" يجب أن يرجع قيمة (مثل return module)!`);
      return { tokens, ast, locals: rootScope.vars, globals: globalEnv.vars, userGlobals: Array.from(userGlobals), returnValue };
    }

    function collectScripts(parentInst, list) {
      parentInst._children.forEach(c => {
        if (['Script', 'LocalScript'].includes(c.ClassName) && !c.Disabled && c.Enabled !== false) list.push(c);
        collectScripts(c, list);
      });
    }

    function start() {
      const serverScripts = [];
      collectScripts(tree.services.ServerScriptService, serverScripts);
      collectScripts(tree.services.Workspace, serverScripts);
      serverScripts.filter(s => s.ClassName === 'Script').forEach(s => {
        try { scriptEnvs[s.Name] = executeCode(s.Source || '', 'Server', s, false); }
        catch (err) { errors.push(`[Server:${s.Name}] ${err.message}`); logger('error', 'Server', `${s.Name}: ${err.message}`); }
      });
      const clientScripts = [];
      collectScripts(tree.services.ReplicatedFirst, clientScripts);
      collectScripts(tree.services.StarterPlayer, clientScripts);
      collectScripts(tree.services.StarterGui, clientScripts);
      collectScripts(tree.services.StarterPack, clientScripts);
      clientScripts.filter(s => s.ClassName === 'LocalScript').forEach(s => {
        try { scriptEnvs[s.Name] = executeCode(s.Source || '', 'Client', s, false); }
        catch (err) { errors.push(`[Client:${s.Name}] ${err.message}`); logger('error', 'Client', `${s.Name}: ${err.message}`); }
      });
      return getResult();
    }

    function triggerPlayerAdded(name = 'NewHero') {
      const p = RobloxAPI.createInstance('Player', name, { UserId: Math.floor(Math.random() * 9000) + 1000 }, logger);
      RobloxAPI.setParent(p, tree.services.Players);
      const ch = tree.attachCharacter(p, tree.services.Workspace, logger);
      logger('sys', 'Event', `Players.PlayerAdded fired for "${name}"`);
      tree.services.Players.PlayerAdded._fire(p);
      p.CharacterAdded._fire(ch);
      return getResult();
    }
    function triggerPartTouched(partName = 'Part') {
      const part = tree.services.Workspace.FindFirstChild(partName, true);
      if (!part || !part.Touched) { logger('warn', 'Event', `لا يوجد Part باسم "${partName}".`); return getResult(); }
      const hitPart = (tree.mockPlayer.Character && tree.mockPlayer.Character.FindFirstChild('HumanoidRootPart'))
        || RobloxAPI.createInstance('Part', 'RightFoot', { Parent: { Name: tree.mockPlayer.Name } }, logger);
      logger('sys', 'Event', `Workspace.${part.Name}.Touched fired by ${tree.mockPlayer.Name}`);
      part.Touched._fire(hitPart);
      return getResult();
    }
    function triggerButtonClick(btnName) {
      const btn = btnName ? tree.services.StarterGui.FindFirstChild(btnName, true) : Object.values(tree.services.StarterGui.GetDescendants()).find(x => x.ClassName === 'TextButton');
      if (!btn || !btn.MouseButton1Click) { logger('warn', 'Event', 'لا يوجد TextButton داخل StarterGui.'); return getResult(); }
      logger('sys', 'Event', `StarterGui.${btn.Name}.MouseButton1Click fired!`);
      btn.MouseButton1Click._fire();
      return getResult();
    }
    function triggerKeyPress(keyName = 'E') {
      tree.services.UserInputService._pressKey(keyName);
      tree.services.UserInputService._releaseKey(keyName);
      return getResult();
    }
    function triggerFrameStep(dt = 0.016) {
      logger('sys', 'Event', `RunService Frame Step (dt=${dt}s)`);
      tree.services.RunService.RenderStepped._fire(dt);
      tree.services.RunService.Stepped._fire(dt, dt);
      tree.services.RunService.Heartbeat._fire(dt);
      return getResult();
    }
    function getResult() {
      return {
        ok: errors.length === 0, error: errors[0] || null, errors, logs, outputs, printEvents,
        scriptEnvs, game: tree.game, services: tree.services, workspace: tree.services.Workspace,
        mockPlayer: tree.mockPlayer, triggerPlayerAdded, triggerPartTouched, triggerButtonClick,
        triggerKeyPress, triggerFrameStep
      };
    }
    return { start, executeCode, getResult, triggerPlayerAdded, triggerPartTouched, triggerButtonClick, triggerKeyPress, triggerFrameStep };
  }

  function run(code) {
    const session = createSession([]);
    try {
      const exec = session.executeCode(code, 'Server', null, false);
      return Object.assign(session.getResult(), { ok: true, error: null, tokens: exec.tokens, ast: exec.ast, locals: exec.locals, globals: exec.globals, userGlobals: exec.userGlobals });
    } catch (err) {
      return Object.assign(session.getResult(), { ok: false, error: err.message, tokens: [], ast: [], locals: {}, globals: {}, userGlobals: [] });
    }
  }
  function checkSyntax(code) {
    try {
      const tokens = Lexer.tokenize(code || '');
      Parser.parse(tokens);
      return { ok: true, error: null };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }
  function runProject(projectNodes) { return createSession(projectNodes).start(); }
  return { run, runProject, createSession, checkSyntax };
})();
