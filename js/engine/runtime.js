'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 5. ENGINE: HARDENED MULTI-SCRIPT RUNTIME ==================== */
window.LuauQuest.Engine.Runtime = (function () {
  const { Lexer, Parser, RobloxAPI } = window.LuauQuest.Engine;
  const { assertSafeKey, createSafeMap } = window.LuauQuest.Security;

  function createSession(projectNodes) {
    const logs = [], outputs = [], printEvents = [], errors = [];
    let steps = 0;
    const MAX_STEPS = 12000, MAX_LOGS = 400, MAX_STR_LEN = 50000;

    function logger(level, ctx, msg, rawArgs) {
      if (logs.length >= MAX_LOGS) return;
      const safeMsg = String(msg).slice(0, 2000);
      logs.push({ level, ctx, msg: safeMsg });
      if (level === 'out') { outputs.push(safeMsg); if (rawArgs) printEvents.push(rawArgs); }
    }

    const tree = RobloxAPI.createGameTree(logger);
    if (projectNodes && projectNodes.length) RobloxAPI.hydrateProject(tree, projectNodes, logger);
    else RobloxAPI.setParent(RobloxAPI.createInstance('Part', 'Part', { Transparency: 0, BrickColor: 'Medium stone grey' }, logger), tree.services.Workspace);

    const moduleCache = { Server: new Map(), Client: new Map() };
    const scriptEnvs = {};

    function makeContextGameProxy(context) {
      return new Proxy(tree.game, {
        get(target, prop) {
          if (typeof prop === 'string' && !window.LuauQuest.Security.isSafeKey(prop)) return undefined;
          if (prop === 'GetService') {
            return (svcName) => {
              if (context === 'Client' && (svcName === 'ServerScriptService' || svcName === 'ServerStorage')) {
                throw new Error(`خطأ أمان روبلوكس: LocalScript لا يستطيع الوصول إلى ${svcName}! استخدم ReplicatedStorage + RemoteEvent.`);
              }
              return target.GetService(svcName);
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
            if (p.Name === 'ServerScriptService' || p.Name === 'ServerStorage') throw new Error(`LocalScript لا يستطيع عمل require لـ ModuleScript داخل ${p.Name}! انقله إلى ReplicatedStorage.`);
            p = p.Parent;
          }
        }
        const cache = moduleCache[context === 'Client' ? 'Client' : 'Server'];
        if (cache.has(modInst)) return cache.get(modInst);
        const res = executeCode(modInst.Source || '', context, modInst, true);
        cache.set(modInst, res.returnValue);
        return res.returnValue;
      };

      const vars = Object.assign(createSafeMap(), {
        game: ctxGame, workspace: tree.services.Workspace, script: scriptInst || null, require: requireFn,
        print: (...args) => {
          const text = args.map(a => a === null || a === undefined ? 'nil' : typeof a === 'object' && a._isInstance ? a.Name : String(a)).join('  ');
          const typed = args.map(a => ({ type: a === null || a === undefined ? 'nil' : typeof a, value: a }));
          logger('out', context, text, typed);
        },
        warn: (...args) => logger('warn', context, args.map(a => a == null ? 'nil' : String(a)).join('  ')),
        tostring: (v) => v == null ? 'nil' : typeof v === 'object' && v._isInstance ? v.Name : String(v),
        tonumber: (v) => { const n = Number(v); return Number.isNaN(n) ? null : n; },
        type: (v) => v == null ? 'nil' : typeof v === 'object' ? 'table' : typeof v,
        typeof: (v) => v && v._isInstance ? 'Instance' : (v == null ? 'nil' : typeof v === 'object' ? 'table' : typeof v),
        assert: (c, m) => { if (c === false || c == null) throw new Error(m || 'Assertion failed!'); return c; },
        pcall: (fn, ...a) => { try { return [true, fn(...a)]; } catch (e) { return [false, e.message]; } },
        pairs: (tbl) => ({ _iterType: 'pairs', tbl: tbl || createSafeMap() }),
        ipairs: (tbl) => ({ _iterType: 'ipairs', tbl: tbl || createSafeMap() }),
        table: Object.assign(createSafeMap(), {
          insert: (t, p, v) => {
            const keys = Object.keys(t).map(Number).filter(n => Number.isInteger(n) && n >= 1);
            const len = keys.length ? Math.max(...keys) : 0;
            if (v === undefined) t[len + 1] = p; else { for (let i = len; i >= p; i--) t[i + 1] = t[i]; t[p] = v; }
          },
          remove: (t, pos) => {
            const keys = Object.keys(t).map(Number).filter(n => Number.isInteger(n) && n >= 1);
            const len = keys.length ? Math.max(...keys) : 0; const idx = pos === undefined ? len : pos; const val = t[idx];
            for (let i = idx; i < len; i++) t[i] = t[i + 1]; delete t[len]; return val;
          },
          find: (t, val) => {
            const keys = Object.keys(t).map(Number).filter(n => Number.isInteger(n) && n >= 1).sort((a,b) => a - b);
            for (const k of keys) if (t[k] === val) return k; return null;
          },
          concat: (t, sep = '') => Object.keys(t).map(Number).filter(n => Number.isInteger(n) && n >= 1).sort((a,b) => a - b).map(k => String(t[k])).join(sep)
        }),
        math: Object.assign(createSafeMap(), { floor: Math.floor, ceil: Math.ceil, abs: Math.abs, max: Math.max, min: Math.min, round: Math.round, sqrt: Math.sqrt, clamp: (x, lo, hi) => Math.max(lo, Math.min(hi, x)), random: (a, b) => a === undefined ? Math.random() : b === undefined ? Math.floor(Math.random() * a) + 1 : Math.floor(Math.random() * (b - a + 1)) + a }),
        string: Object.assign(createSafeMap(), { upper: (s) => String(s).toUpperCase(), lower: (s) => String(s).toLowerCase(), len: (s) => String(s).length, sub: (s, i, j) => String(s).slice(i - 1, j === undefined ? undefined : j), find: (s, p) => { const idx = String(s).indexOf(String(p)); return idx >= 0 ? idx + 1 : null; } }),
        task: Object.assign(createSafeMap(), { wait: (s = 0) => { logger('sys', context, `task.wait(${s}) [محاكاة فورية]`); return s; }, spawn: (fn, ...a) => { if (typeof fn === 'function') fn(...a); }, delay: (s, fn, ...a) => { logger('sys', context, `task.delay(${s}s) [محاكاة فورية]`); if (typeof fn === 'function') fn(...a); } }),
        wait: (s = 0) => s,
        Instance: Object.assign(createSafeMap(), { new: (cls, parent) => { const o = RobloxAPI.createInstance(cls, cls, null, logger); if (parent) RobloxAPI.setParent(o, parent); return o; } }),
        BrickColor: Object.assign(createSafeMap(), { new: (c) => String(c) }),
        Color3: Object.assign(createSafeMap(), { fromRGB: (r, g, b) => `rgb(${r},${g},${b})` }),
        Vector3: Object.assign(createSafeMap(), { new: (x = 0, y = 0, z = 0) => ({ X: x, Y: y, Z: z }) }),
        UDim2: Object.assign(createSafeMap(), { new: (xs = 0, xo = 0, ys = 0, yo = 0) => `{${xs},${xo}},{${ys},${yo}}` })
      });
      return { parent: null, context, vars };
    }

    function executeCode(code, context, scriptInst, isModule) {
      const tokens = Lexer.tokenize(code);
      const ast = Parser.parse(tokens);
      const globalEnv = createEnv(context, scriptInst);
      const rootScope = { parent: globalEnv, vars: createSafeMap(), context };

      const getVar = (env, name, line) => {
        assertSafeKey(name);
        for (let e = env; e; e = e.parent) if (Object.prototype.hasOwnProperty.call(e.vars, name)) return e.vars[name];
        if (name === 'True' || name === 'False') throw new Error(`Line ${line || '?'}: Luau حساسة لحالة الأحرف! اكتب '${name.toLowerCase()}' بأحرف صغيرة.`);
        return null;
      };
      const setVar = (env, name, val) => {
        assertSafeKey(name);
        for (let e = env; e; e = e.parent) if (Object.prototype.hasOwnProperty.call(e.vars, name)) { e.vars[name] = val; return; }
        globalEnv.vars[name] = val;
      };
      const isTruthy = (v) => v !== false && v !== null && v !== undefined;
      const makeClosure = (fnNode, closureEnv) => function (...args) {
        const fnEnv = { parent: closureEnv, vars: createSafeMap(), context };
        fnNode.params.forEach((p, idx) => { if (p !== '...') { assertSafeKey(p); fnEnv.vars[p] = idx < args.length ? args[idx] : null; } });
        const res = execBlock(fnNode.body, fnEnv);
        if (res && res.signal === 'return') return res.values.length <= 1 ? (res.values[0] ?? null) : res.values;
        return null;
      };

      function evalExpr(node, env) {
        if (++steps > MAX_STEPS) throw new Error('تجاوز الكود الحد الأقصى للتنفيذ (تحقق من عدم وجود حلقة لا نهائية).');
        switch (node.type) {
          case 'Literal': return node.value;
          case 'Var': return getVar(env, node.name, node.line);
          case 'FuncExpr': return makeClosure(node, env);
          case 'Table': {
            const obj = createSafeMap();
            node.entries.forEach(e => {
              const k = e.keyExpr ? evalExpr(e.keyExpr, env) : e.key;
              assertSafeKey(k);
              obj[k] = evalExpr(e.val, env);
            });
            return obj;
          }
          case 'Unary': {
            const v = evalExpr(node.arg, env);
            if (node.op === 'not') return !isTruthy(v);
            if (node.op === '-') return -Number(v);
            if (node.op === '#') return typeof v === 'string' ? v.length : (v && typeof v === 'object' ? Object.keys(v).filter(k => /^\d+$/.test(k)).length : 0);
          }
          case 'Binary': {
            if (node.op === 'and') { const l = evalExpr(node.left, env); return isTruthy(l) ? evalExpr(node.right, env) : l; }
            if (node.op === 'or') { const l = evalExpr(node.left, env); return isTruthy(l) ? l : evalExpr(node.right, env); }
            const l = evalExpr(node.left, env), r = evalExpr(node.right, env);
            switch (node.op) {
              case '+': return Number(l) + Number(r); case '-': return Number(l) - Number(r);
              case '*': return Number(l) * Number(r); case '/': return Number(l) / Number(r);
              case '%': return Number(l) % Number(r); case '^': return Math.pow(Number(l), Number(r));
              case '..': {
                const combined = String(l) + String(r);
                if (combined.length > MAX_STR_LEN) throw new Error('تجاوز طول النص الحد المسموح لأسباب أمنية.');
                return combined;
              }
              case '==': return l === r; case '~=': return l !== r;
              case '<': return l < r; case '>': return l > r; case '<=': return l <= r; case '>=': return l >= r;
            }
          }
          case 'Member': {
            assertSafeKey(node.prop);
            const o = evalExpr(node.obj, env);
            if (!o || typeof o !== 'object') throw new Error(`لا يمكن قراءة .${node.prop} من قيمة فارغة (nil).`);
            return o[node.prop] !== undefined ? o[node.prop] : null;
          }
          case 'Index': {
            const o = evalExpr(node.obj, env), k = evalExpr(node.idx, env);
            assertSafeKey(k);
            return o && typeof o === 'object' && o[k] !== undefined ? o[k] : null;
          }
          case 'Call': { const fn = evalExpr(node.callee, env); if (typeof fn !== 'function') throw new Error('محاولة استدعاء قيمة ليست دالة.'); return fn(...node.args.map(a => evalExpr(a, env))); }
          case 'MethodCall': {
            assertSafeKey(node.method);
            const o = evalExpr(node.obj, env);
            if (!o) throw new Error(`لا يمكن استدعاء :${node.method}() على nil.`);
            const args = node.args.map(a => evalExpr(a, env));
            if (o._isInstance && o.ClassName === 'RemoteEvent') {
              if (node.method === 'FireServer') { if (context !== 'Client') throw new Error('FireServer() يُستدعى فقط من LocalScript!'); return o._fireServer(tree.mockPlayer, ...args); }
              if (node.method === 'FireClient') { if (context !== 'Server') throw new Error('FireClient() يُستدعى فقط من Server Script!'); return o._fireClient(args[0], ...args.slice(1)); }
              if (node.method === 'FireAllClients') { if (context !== 'Server') throw new Error('FireAllClients() يُستدعى فقط من Server Script!'); return o._fireAllClients(...args); }
            }
            if (o._isInstance && o.ClassName === 'RemoteFunction' && node.method === 'InvokeServer') {
              if (context !== 'Client') throw new Error('InvokeServer() يُستدعى فقط من LocalScript!');
              return o._invokeServer(tree.mockPlayer, ...args);
            }
            if (typeof o[node.method] !== 'function') throw new Error(`الدالة :${node.method}() غير موجودة.`);
            if (o._isInstance || o._isSignal) return o[node.method](...args);
            return o[node.method](o, ...args);
          }
        }
        return null;
      }

      function execBlock(stmts, env) {
        for (const s of stmts) {
          if (++steps > MAX_STEPS) throw new Error('تجاوز الكود الحد الأقصى للتنفيذ.');
          if (s.type === 'LocalDecl') {
            const vals = [];
            s.values.forEach(v => { const ev = evalExpr(v, env); if (Array.isArray(ev) && s.names.length > 1) vals.push(...ev); else vals.push(ev); });
            s.names.forEach((n, i) => { assertSafeKey(n); env.vars[n] = i < vals.length ? vals[i] : null; });
          } else if (s.type === 'LocalFunc') { assertSafeKey(s.name); env.vars[s.name] = makeClosure(s.fn, env); }
          else if (s.type === 'FuncAssign') {
            const fn = makeClosure(s.fn, env);
            if (s.target.type === 'Var') { assertSafeKey(s.target.name); globalEnv.vars[s.target.name] = fn; }
            else if (s.target.type === 'Member') { assertSafeKey(s.target.prop); evalExpr(s.target.obj, env)[s.target.prop] = fn; }
          } else if (s.type === 'Assign') {
            const rhs = evalExpr(s.rhs, env);
            const apply = (c) => {
              if (s.op === '..=') {
                const str = String(c) + String(rhs);
                if (str.length > MAX_STR_LEN) throw new Error('تجاوز طول النص الحد المسموح.');
                return str;
              }
              return s.op === '=' ? rhs : s.op === '+=' ? c + rhs : s.op === '-=' ? c - rhs : s.op === '*=' ? c * rhs : c / rhs;
            };
            if (s.target.type === 'Var') setVar(env, s.target.name, apply(getVar(env, s.target.name, s.line)));
            else if (s.target.type === 'Member') { assertSafeKey(s.target.prop); const o = evalExpr(s.target.obj, env); o[s.target.prop] = apply(o[s.target.prop]); }
            else if (s.target.type === 'Index') { const o = evalExpr(s.target.obj, env), k = evalExpr(s.target.idx, env); assertSafeKey(k); o[k] = apply(o[k]); }
          } else if (s.type === 'ExprStmt') { evalExpr(s.expr, env); }
          else if (s.type === 'Return') { return { signal: 'return', values: s.values.map(v => evalExpr(v, env)) }; }
          else if (s.type === 'Break') { return { signal: 'break' }; }
          else if (s.type === 'If') {
            let ran = false;
            for (const b of s.branches) if (isTruthy(evalExpr(b.cond, env))) { const r = execBlock(b.body, { parent: env, vars: createSafeMap(), context }); if (r) return r; ran = true; break; }
            if (!ran && s.elseBody) { const r = execBlock(s.elseBody, { parent: env, vars: createSafeMap(), context }); if (r) return r; }
          } else if (s.type === 'While') {
            while (isTruthy(evalExpr(s.cond, env))) { const r = execBlock(s.body, { parent: env, vars: createSafeMap(), context }); if (r && r.signal === 'break') break; if (r && r.signal === 'return') return r; }
          } else if (s.type === 'ForNum') {
            assertSafeKey(s.varName);
            const st = Number(evalExpr(s.start, env)), en = Number(evalExpr(s.stop, env)), sp = s.step ? Number(evalExpr(s.step, env)) : 1;
            if (sp === 0) throw new Error('خطوة حلقة for لا يمكن أن تكون 0.');
            for (let v = st; sp > 0 ? v <= en : v >= en; v += sp) { const sv = createSafeMap(); sv[s.varName] = v; const r = execBlock(s.body, { parent: env, vars: sv, context }); if (r && r.signal === 'break') break; if (r && r.signal === 'return') return r; }
          } else if (s.type === 'ForIn') {
            const iter = evalExpr(s.iterExpr, env);
            if (iter && iter._iterType === 'ipairs') {
              for (let idx = 1; iter.tbl[idx] !== undefined; idx++) {
                const sv = createSafeMap(); if (s.vars[0]) sv[s.vars[0]] = idx; if (s.vars[1]) sv[s.vars[1]] = iter.tbl[idx];
                const r = execBlock(s.body, { parent: env, vars: sv, context }); if (r && r.signal === 'break') break; if (r && r.signal === 'return') return r;
              }
            } else if (iter && iter._iterType === 'pairs') {
              for (const k of Object.keys(iter.tbl)) {
                const sv = createSafeMap(); if (s.vars[0]) sv[s.vars[0]] = /^\d+$/.test(k) ? Number(k) : k; if (s.vars[1]) sv[s.vars[1]] = iter.tbl[k];
                const r = execBlock(s.body, { parent: env, vars: sv, context }); if (r && r.signal === 'break') break; if (r && r.signal === 'return') return r;
              }
            }
          }
        }
        return null;
      }

      const ret = execBlock(ast, rootScope);
      const returnValue = ret && ret.signal === 'return' ? (ret.values[0] ?? null) : null;
      if (isModule && returnValue === null) throw new Error(`ModuleScript "${scriptInst ? scriptInst.Name : ''}" يجب أن يرجع قيمة (مثل return module)!`);
      return { tokens, ast, locals: rootScope.vars, globals: globalEnv.vars, returnValue };
    }

    function collectScripts(parentInst, list) {
      parentInst._children.forEach(c => { if (['Script','LocalScript'].includes(c.ClassName) && !c.Disabled) list.push(c); collectScripts(c, list); });
    }

    function start() {
      const serverScripts = []; collectScripts(tree.services.ServerScriptService, serverScripts); collectScripts(tree.services.Workspace, serverScripts);
      serverScripts.filter(s => s.ClassName === 'Script').forEach(s => {
        try { scriptEnvs[s.Name] = executeCode(s.Source || '', 'Server', s, false); }
        catch (err) { errors.push(`[Server:${s.Name}] ${err.message}`); logger('error', 'Server', `${s.Name}: ${err.message}`); }
      });
      const clientScripts = []; collectScripts(tree.services.StarterPlayer, clientScripts); collectScripts(tree.services.StarterGui, clientScripts);
      clientScripts.filter(s => s.ClassName === 'LocalScript').forEach(s => {
        try { scriptEnvs[s.Name] = executeCode(s.Source || '', 'Client', s, false); }
        catch (err) { errors.push(`[Client:${s.Name}] ${err.message}`); logger('error', 'Client', `${s.Name}: ${err.message}`); }
      });
      return getResult();
    }

    function triggerPlayerAdded(name = 'NewHero') {
      const p = RobloxAPI.createInstance('Player', name, { UserId: Math.floor(Math.random() * 9000) + 1000 }, logger);
      RobloxAPI.setParent(p, tree.services.Players);
      logger('sys', 'Event', `Players.PlayerAdded fired for "${name}"`);
      tree.services.Players.PlayerAdded._fire(p); return getResult();
    }
    function triggerPartTouched(partName = 'Part') {
      const part = tree.services.Workspace.FindFirstChild(partName, true);
      if (!part || !part.Touched) { logger('warn', 'Event', `لا يوجد Part باسم "${partName}".`); return getResult(); }
      const fakeFoot = RobloxAPI.createInstance('Part', 'RightFoot', { Parent: { Name: tree.mockPlayer.Name } }, logger);
      logger('sys', 'Event', `Workspace.${part.Name}.Touched fired by ${tree.mockPlayer.Name}`);
      part.Touched._fire(fakeFoot); return getResult();
    }
    function triggerButtonClick(btnName) {
      const btn = btnName ? tree.services.StarterGui.FindFirstChild(btnName, true) : Object.values(tree.services.StarterGui.GetDescendants()).find(x => x.ClassName === 'TextButton');
      if (!btn || !btn.MouseButton1Click) { logger('warn', 'Event', 'لا يوجد TextButton داخل StarterGui.'); return getResult(); }
      logger('sys', 'Event', `StarterGui.${btn.Name}.MouseButton1Click fired!`);
      btn.MouseButton1Click._fire(); return getResult();
    }
    function getResult() {
      return { ok: errors.length === 0, error: errors[0] || null, errors, logs, outputs, printEvents, scriptEnvs, game: tree.game, services: tree.services, workspace: tree.services.Workspace, mockPlayer: tree.mockPlayer, triggerPlayerAdded, triggerPartTouched, triggerButtonClick };
    }
    return { start, executeCode, getResult, triggerPlayerAdded, triggerPartTouched, triggerButtonClick };
  }

  function run(code) {
    const session = createSession([]);
    try {
      const exec = session.executeCode(code, 'Server', null, false);
      return Object.assign(session.getResult(), { ok: true, error: null, tokens: exec.tokens, ast: exec.ast, locals: exec.locals, globals: exec.globals });
    } catch (err) {
      return Object.assign(session.getResult(), { ok: false, error: err.message, tokens: [], ast: [], locals: {}, globals: {} });
    }
  }
  function runProject(projectNodes) { return createSession(projectNodes).start(); }
  return { run, runProject, createSession };
})();
