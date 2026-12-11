'use strict';
window.LuauQuest = window.LuauQuest || {};
window.LuauQuest.Engine = window.LuauQuest.Engine || {};

/* ==================== 5A. ENGINE: AST EVALUATOR & METATABLES (v5.0) ==================== */
window.LuauQuest.Engine.Evaluator = (function () {
  const { Types } = window.LuauQuest.Engine;
  const { multi, unwrapFirst } = Types;
  const { assertSafeKey, createSafeMap } = window.LuauQuest.Security;

  const META_BIN = {
    '+': '__add', '-': '__sub', '*': '__mul', '/': '__div',
    '//': '__idiv', '%': '__mod', '^': '__pow', '..': '__concat',
    '==': '__eq', '<': '__lt', '<=': '__le'
  };

  function runSync(gen) {
    let step = gen.next();
    while (!step.done) {
      if (step.value && step.value._coYield) {
        throw new Error('لا يمكن استدعاء coroutine.yield() خارج coroutine!');
      }
      step = gen.next();
    }
    return step.value;
  }

  function createEvaluator(ctx) {
    const { context, globalEnv, metatables, stdGlobals, tree, toLuauString, tickStep, maxStrLen } = ctx;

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

    function* readIndex(obj, key) {
      assertSafeKey(key);
      if (obj === null || obj === undefined) throw new Error(`لا يمكن قراءة '${key}' من قيمة فارغة (nil).`);
      if (typeof obj === 'string') return stdGlobals.string[key] ?? null;
      if (typeof obj !== 'object') return null;
      if (obj._isInstance || obj._luauType || obj._isSignal) return obj[key] !== undefined ? obj[key] : null;
      if (Object.prototype.hasOwnProperty.call(obj, key)) return obj[key];
      let cur = obj, hops = 0;
      while (cur && typeof cur === 'object' && hops++ < 16) {
        const mt = metatables.get(cur);
        if (!mt || mt.__index === undefined || mt.__index === null) break;
        if (typeof mt.__index === 'function') return unwrapFirst(yield* invokeFn(mt.__index, [obj, key]));
        if (typeof mt.__index === 'object') {
          if (Object.prototype.hasOwnProperty.call(mt.__index, key)) return mt.__index[key];
          cur = mt.__index;
        } else break;
      }
      return null;
    }

    function* writeIndex(obj, key, val) {
      assertSafeKey(key);
      if (!obj || typeof obj !== 'object') throw new Error(`لا يمكن تعيين '${key}' على قيمة ليست كائناً أو جدولاً.`);
      if (!obj._isInstance && !obj._luauType && !Object.prototype.hasOwnProperty.call(obj, key)) {
        const mt = metatables.get(obj);
        if (mt && mt.__newindex !== undefined && mt.__newindex !== null) {
          if (typeof mt.__newindex === 'function') { yield* invokeFn(mt.__newindex, [obj, key, val]); return; }
          if (typeof mt.__newindex === 'object') { mt.__newindex[key] = val; return; }
        }
      }
      obj[key] = val;
    }

    function* invokeFn(callee, args) {
      if (typeof callee === 'function') {
        if (typeof callee._gen === 'function') return yield* callee._gen(...args);
        const out = callee(...args);
        if (out && out._coYield) {
          const resumed = yield out;
          if (!Array.isArray(resumed) || resumed.length === 0) return null;
          return resumed.length === 1 ? resumed[0] : multi(...resumed);
        }
        return out;
      }
      if (callee && typeof callee === 'object') {
        const mt = metatables.get(callee);
        if (mt && typeof mt.__call === 'function') return yield* invokeFn(mt.__call, [callee, ...args]);
      }
      throw new Error('محاولة استدعاء قيمة ليست دالة.');
    }

    function makeClosure(fnNode, closureEnv) {
      function* genFn(...args) {
        const fnEnv = { parent: closureEnv, vars: createSafeMap(), context, varargs: [] };
        fnNode.params.forEach((p, idx) => {
          if (p === '...') fnEnv.varargs = args.slice(idx);
          else { assertSafeKey(p); fnEnv.vars[p] = idx < args.length ? args[idx] : null; }
        });
        const res = yield* execBlock(fnNode.body, fnEnv);
        if (res && res.signal === 'return') {
          if (res.values.length === 0) return null;
          return res.values.length === 1 ? res.values[0] : multi(...res.values);
        }
        return null;
      }
      const wrapper = function (...args) { return unwrapFirst(runSync(genFn(...args))); };
      wrapper._gen = genFn;
      return wrapper;
    }

    function* evalBinary(op, l, r) {
      const typedRes = Types.applyTypeBinary(op, l, r);
      if (typedRes !== undefined) return typedRes;
      const mmName = META_BIN[op];
      if (mmName) {
        const mt = (l && typeof l === 'object' && metatables.get(l)) || (r && typeof r === 'object' && metatables.get(r));
        if (mt && typeof mt[mmName] === 'function') return unwrapFirst(yield* invokeFn(mt[mmName], [l, r]));
      }
      switch (op) {
        case '+': return Number(l) + Number(r);
        case '-': return Number(l) - Number(r);
        case '*': return Number(l) * Number(r);
        case '/': return Number(l) / Number(r);
        case '//': return Math.floor(Number(l) / Number(r));
        case '%': return ((Number(l) % Number(r)) + Number(r)) % Number(r);
        case '^': return Math.pow(Number(l), Number(r));
        case '..': {
          const combined = toLuauString(l) + toLuauString(r);
          if (combined.length > maxStrLen) throw new Error('تجاوز طول النص الحد المسموح لأسباب أمنية.');
          return combined;
        }
        case '==': return l === r;
        case '~=': return l !== r;
        case '<': return l < r; case '>': return l > r; case '<=': return l <= r; case '>=': return l >= r;
      }
      return null;
    }

    function* evalList(exprs, env) {
      const vals = [];
      for (let i = 0; i < exprs.length; i++) {
        const ev = yield* evalExprRaw(exprs[i], env);
        if (i === exprs.length - 1 && ev && ev._multi) vals.push(...ev.values);
        else vals.push(unwrapFirst(ev));
      }
      return vals;
    }

    function* evalExpr(node, env) { return unwrapFirst(yield* evalExprRaw(node, env)); }

    function* evalExprRaw(node, env) {
      tickStep();
      switch (node.type) {
        case 'Literal': return node.value;
        case 'Var': return getVar(env, node.name, node.line);
        case 'VarArgs': {
          for (let e = env; e; e = e.parent) if (e.varargs) return multi(...e.varargs);
          return null;
        }
        case 'FuncExpr': return makeClosure(node, env);
        case 'IfExpr': {
          for (const b of node.branches) if (isTruthy(yield* evalExpr(b.cond, env))) return yield* evalExprRaw(b.expr, env);
          return yield* evalExprRaw(node.elseExpr, env);
        }
        case 'Table': {
          const obj = createSafeMap();
          for (const e of node.entries) {
            const k = e.keyExpr ? (yield* evalExpr(e.keyExpr, env)) : e.key;
            assertSafeKey(k);
            obj[k] = yield* evalExpr(e.val, env);
          }
          return obj;
        }
        case 'Unary': {
          const v = yield* evalExpr(node.arg, env);
          const tu = Types.applyTypeUnary(node.op, v);
          if (tu !== undefined) return tu;
          if (node.op === 'not') return !isTruthy(v);
          if (node.op === '-') {
            const mt = v && typeof v === 'object' && metatables.get(v);
            if (mt && typeof mt.__unm === 'function') return unwrapFirst(yield* invokeFn(mt.__unm, [v]));
            return -Number(v);
          }
          if (node.op === '#') {
            if (typeof v === 'string') return v.length;
            if (v && typeof v === 'object') {
              const mt = metatables.get(v);
              if (mt && typeof mt.__len === 'function') return unwrapFirst(yield* invokeFn(mt.__len, [v]));
              let n = 0; while (v[n + 1] !== undefined) n++; return n;
            }
            return 0;
          }
          return null;
        }
        case 'Binary': {
          if (node.op === 'and') { const l = yield* evalExpr(node.left, env); return isTruthy(l) ? (yield* evalExpr(node.right, env)) : l; }
          if (node.op === 'or') { const l = yield* evalExpr(node.left, env); return isTruthy(l) ? l : (yield* evalExpr(node.right, env)); }
          return yield* evalBinary(node.op, yield* evalExpr(node.left, env), yield* evalExpr(node.right, env));
        }
        case 'Member': return yield* readIndex(yield* evalExpr(node.obj, env), node.prop);
        case 'Index': return yield* readIndex(yield* evalExpr(node.obj, env), yield* evalExpr(node.idx, env));
        case 'Call': {
          const fn = yield* evalExpr(node.callee, env);
          const args = yield* evalList(node.args, env);
          return yield* invokeFn(fn, args);
        }
        case 'MethodCall': {
          assertSafeKey(node.method);
          const o = yield* evalExpr(node.obj, env);
          if (o === null || o === undefined) throw new Error(`لا يمكن استدعاء :${node.method}() على nil.`);
          const args = yield* evalList(node.args, env);
          if (o._isInstance && o.ClassName === 'RemoteEvent') {
            if (node.method === 'FireServer') { if (context !== 'Client') throw new Error('FireServer() يُستدعى فقط من LocalScript!'); return o._fireServer(tree.mockPlayer, ...args); }
            if (node.method === 'FireClient') { if (context !== 'Server') throw new Error('FireClient() يُستدعى فقط من Server Script!'); return o._fireClient(args[0], ...args.slice(1)); }
            if (node.method === 'FireAllClients') { if (context !== 'Server') throw new Error('FireAllClients() يُستدعى فقط من Server Script!'); return o._fireAllClients(...args); }
          }
          if (o._isInstance && o.ClassName === 'RemoteFunction' && node.method === 'InvokeServer') {
            if (context !== 'Client') throw new Error('InvokeServer() يُستدعى فقط من LocalScript!');
            return o._invokeServer(tree.mockPlayer, ...args);
          }
          const methodFn = yield* readIndex(o, node.method);
          if (typeof methodFn !== 'function') throw new Error(`الدالة :${node.method}() غير موجودة.`);
          if (o._isInstance || o._isSignal) return yield* invokeFn(methodFn, args);
          return yield* invokeFn(methodFn, [o, ...args]);
        }
      }
      return null;
    }

    function* assignTarget(target, val, env) {
      if (target.type === 'Var') setVar(env, target.name, val);
      else if (target.type === 'Member') yield* writeIndex(yield* evalExpr(target.obj, env), target.prop, val);
      else if (target.type === 'Index') yield* writeIndex(yield* evalExpr(target.obj, env), yield* evalExpr(target.idx, env), val);
    }

    function* execBlock(stmts, env) {
      for (const s of stmts) {
        tickStep();
        if (s.type === 'LocalDecl') {
          const vals = yield* evalList(s.values, env);
          s.names.forEach((n, i) => { assertSafeKey(n); env.vars[n] = i < vals.length ? vals[i] : null; });
        } else if (s.type === 'LocalFunc') {
          assertSafeKey(s.name); env.vars[s.name] = makeClosure(s.fn, env);
        } else if (s.type === 'FuncAssign') {
          const fn = makeClosure(s.fn, env);
          if (s.target.type === 'Var') { assertSafeKey(s.target.name); globalEnv.vars[s.target.name] = fn; }
          else if (s.target.type === 'Member') yield* writeIndex(yield* evalExpr(s.target.obj, env), s.target.prop, fn);
        } else if (s.type === 'MultiAssign') {
          const vals = yield* evalList(s.values, env);
          for (let i = 0; i < s.targets.length; i++) yield* assignTarget(s.targets[i], i < vals.length ? vals[i] : null, env);
        } else if (s.type === 'Assign') {
          const rhs = yield* evalExpr(s.rhs, env);
          if (s.op === '=') yield* assignTarget(s.target, rhs, env);
          else {
            const binOp = s.op.slice(0, -1);
            let cur;
            if (s.target.type === 'Var') cur = getVar(env, s.target.name, s.line);
            else if (s.target.type === 'Member') cur = yield* readIndex(yield* evalExpr(s.target.obj, env), s.target.prop);
            else if (s.target.type === 'Index') cur = yield* readIndex(yield* evalExpr(s.target.obj, env), yield* evalExpr(s.target.idx, env));
            yield* assignTarget(s.target, yield* evalBinary(binOp, cur, rhs), env);
          }
        } else if (s.type === 'ExprStmt') {
          yield* evalExprRaw(s.expr, env);
        } else if (s.type === 'Return') {
          return { signal: 'return', values: yield* evalList(s.values, env) };
        } else if (s.type === 'Break') {
          return { signal: 'break' };
        } else if (s.type === 'Continue') {
          return { signal: 'continue' };
        } else if (s.type === 'If') {
          let ran = false;
          for (const b of s.branches) {
            if (isTruthy(yield* evalExpr(b.cond, env))) {
              const r = yield* execBlock(b.body, { parent: env, vars: createSafeMap(), context });
              if (r) return r; ran = true; break;
            }
          }
          if (!ran && s.elseBody) {
            const r = yield* execBlock(s.elseBody, { parent: env, vars: createSafeMap(), context });
            if (r) return r;
          }
        } else if (s.type === 'While') {
          while (isTruthy(yield* evalExpr(s.cond, env))) {
            const r = yield* execBlock(s.body, { parent: env, vars: createSafeMap(), context });
            if (r && r.signal === 'break') break;
            if (r && r.signal === 'continue') continue;
            if (r && r.signal === 'return') return r;
          }
        } else if (s.type === 'Repeat') {
          while (true) {
            const loopEnv = { parent: env, vars: createSafeMap(), context };
            const r = yield* execBlock(s.body, loopEnv);
            if (r && r.signal === 'break') break;
            if (r && r.signal === 'return') return r;
            if (isTruthy(yield* evalExpr(s.cond, loopEnv))) break;
          }
        } else if (s.type === 'ForNum') {
          assertSafeKey(s.varName);
          const st = Number(yield* evalExpr(s.start, env));
          const en = Number(yield* evalExpr(s.stop, env));
          const sp = s.step ? Number(yield* evalExpr(s.step, env)) : 1;
          if (sp === 0) throw new Error('خطوة حلقة for لا يمكن أن تكون 0.');
          for (let v = st; sp > 0 ? v <= en : v >= en; v += sp) {
            const sv = createSafeMap(); sv[s.varName] = v;
            const r = yield* execBlock(s.body, { parent: env, vars: sv, context });
            if (r && r.signal === 'break') break;
            if (r && r.signal === 'continue') continue;
            if (r && r.signal === 'return') return r;
          }
        } else if (s.type === 'ForIn') {
          const iter = yield* evalExpr(s.iterExpr, env);
          if (iter && iter._iterType === 'ipairs') {
            for (let idx = 1; iter.tbl[idx] !== undefined; idx++) {
              const sv = createSafeMap(); if (s.vars[0]) sv[s.vars[0]] = idx; if (s.vars[1]) sv[s.vars[1]] = iter.tbl[idx];
              const r = yield* execBlock(s.body, { parent: env, vars: sv, context });
              if (r && r.signal === 'break') break;
              if (r && r.signal === 'continue') continue;
              if (r && r.signal === 'return') return r;
            }
          } else if (iter && iter._iterType === 'pairs') {
            for (const k of Object.keys(iter.tbl)) {
              const sv = createSafeMap(); if (s.vars[0]) sv[s.vars[0]] = /^\d+$/.test(k) ? Number(k) : k; if (s.vars[1]) sv[s.vars[1]] = iter.tbl[k];
              const r = yield* execBlock(s.body, { parent: env, vars: sv, context });
              if (r && r.signal === 'break') break;
              if (r && r.signal === 'continue') continue;
              if (r && r.signal === 'return') return r;
            }
          }
        }
      }
      return null;
    }

    return { execBlock };
  }

  return { runSync, createEvaluator };
})();
